import { LEVELS } from "../lib/risk.js";
import { format } from "../lib/format.js";
export default function RecentTable({ days }) {
  return (
    <div className="table-scroll recent-scroll">
      <table className="recent-table">
        <thead>
          <tr>
            <th>Hari</th>
            <th>Muka air tanah</th>
            <th>Kelembapan</th>
            <th>Hujan</th>
            <th>Risiko</th>
          </tr>
        </thead>
        <tbody>
          {days.map((d) => (
            <tr key={d.day}>
              <td>Hari {d.day}</td>
              <td>{format(d.wt, 3)} m</td>
              <td>{format(d.sm, 1)}</td>
              <td>{format(d.rf, 4)}</td>
              <td>
                <span className={`risk-label risk-text-${d.level}`}>
                  <i className={`risk-mark risk-${d.level}`} />
                  {LEVELS[d.level].name}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
