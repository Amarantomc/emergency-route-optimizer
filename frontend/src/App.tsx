import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock3, GitCompareArrows, Sparkles } from 'lucide-react';
import { Header } from './components/layout/Header';
import { ScenarioSelector } from './components/configuration/ScenarioSelector';
import { PointSlider } from './components/configuration/PointSlider';
import { StartPointSelector } from './components/configuration/StartPointSelector';
import { SimulatedMap } from './components/visualization/SimulatedMap';
import { AnimationControls } from './components/visualization/AnimationControls';
import { AlgorithmCard } from './components/comparison/AlgorithmCard';
import { MetricsCharts } from './components/comparison/MetricsCharts';
import { useRouteAnimation } from './hooks/useRouteAnimation';
import { useSimulation } from './hooks/useSimulation';
import { getDefaultScenario, getPresetScenario, withStartPoint } from './services/optimizationService';
import { calculateComparisonMetrics } from './utils/metrics';
import { isValidRoute } from './utils/routeValidation';
import type { AlgorithmDefinition, AlgorithmId } from './types/algorithm.types';

const ALGORITHMS: AlgorithmDefinition[] = [
  { id: 'heldKarp', name: 'Held–Karp', shortName: 'Exact', color: '#8b5cf6', kind: 'Exact solution', theory: 'O(2ⁿ · n²)' },
  { id: 'doubleTree', name: 'Double Tree', shortName: '2×', color: '#22d3ee', kind: 'Approximation', theory: '2× metric guarantee', guarantee: '2×' },
  { id: 'christofides', name: 'Christofides', shortName: '1.5×', color: '#f59e0b', kind: 'Approximation', theory: '1.5× metric guarantee', guarantee: '1.5×' },
];

export default function App() {
  const simulation = useSimulation(getDefaultScenario());
  const [selected, setSelected] = useState<AlgorithmId>('christofides');
  const selectedResult = simulation.scenario.results[selected];
  const animation = useRouteAnimation(selectedResult.route, simulation.hasRun);
  const metrics = useMemo(() => calculateComparisonMetrics(simulation.scenario.results), [simulation.scenario.results]);
  const routeIsValid = isValidRoute(selectedResult.route, simulation.scenario.points, simulation.scenario.startPoint);
  const progress = animation.step / Math.max(1, selectedResult.route.length - 1);
  const statusText = simulation.loading ? 'Running comparison…' : simulation.message;
  const selectStart = (pointId: string) => simulation.changeScenario(withStartPoint(simulation.scenario, pointId));
  const reset = () => { simulation.reset(); setSelected('christofides'); };

  return <div className="app-shell"><Header onReset={reset}/><main className="dashboard"><div className="welcome-row"><div><div className="eyebrow">EMERGENCY RESPONSE · ROUTE LAB</div><h1>Algorithm comparison</h1><p>Explore how routing strategies perform across the same response network.</p></div><div className="data-badge"><span className="badge-icon"><Sparkles size={15}/></span><div><b>DEMO ENVIRONMENT</b><small>All metrics are simulated</small></div></div></div>
    <div className="workspace-grid"><aside className="sidebar"><ScenarioSelector scenario={simulation.scenario} onPreset={(count) => simulation.changeScenario(getPresetScenario(count))} onRandom={() => void simulation.randomize()}/><PointSlider value={simulation.scenario.pointCount} onChange={simulation.setCount}/><StartPointSelector points={simulation.scenario.points} value={simulation.scenario.startPoint} onChange={selectStart}/><div className="sidebar-info"><div className="info-icon"><GitCompareArrows size={16}/></div><div><b>One network, three approaches</b><p>Each algorithm uses the same locations and starting point for a fair visual comparison.</p></div></div><button className="run-button" onClick={() => void simulation.run()} disabled={simulation.loading}><span>{simulation.loading ? <span className="spinner"/> : <GitCompareArrows size={17}/>}</span>{simulation.loading ? 'Comparing routes…' : 'Run comparison'}<ArrowRight size={17}/></button><div className={`run-status ${simulation.hasRun ? 'complete' : ''}`}>{simulation.hasRun ? <CheckCircle2 size={14}/> : <Clock3 size={14}/>} {statusText}</div></aside>
    <div className="main-column"><SimulatedMap scenario={simulation.scenario} algorithm={selected} hasRun={simulation.hasRun} progress={progress} onSelect={selectStart}/><AnimationControls playing={animation.playing} step={animation.step} total={selectedResult.route.length} speed={animation.speed} enabled={simulation.hasRun} onPlay={() => animation.setPlaying(true)} onPause={() => animation.setPlaying(false)} onReset={() => { animation.setStep(0); animation.setPlaying(false); }} onSpeed={animation.setSpeed}/><div className="section-heading"><div><div className="eyebrow">SIDE-BY-SIDE ANALYSIS</div><h2>Algorithm results</h2></div><span className={`validation-chip ${routeIsValid ? 'valid' : 'invalid'}`}>{routeIsValid ? 'Routes validated' : 'Route data issue'}</span></div><div className="algorithm-grid">{ALGORITHMS.map((algorithm) => <AlgorithmCard key={algorithm.id} definition={algorithm} result={simulation.scenario.results[algorithm.id]} metrics={metrics} selected={selected === algorithm.id} enabled={simulation.hasRun} onSelect={() => setSelected(algorithm.id)}/>)}</div><div className="section-heading metrics-heading"><div><div className="eyebrow">PERFORMANCE OVERVIEW</div><h2>Metrics dashboard</h2></div><span className="simulated-caption">SIMULATED DATA</span></div><div className="metric-summary"><div><span>Shortest route</span><b>{simulation.hasRun ? ALGORITHMS.find((item) => item.id === metrics.shortestAlgorithm)?.name : '—'}</b></div><div><span>Distance spread</span><b>{simulation.hasRun ? `${(Math.max(...Object.values(simulation.scenario.results).map((result) => result.totalDistance)) - Math.min(...Object.values(simulation.scenario.results).map((result) => result.totalDistance))).toLocaleString()} units` : '—'}</b></div><div><span>Comparison status</span><b className={simulation.hasRun ? 'text-green' : ''}>{simulation.hasRun ? 'Complete' : 'Not run'}</b></div></div><MetricsCharts results={simulation.scenario.results} metrics={metrics} enabled={simulation.hasRun}/><footer>Emergency Route Optimizer <span>·</span> Demo data for interface evaluation only</footer></div></div>
    </main></div>;
}
