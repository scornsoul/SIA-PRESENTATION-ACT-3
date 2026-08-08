// One card in the technician roster grid.
// "technician" is a single technician object like { id, name, phone, email }.
// "onDelete" gets called with just the id when the Remove button is clicked —
// the actual confirm() dialog and array update happen up in App.jsx.
function TechnicianCard({ technician, onDelete }) {
  return (
    <div className="tech-card">
      {/* just show the first letter of their name as a little avatar */}
      <div className="tech-avatar">{technician.name.charAt(0)}</div>
      <div className="tech-info">
        <h3>{technician.name}</h3>
        <p>{technician.phone}</p>
        <p>{technician.email}</p>
      </div>
      <button type="button" className="btn small danger" onClick={() => onDelete(technician.id)}>
        Remove
      </button>
    </div>
  );
}

export default TechnicianCard;
