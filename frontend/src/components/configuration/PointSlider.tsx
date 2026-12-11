interface Props { value: number; onChange: (value: number) => void }
export function PointSlider({ value, onChange }: Props) {
  return <section className="panel compact-panel"><div className="section-label">NETWORK SIZE <span>{value} points</span></div><input className="range-input" type="range" min="4" max="15" value={value} onChange={(event) => onChange(Number(event.target.value))} aria-label="Number of response locations"/><div className="range-labels"><span>4</span><span>15</span></div></section>;
}
