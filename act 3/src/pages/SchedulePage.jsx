import { useState } from 'react';
import ScheduleTable from '../components/schedule/ScheduleTable';

// This page has two jobs:
//  1. Show a form to schedule a new job (this is where "Assign Technician" lives)
//  2. Show the list of appointments, filtered to "Today" or "This Month"
function SchedulePage({ clients, technicians, appointments, onAdd }) {
  const [filter, setFilter] = useState('day');
  const [form, setForm] = useState({ clientId: '', technicianId: '', date: '', time: '' });

  const today = new Date().toISOString().slice(0, 10);
  const thisMonth = today.slice(0, 7);

  // build the list of rows to actually show in the table:
  //  - keep only appointments inside the selected date range
  //  - attach the client's name and technician's name to each one,
  //    since the raw appointment only stores their ids
  //  - sort so the earliest date/time comes first
  const filtered = appointments
    .filter((a) => (filter === 'day' ? a.date === today : a.date.slice(0, 7) === thisMonth))
    .map((a) => ({
      ...a,
      clientName: clients.find((c) => c.id === a.clientId)?.name || 'Unknown',
      technicianName: technicians.find((t) => t.id === a.technicianId)?.name || 'Unassigned',
    }))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.clientId || !form.technicianId || !form.date || !form.time) return;

    onAdd({
      // the dropdown values come in as strings, so convert them back to numbers
      clientId: Number(form.clientId),
      technicianId: Number(form.technicianId),
      date: form.date,
      time: form.time,
      status: 'Scheduled',
    });

    setForm({ clientId: '', technicianId: '', date: '', time: '' });
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Schedule</h2>
      </div>

      <form className="panel-form inline-form" onSubmit={handleSubmit}>
        <label>
          Client
          <select value={form.clientId} onChange={handleChange('clientId')} required>
            <option value="">Select client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {/* this dropdown is fed live from the technicians list passed down from App.jsx —
              add a technician on the Roster page and they show up here automatically */}
          Assign Technician
          <select value={form.technicianId} onChange={handleChange('technicianId')} required>
            <option value="">Select technician</option>
            {technicians.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input type="date" value={form.date} onChange={handleChange('date')} required />
        </label>
        <label>
          Time
          <input type="time" value={form.time} onChange={handleChange('time')} required />
        </label>
        <div className="form-actions">
          <button type="submit" className="btn primary">
            Schedule Job
          </button>
        </div>
      </form>

      <ScheduleTable appointments={filtered} filter={filter} onFilterChange={setFilter} />
    </div>
  );
}

export default SchedulePage;
