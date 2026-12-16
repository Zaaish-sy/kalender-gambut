export default function Sparkline({ values }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values
    .map(
      (v, i) =>
        `${(i * 100) / (values.length - 1)},${22 - ((v - min) / span) * 18}`,
    )
    .join(" ");
  return (
    <svg
      className="sparkline"
      viewBox="0 0 100 24"
      role="img"
      aria-label="Tren muka air tanah 30 hari terakhir"
    >
      <polyline points={points} />
    </svg>
  );
}
