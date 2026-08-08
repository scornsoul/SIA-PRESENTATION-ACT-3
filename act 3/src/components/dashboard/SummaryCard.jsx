// One little box on the Dashboard page, e.g. "4  Active Clients".
// It just displays whatever number and label it's given —
// the DashboardPage is the one that does the counting.
function SummaryCard({ label, value }) {
  return (
    <div className="summary-card">
      <span className="summary-value">{value}</span>
      <span className="summary-label">{label}</span>
    </div>
  );
}

export default SummaryCard;
