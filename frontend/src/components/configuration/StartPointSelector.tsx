import { MapPin } from 'lucide-react';
import type { Point } from '../../types/scenario.types';

interface Props { points: Point[]; value: string; onChange: (value: string) => void }
export function StartPointSelector({ points, value, onChange }: Props) {
  return <section className="panel compact-panel"><label className="section-label" htmlFor="start-point">STARTING LOCATION</label><div className="select-wrap"><MapPin size={16}/><select id="start-point" value={value} onChange={(event) => onChange(event.target.value)}>{points.map((point) => <option key={point.id} value={point.id}>{point.id} · Location {point.id.slice(1)}</option>)}</select></div></section>;
}
