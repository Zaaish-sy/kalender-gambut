import { CalendarDays, Database, BookOpen, Leaf } from "lucide-react";
import { METHODS } from "../lib/impute.js";
const TABS = ["Kalender", "Data dan imputasi", "Metodologi"];
const ICONS = [CalendarDays, Database, BookOpen];
export default function Sidebar({ tab, setTab, method, setMethod }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="/" aria-label="Sabangau, beranda">
        <span className="brand-mark">
          <Leaf size={20} />
        </span>
        <span>
          Sabangau<small>PANTAU RISIKO GAMBUT</small>
        </span>
      </a>
      <nav className="side-nav" aria-label="Navigasi utama">
        {TABS.map((t, i) => {
          const Icon = ICONS[i];
          return (
            <button
              key={t}
              className="nav-item"
              aria-current={tab === t ? "page" : undefined}
              onClick={() => setTab(t)}
            >
              <Icon size={18} />
              {t}
            </button>
          );
        })}
      </nav>
      <div className="sidebar-method">
        <label htmlFor="method">Metode imputasi</label>
        <select
          id="method"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          {Object.entries(METHODS).map(([id, m]) => (
            <option key={id} value={id}>
              {m.label}
            </option>
          ))}
        </select>
        <p>Mengisi nilai pengamatan yang kosong.</p>
      </div>
      <div className="sidebar-foot">
        <span className="status-dot" /> Data Sabangau <span>•</span> 192 hari
      </div>
    </aside>
  );
}
