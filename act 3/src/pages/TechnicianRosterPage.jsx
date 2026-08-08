import { useState } from 'react';
import TechnicianCard from '../components/technicians/TechnicianCard';
import RosterForm from '../components/technicians/RosterForm';

function TechnicianRosterPage({ technicians, onAdd, onDelete }) {
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (data) => {
    onAdd(data);
    setShowForm(false);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Technician Roster</h2>
        {!showForm && (
          <button type="button" className="btn primary" onClick={() => setShowForm(true)}>
            + New Technician
          </button>
        )}
      </div>

      {showForm && <RosterForm onSubmit={handleSubmit} onCancel={() => setShowForm(false)} />}

      {/* one TechnicianCard per technician in the roster */}
      <div className="tech-grid">
        {technicians.map((tech) => (
          <TechnicianCard key={tech.id} technician={tech} onDelete={onDelete} />
        ))}
        {technicians.length === 0 && <p className="empty-row">No technicians on the roster.</p>}
      </div>
    </div>
  );
}

export default TechnicianRosterPage;
