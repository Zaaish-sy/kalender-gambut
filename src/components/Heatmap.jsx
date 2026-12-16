import { useEffect, useRef } from "react";
import { LEVELS } from "../lib/risk.js";

export default function Heatmap({ days, selected, onSelect }) {
  const weeks = Array.from({ length: Math.ceil(days.length / 7) }, (_, w) =>
    days.slice(w * 7, w * 7 + 7),
  );
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
  }, []);
  return (
    <div className="scroll" ref={scrollRef}>
      <div className="heatmap">
        {weeks.map((week, w) => (
          <div className="week" key={week[0].day}>
            <span className="week-label">
              {w % 4 === 0 ? `H${week[0].day}` : ""}
            </span>
            {week.map((d) => (
              <button
                key={d.day}
                type="button"
                className={`cell level-${d.level}${d.projected ? " projected" : ""}${d.imputed.length ? " imputed" : ""}${selected === d.day ? " selected" : ""}`}
                aria-label={`Hari ke-${d.day}, risiko ${LEVELS[d.level].name}`}
                aria-pressed={selected === d.day}
                onClick={() => onSelect(d.day)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
