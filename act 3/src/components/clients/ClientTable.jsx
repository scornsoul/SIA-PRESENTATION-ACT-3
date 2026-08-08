import { useState } from 'react';

// Shows the list of clients as a table, with a search box on top.
// "onView", "onEdit" and "onDelete" are just callbacks — this component
// doesn't change any data itself, it tells ClientDirectoryPage what
// happened and lets that page decide what to do about it.
function ClientTable({ clients, onView, onEdit, onDelete }) {
  // the search box's current text lives right here, since
  // nothing outside this component needs to know about it
  const [search, setSearch] = useState('');

  // only keep clients whose name contains the search text
  // (case-insensitive, so "santos" also matches "Santos Bakery")
  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="panel">
      <input
        className="search-input"
        placeholder="Search clients..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Base Fee</th>
            <th>Registered</th>
            <th>Status</th>
            <th>Contract</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* one row per client that matches the search */}
          {filtered.map((client) => (
            <tr key={client.id}>
              <td>{client.name}</td>
              <td>₱{client.baseFee.toLocaleString()}</td>
              <td>{client.registrationDate}</td>
              <td>
                <span className={`badge ${client.commercialStatus.toLowerCase()}`}>
                  {client.commercialStatus}
                </span>
              </td>
              <td>{client.contractFile || '—'}</td>
              <td className="actions">
                <button type="button" className="btn small" onClick={() => onView(client)}>
                  View
                </button>
                <button type="button" className="btn small" onClick={() => onEdit(client)}>
                  Edit
                </button>
                <button type="button" className="btn small danger" onClick={() => onDelete(client.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {/* show a friendly message instead of an empty table */}
          {filtered.length === 0 && (
            <tr>
              <td colSpan="6" className="empty-row">
                No clients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ClientTable;
