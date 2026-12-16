import { useEffect, useRef, useState } from "react";

const WIDTH = 720;
const HEIGHT = 220;
const PAD = 50;

export default function LineChart({
  title,
  values,
  missing,
  digits,
  threshold,
  projectedStart,
}) {
  const figureRef = useRef(null);
  const [chartWidth, setChartWidth] = useState(WIDTH);
  useEffect(() => {
    const figure = figureRef.current;
    if (!figure || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = Math.round(entry.contentRect.width);
      if (nextWidth > 0)
        setChartWidth((current) =>
          current === nextWidth ? current : nextWidth,
        );
    });
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  const min = Math.min(...values);
  const max = Math.max(...values, threshold ?? -Infinity);
  const span = max - min || 1;
  const x = (i) => PAD + (i * (chartWidth - PAD * 2)) / (values.length - 1);
  const y = (v) => HEIGHT - PAD - ((v - min) * (HEIGHT - PAD * 2)) / span;
  const axis = (value) =>
    value.toLocaleString("id-ID", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  const focusDays = [114, 115, 116];

  return (
    <figure ref={figureRef}>
      <svg
        viewBox={`0 0 ${chartWidth} ${HEIGHT}`}
        role="img"
        aria-label={`Grafik ${title}`}
      >
        <text className="axis-value" x="3" y={PAD - 10}>
          {axis(max)}
        </text>
        <text className="axis-value" x="3" y={HEIGHT - PAD}>
          {axis(min)}
        </text>
        <text className="axis-day" x={PAD} y={HEIGHT - 10}>
          Hari 1
        </text>
        <text
          className="axis-day"
          x={chartWidth - PAD}
          y={HEIGHT - 10}
          textAnchor="end"
        >
          Hari {values.length}
        </text>
        {threshold !== undefined && (
          <>
            <line
              className="threshold-line"
              x1={PAD}
              x2={chartWidth - PAD}
              y1={y(threshold)}
              y2={y(threshold)}
            />
            <text
              className="threshold-text"
              x={chartWidth - PAD - 2}
              y={y(threshold) - 5}
              textAnchor="end"
            >
              −0,4 m
            </text>
          </>
        )}
        <polyline
          className="series"
          points={values
            .slice(0, projectedStart ?? values.length)
            .map((v, i) => `${x(i)},${y(v)}`)
            .join(" ")}
        />
        {projectedStart !== undefined && (
          <polyline
            className="forecast-line"
            points={values
              .slice(projectedStart - 1)
              .map((v, i) => `${x(projectedStart - 1 + i)},${y(v)}`)
              .join(" ")}
          />
        )}
        {missing.map((i) => (
          <circle key={i} className="gap" cx={x(i)} cy={y(values[i])} r="4" />
        ))}
        {focusDays
          .filter(
            (day) =>
              day <= values.length && day <= (projectedStart ?? values.length),
          )
          .map((day) => (
            <circle
              key={day}
              className="focus-day"
              cx={x(day - 1)}
              cy={y(values[day - 1])}
              r="5"
              aria-label={`Hari ${day}`}
            />
          ))}
      </svg>
      <figcaption>
        {title}. Titik berwarna menandai data asli yang diisi melalui imputasi.
      </figcaption>
    </figure>
  );
}
