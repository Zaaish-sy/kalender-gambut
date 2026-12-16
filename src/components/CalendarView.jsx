import { LEVELS } from "../lib/risk.js";
import { VARIABLES } from "../lib/data.js";
import { format } from "../lib/format.js";
import Heatmap from "./Heatmap.jsx";

export function DetailOnly({ days, selected }) {
  const day = days[selected - 1];
  const level = LEVELS[day.level];
  return (
    <>
      <div className={`detail-risk risk-bg-${day.level}`}>
        <span>
          HARI KE-{day.day}
          {day.projected ? " · PROYEKSI" : ""}
        </span>
        <strong>{level.name}</strong>
      </div>
      <p className="action-copy">{level.action}</p>
      {day.raised && (
        <p className="raised-note">
          Kelas naik satu tingkat: tanah sangat kering dan tidak ada hujan
          selama 3 hari.
        </p>
      )}
      <dl className="readings">
        {VARIABLES.filter((v) => day[v.key] !== undefined).map((v) => (
          <div key={v.key}>
            <dt>
              {v.label}
              {day.imputed.includes(v.key) ? " · imputasi" : ""}
            </dt>
            <dd>{format(day[v.key], v.digits)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
export default function CalendarView({ days, selected, onSelect }) {
  return (
    <>
      <Heatmap days={days} selected={selected} onSelect={onSelect} />
      <div className="calendar-legend">
        {LEVELS.map((l, i) => (
          <span key={l.name}>
            <i className={`risk-mark risk-${i}`} />
            {l.name}
          </span>
        ))}
        <span>
          <i className="legend-pattern" />
          Proyeksi
        </span>
        <span>
          <i className="legend-dot" />
          Ada imputasi
        </span>
      </div>
      <div className="mobile-detail">
        <DetailOnly days={days} selected={selected} />
      </div>
    </>
  );
}
