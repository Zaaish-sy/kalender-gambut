import { LEVELS } from "../lib/risk.js";
export default function RiskDonut({ counts }) {
  const total = counts.reduce((a, b) => a + b, 0);
  let offset = 0;
  return (
    <div className="donut-wrap">
      <svg
        className="donut-svg"
        viewBox="0 0 120 120"
        role="img"
        aria-label={`Sebaran kelas risiko, total ${total} hari`}
      >
        <circle className="donut-track" cx="60" cy="60" r="46" />
        {counts.map((count, i) => {
          const length = (count / total) * 289;
          const dash = `${length} ${289 - length}`;
          const currentOffset = offset;
          offset += length;
          return (
            <circle
              key={LEVELS[i].name}
              className={`donut-segment risk-stroke-${i}`}
              cx="60"
              cy="60"
              r="46"
              strokeDasharray={dash}
              strokeDashoffset={-currentOffset}
            />
          );
        })}
        <text className="donut-number" x="60" y="57">
          {total}
        </text>
        <text className="donut-caption" x="60" y="74">
          hari
        </text>
      </svg>
      <ul className="donut-legend">
        {LEVELS.map((l, i) => (
          <li key={l.name}>
            <span>
              <i className={`risk-mark risk-${i}`} />
              {l.name}
            </span>
            <b>{counts[i]}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
