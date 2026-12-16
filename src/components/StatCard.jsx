import Sparkline from "./Sparkline.jsx";
export default function StatCard({
  dark,
  icon: Icon,
  label,
  value,
  note,
  sparkline,
  projected,
  level,
}) {
  return (
    <article
      className={`stat-card${dark ? ` stat-dark risk-bg-${level}` : ""}${projected ? " stat-projected" : ""}`}
    >
      <div className="stat-top">
        <span>{label}</span>
        <Icon size={18} strokeWidth={1.8} />
      </div>
      <strong className={dark ? "stat-risk" : ""}>{value}</strong>
      <div className="stat-bottom">
        <span>{note}</span>
        {sparkline && <Sparkline values={sparkline} />}
      </div>
    </article>
  );
}
