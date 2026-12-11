import { Activity, RotateCcw, ShieldCheck } from 'lucide-react';

interface HeaderProps { onReset: () => void }
export function Header({ onReset }: HeaderProps) {
  return <header className="topbar"><div className="brand"><div className="brand-mark"><Activity size={21} /></div><div><div className="brand-name">Emergency Route Optimizer</div><div className="brand-subtitle">Visual Algorithm Comparison</div></div></div><div className="topbar-actions"><span className="demo-pill">DEMO MODE</span><span className="data-note"><ShieldCheck size={14} /> Simulated data</span><button className="icon-button" onClick={onReset} aria-label="Reset scenario" title="Reset scenario"><RotateCcw size={17} /></button><div className="status"><i /> System ready</div></div></header>;
}
