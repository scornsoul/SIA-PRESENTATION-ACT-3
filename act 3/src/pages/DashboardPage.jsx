import SummaryCard from '../components/dashboard/SummaryCard';

// The first page you see. It doesn't hold its own data — it's handed
// the full clients/technicians/appointments lists from App.jsx and just
// does some counting to fill in the summary cards.
function DashboardPage({ clients, technicians, appointments }) {
  // "today" as text in the same format we store dates in, e.g. "2026-08-08"
  const today = new Date().toISOString().slice(0, 10);

  const jobsToday = appointments.filter((a) => a.date === today).length;

  // "2026-08-08".slice(0, 7) gives "2026-08", so this matches any
  // appointment date in the same month, regardless of the day
  const thisMonth = today.slice(0, 7);
  const jobsThisMonth = appointments.filter((a) => a.date.slice(0, 7) === thisMonth).length;

  return (
    <div className="page">
      <div className="summary-grid">
        <SummaryCard label="Active Clients" value={clients.length} />
        <SummaryCard label="Technicians" value={technicians.length} />
        <SummaryCard label="Jobs Today" value={jobsToday} />
        <SummaryCard label="Jobs This Month" value={jobsThisMonth} />
      </div>
    </div>
  );
}

export default DashboardPage;
