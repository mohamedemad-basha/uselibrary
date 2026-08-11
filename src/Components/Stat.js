export default function Stat({ statNumber, children }) {
  return (
    <div className="stat">
      <span className="stat-number">{statNumber}</span>
      <span className="stat-label">{children}</span>
    </div>
  );
}
