import { useMemo, useState } from "react";
import { VARIABLES } from "../lib/data.js";
import { evaluate } from "../lib/evaluate.js";
import { format } from "../lib/format.js";
import LineChart from "./LineChart.jsx";

export default function DataView({ rows, filled }) {
  const [key, setKey] = useState("wt");
  const variable = VARIABLES.find((v) => v.key === key);
  const scores = useMemo(() => evaluate(rows.map((r) => r[key])), [rows, key]);
  const best = scores.reduce((a, b) => (b.rmse < a.rmse ? b : a));
  const missing = rows.flatMap((r, i) => (r[key] === null ? [i] : []));

  return (
    <>
      <section className="panel">
        <label>
          Variabel{" "}
          <select value={key} onChange={(e) => setKey(e.target.value)}>
            {VARIABLES.map((v) => (
              <option key={v.key} value={v.key}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
        <LineChart
          title={variable.label}
          values={filled.map((r) => r[key])}
          missing={missing}
          digits={variable.digits}
        />
      </section>

      <section className="panel">
        <h2>Evaluasi imputasi</h2>
        <p>
          10% nilai diketahui disembunyikan acak, diulang 30 kali. Terbaik
          (RMSE): <strong>{best.label}</strong>.
        </p>
        <table>
          <thead>
            <tr>
              <th>Metode</th>
              <th>RMSE</th>
              <th>MAPE (%)</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((s) => (
              <tr key={s.id}>
                <td>{s.label}</td>
                <td>{format(s.rmse, 4)}</td>
                <td>{format(s.mape, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h2>Data asli</h2>
        <div className="scroll table-scroll data-table-scroll">
          <table>
            <thead>
              <tr>
                <th>Hari</th>
                {VARIABLES.map((v) => (
                  <th key={v.key}>{v.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.day}>
                  <td>{r.day}</td>
                  {VARIABLES.map((v) => (
                    <td
                      key={v.key}
                      className={r[v.key] === null ? "missing" : undefined}
                    >
                      {r[v.key] === null
                        ? "hilang"
                        : format(r[v.key], v.digits)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
