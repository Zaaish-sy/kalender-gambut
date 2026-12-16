import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Droplets, Flame, ArrowRight, Waves } from "lucide-react";
import { parseCsv } from "./lib/data.js";
import { imputeRows } from "./lib/impute.js";
import { forecast } from "./lib/forecast.js";
import { classify, classifyWaterTable, LEVELS } from "./lib/risk.js";
import { format } from "./lib/format.js";
import CalendarView from "./components/CalendarView.jsx";
import DataView from "./components/DataView.jsx";
import Methodology from "./components/Methodology.jsx";
import LineChart from "./components/LineChart.jsx";
import RecentTable from "./components/RecentTable.jsx";
import RiskDonut from "./components/RiskDonut.jsx";
import StatCard from "./components/StatCard.jsx";
import { DetailOnly } from "./components/CalendarView.jsx";
import Sidebar from "./components/Sidebar.jsx";

const TABS = ["Kalender", "Data dan imputasi", "Metodologi"];
function buildDays(filled) {
  const observed = filled.map((row, i) => ({ ...row, ...classify(filled, i) }));
  const projected = forecast(filled.map((r) => r.wt)).map((wt, k) => ({
    day: filled.length + k + 1,
    wt,
    imputed: [],
    projected: true,
    level: classifyWaterTable(wt),
  }));
  return [...observed, ...projected];
}
export default function App() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(false);
  const [tab, setTab] = useState(TABS[0]);
  const [method, setMethod] = useState("linear");
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    fetch("/data/sabangau.csv")
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((text) => setRows(parseCsv(text)))
      .catch(() => setError(true));
  }, []);
  const filled = useMemo(
    () => rows && imputeRows(rows, method),
    [rows, method],
  );
  const days = useMemo(() => filled && buildDays(filled), [filled]);
  if (error)
    return (
      <main className="load-state">Data gagal dimuat. Muat ulang halaman.</main>
    );
  if (!days) return <main className="load-state">Memuat data…</main>;
  const observed = days.filter((d) => !d.projected);
  const latest = observed.at(-1);
  const counts = LEVELS.map(
    (_, i) => observed.filter((d) => d.level === i).length,
  );
  const extreme = counts[3];
  return (
    <div className="app-shell">
      <Sidebar
        tab={tab}
        setTab={setTab}
        method={method}
        setMethod={setMethod}
      />
      <main className="main-area">
        {tab === TABS[0] ? (
          <div className="dashboard">
            <header className="page-heading">
              <div>
                <h1>Kalender Panas Risiko Gambut</h1>
                <p>
                  Sabangau <span className="heading-separator">/</span> Data
                  hari ke-1 sampai {observed.length}
                </p>
              </div>
              <div className="latest-pill">
                <span className={`status-dot risk-dot-${latest.level}`} />{" "}
                Terakhir diperbarui <b>Hari ke-{latest.day}</b>
              </div>
            </header>
            <section className="stats-grid" aria-label="Ringkasan kondisi">
              <StatCard
                dark
                icon={Flame}
                label={`Status hari ke-${latest.day}`}
                value={LEVELS[latest.level].name}
                note={LEVELS[latest.level].action}
                level={latest.level}
              />
              <StatCard
                icon={Waves}
                label="Muka air tanah"
                value={`${format(latest.wt, 3)} m`}
                note="30 hari terakhir"
                sparkline={observed.slice(-30).map((d) => d.wt)}
              />
              <StatCard
                icon={CalendarDays}
                label="Hari risiko ekstrem"
                value={`${extreme} / ${observed.length}`}
                note="Dari seluruh pengamatan"
              />
              <StatCard
                projected
                icon={Droplets}
                label={`Proyeksi hari ke-${days.at(-1).day}`}
                value={`${format(days.at(-1).wt, 3)} m`}
                note="Muka air tanah · regresi 14 hari"
              />
            </section>
            <section className="content-grid">
              <div className="panel calendar-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Kalender risiko</h2>
                    <p>Setiap kotak mewakili satu hari pengamatan.</p>
                  </div>
                  <span className="period-label">HARI 1—{observed.length}</span>
                </div>
                <CalendarView
                  days={days}
                  selected={selected ?? latest.day}
                  onSelect={setSelected}
                />
              </div>
              <div className="panel detail-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Detail hari</h2>
                    <p>Klik hari di kalender untuk melihat kondisi.</p>
                  </div>
                </div>
                <DetailOnly days={days} selected={selected ?? latest.day} />
              </div>
            </section>
            <section className="content-grid analysis-grid">
              <div className="panel chart-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Muka air tanah</h2>
                    <p>Pengamatan harian dan proyeksi empat hari.</p>
                  </div>
                  <span className="threshold-key">
                    <i /> Ambang −0,4 m
                  </span>
                </div>
                <LineChart
                  title="Muka air tanah (m)"
                  values={days.map((d) => d.wt)}
                  missing={filled.flatMap((r, i) => (r.wt === null ? [i] : []))}
                  digits={3}
                  threshold={-0.4}
                  projectedStart={observed.length}
                />
              </div>
              <div className="panel distribution-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Sebaran risiko</h2>
                    <p>Klasifikasi {observed.length} hari.</p>
                  </div>
                </div>
                <RiskDonut counts={counts} />
              </div>
            </section>
            <section className="content-grid bottom-grid">
              <div className="panel recent-panel">
                <div className="panel-heading">
                  <div>
                    <h2>7 hari terakhir</h2>
                    <p>Ringkasan pengamatan terbaru.</p>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setTab(TABS[1])}
                  >
                    Lihat data <ArrowRight size={15} />
                  </button>
                </div>
                <RecentTable days={observed.slice(-7)} />
              </div>
              <div className="panel rules-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Aturan klasifikasi</h2>
                    <p>Ambang muka air tanah dan tindakan.</p>
                  </div>
                </div>
                <ul className="rules">
                  {LEVELS.map((l, i) => (
                    <li key={l.name}>
                      <span className={`risk-mark risk-${i}`} />
                      <span>
                        <b>{l.name}</b>
                        <small>{l.range}</small>
                        <small className="rule-action">{l.action}</small>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="rule-note">
                  Kelas naik satu tingkat bila kelembapan tanah di bawah 40 dan
                  tidak ada hujan selama 3 hari.
                </p>
              </div>
            </section>
          </div>
        ) : (
          <div className="subpage">
            <header className="page-heading">
              <div>
                <h1>{tab}</h1>
                <p>Data hari ke-1 sampai {observed.length}</p>
              </div>
            </header>
            {tab === TABS[1] ? (
              <DataView rows={rows} filled={filled} />
            ) : (
              <Methodology />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
