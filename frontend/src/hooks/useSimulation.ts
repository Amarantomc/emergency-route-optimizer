import { useCallback, useState } from 'react';
import { optimizationService, makeRandomScenario } from '../services/optimizationService';
import { getScenarioByCount } from '../data/mockResults';
import type { Scenario } from '../types/scenario.types';

export function useSimulation(initialScenario: Scenario) {
  const [scenario, setScenario] = useState(initialScenario);
  const [hasRun, setHasRun] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('Ready to compare demo routes');
  const changeScenario = useCallback((next: Scenario) => { setScenario(next); setHasRun(false); setMessage('Scenario updated · run comparison to load results'); }, []);
  const run = useCallback(async () => {
    setLoading(true); setMessage('Running demo comparison…');
    try { const response = await optimizationService.runComparison({ scenarioId: scenario.scenarioId, startPoint: scenario.startPoint, scenario }); setScenario(response.scenario); setHasRun(true); setMessage('Comparison complete · simulated results'); }
    finally { setLoading(false); }
  }, [scenario]);
  const setCount = useCallback((count: number) => { if (scenario.isRandom) void makeRandomScenario(count).then(changeScenario); else changeScenario(getScenarioByCount(count)); }, [changeScenario, scenario.isRandom]);
  const randomize = useCallback(async (count = scenario.pointCount) => changeScenario(await makeRandomScenario(count)), [changeScenario, scenario.pointCount]);
  return { scenario, setScenario, changeScenario, setCount, randomize, run, hasRun, loading, message, reset: () => { setScenario(initialScenario); setHasRun(false); setMessage('Scenario reset · ready to compare'); } };
}
