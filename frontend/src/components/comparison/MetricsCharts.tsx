import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { AlgorithmId, AlgorithmResults } from '../../types/algorithm.types';
import type { ComparisonMetrics } from '../../types/metrics.types';

const META: { id: AlgorithmId; name: string; color: string }[] = [{ id: 'heldKarp', name: 'Held–Karp', color: '#8b5cf6' }, { id: 'doubleTree', name: 'Double Tree', color: '#22d3ee' }, { id: 'christofides', name: 'Christofides', color: '#f59e0b' }];
interface Props { results: AlgorithmResults; metrics: ComparisonMetrics; enabled: boolean }
function Chart({ title, unit, data, enabled }: { title: string; unit: string; data: { name: string; value: number; color: string }[]; enabled: boolean }) {
  return <div className="chart-card"><div className="chart-title">{title}<span>{unit}</span></div><div className="chart-area">{enabled ? <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 10, right: 4, left: -18, bottom: 0 }}><CartesianGrid stroke="#253047" strokeDasharray="3 4" vertical={false}/><XAxis dataKey="name" tick={{ fill: '#8190a8', fontSize: 10 }} axisLine={false} tickLine={false}/><YAxis tick={{ fill: '#8190a8', fontSize: 10 }} axisLine={false} tickLine={false}/><Tooltip cursor={{ fill: '#202a3d' }} contentStyle={{ background: '#101827', border: '1px solid #283449', borderRadius: 8, color: '#f8fafc' }} formatter={(value: number) => [`${value} ${unit}`, title]}/><Bar dataKey="value" radius={[5, 5, 0, 0]}>{data.map((entry) => <Cell key={entry.name} fill={entry.color}/>)}</Bar></BarChart></ResponsiveContainer> : <div className="chart-empty">Run comparison to see metrics</div>}</div></div>;
}
export function MetricsCharts({ results, metrics, enabled }: Props) {
  const rows = META.map((item) => ({ name: item.name, color: item.color }));
  return <div className="charts-grid"><Chart title="Route distance" unit="units" enabled={enabled} data={rows.map((item, index) => ({ ...item, value: results[META[index]!.id].totalDistance }))}/><Chart title="Execution time" unit="ms" enabled={enabled} data={rows.map((item, index) => ({ ...item, value: Number(results[META[index]!.id].executionTimeMs.toFixed(1)) }))}/><Chart title="Distance vs Held–Karp" unit="%" enabled={enabled} data={rows.map((item, index) => ({ ...item, value: metrics.distanceGapPercent[META[index]!.id] }))}/></div>;
}
