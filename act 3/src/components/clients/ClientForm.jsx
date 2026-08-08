import { useState } from 'react';

// what the form looks like when it's empty (adding a brand new client)
const emptyClient = {
  name: '',
  baseFee: '',
  registrationDate: '',
  commercialStatus: 'Residential',
  contractFile: '',
};

// This same form is used for BOTH adding a new client and editing an
// existing one. If "initialData" is given, we're editing — the form
// starts pre-filled with that client's info instead of being empty.
function ClientForm({ initialData, onSubmit, onCancel }) {
  // "form" holds whatever the user has typed so far.
  // We start it as either the existing client's data, or a blank form.
  const [form, setForm] = useState(initialData || emptyClient);

  // Every text/number/select input calls this when it changes.
  // It updates just that one field in "form" and leaves the rest alone.
  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  // The file input is special — we don't upload the file anywhere,
  // we just remember its name so it shows up in the table later.
  const handleFile = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, contractFile: file ? file.name : '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the browser from reloading the page
    if (!form.name.trim()) return; // require a name before saving
    onSubmit({ ...form, baseFee: Number(form.baseFee) || 0 });
  };

  return (
    <form className="panel-form" onSubmit={handleSubmit}>
      <label>
        Client Name
        <input value={form.name} onChange={handleChange('name')} required />
      </label>
      <label>
        Base Fee (₱)
        <input type="number" min="0" value={form.baseFee} onChange={handleChange('baseFee')} required />
      </label>
      <label>
        Registration Date
        <input type="date" value={form.registrationDate} onChange={handleChange('registrationDate')} required />
      </label>
      <label>
        Commercial Status
        <select value={form.commercialStatus} onChange={handleChange('commercialStatus')}>
          <option value="Residential">Residential</option>
          <option value="Commercial">Commercial</option>
        </select>
      </label>
      <label>
        Contract File
        <input type="file" onChange={handleFile} />
        {form.contractFile && <span className="file-name">{form.contractFile}</span>}
      </label>
      <div className="form-actions">
        {/* button text changes depending on whether we're adding or editing */}
        <button type="submit" className="btn primary">
          {initialData ? 'Save Changes' : 'Add Client'}
        </button>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ClientForm;
