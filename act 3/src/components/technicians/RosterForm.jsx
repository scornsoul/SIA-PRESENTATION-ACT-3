import { useState } from 'react';

const emptyTech = { name: '', phone: '', email: '' };

// Small form for adding a new technician to the roster.
// Unlike ClientForm, this one is only ever used for "add" — there's
// no edit mode here, since the feature list only asked for add + delete.
function RosterForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyTech);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSubmit(form);
    setForm(emptyTech); // clear the form so it's ready for the next technician
  };

  return (
    <form className="panel-form" onSubmit={handleSubmit}>
      <label>
        Technician Name
        <input value={form.name} onChange={handleChange('name')} required />
      </label>
      <label>
        Phone
        <input value={form.phone} onChange={handleChange('phone')} required />
      </label>
      <label>
        Email
        <input type="email" value={form.email} onChange={handleChange('email')} required />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn primary">
          Add Technician
        </button>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default RosterForm;
