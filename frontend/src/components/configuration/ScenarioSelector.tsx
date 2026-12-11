import { Dice5 } from 'lucide-react';
import type { Scenario } from '../../types/scenario.types';

interface Props { scenario: Scenario; onPreset: (count: number) => void; onRandom: () => void }
export function ScenarioSelector({ scenario, onPreset, onRandom }: Props) {
  return <section className="panel config-panel"><div className="section-label">SCENARIO</div><div className="scenario-grid">{[{ count: 5, label: 'Small', caption: '5 locations' }, { count: 8, label: 'Medium', caption: '8 locations' }, { count: 12, label: 'Large', caption: '12 locations' }].map((item) => <button key={item.count} className={`scenario-option ${!scenario.isRandom && scenario.pointCount === item.count ? 'selected' : ''}`} onClick={() => onPreset(item.count)}><span>{item.label}</span><small>{item.caption}</small></button>)}</div><button className="random-button" onClick={onRandom}><Dice5 size={16} /> Generate random scenario <span>↗</span></button></section>;
}
