// Shows the appointments table plus the "Today" / "This Month" toggle.
// "appointments" here already has the client name and technician name
// attached to each row — SchedulePage does that lookup before passing
// the list down, so this component doesn't need to know about clients
// or technicians at all.
function ScheduleTable({ appointments, filter, onFilterChange }) {
  return (
    <div className="panel">
      <div className="schedule-filter">
        <button
          type="button"
          className={`filter-btn${filter === 'day' ? ' active' : ''}`}
          onClick={() => onFilterChange('day')}
        >
          Today
        </button>
        <button
          type="button"
          className={`filter-btn${filter === 'month' ? ' active' : ''}`}
          onClick={() => onFilterChange('month')}
        >
          This Month
        </button>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Client</th>
            <th>Technician</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => (
            <tr key={a.id}>
              <td>{a.date}</td>
              <td>{a.time}</td>
              <td>{a.clientName}</td>
              <td>{a.technicianName}</td>
              <td>
                <span className="badge scheduled">{a.status}</span>
              </td>
            </tr>
          ))}
          {appointments.length === 0 && (
            <tr>
              <td colSpan="5" className="empty-row">
                No appointments in this range.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ScheduleTable;
