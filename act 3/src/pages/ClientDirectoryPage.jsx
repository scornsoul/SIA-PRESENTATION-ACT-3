import { useState } from 'react';
import ClientTable from '../components/clients/ClientTable';
import ClientForm from '../components/clients/ClientForm';
import ClientViewModal from '../components/clients/ClientViewModal';
import Modal from '../components/shared/Modal';

// This page owns three small pieces of "what's currently showing" state,
// and passes the real data + save/delete handlers down from the props
// it gets from App.jsx (onAdd / onUpdate / onDelete).
function ClientDirectoryPage({ clients, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  // null = we're adding a new client. An actual client object = we're editing that one.
  const [editingClient, setEditingClient] = useState(null);
  // the client currently being looked at in the View modal (null = none open)
  const [viewingClient, setViewingClient] = useState(null);

  const closeForm = () => {
    setShowForm(false);
    setEditingClient(null);
  };

  // ClientForm calls this with the values the user typed in,
  // whether it was an "add" or an "edit"
  const handleSubmit = (data) => {
    if (editingClient) {
      onUpdate(editingClient.id, data);
    } else {
      onAdd(data);
    }
    closeForm();
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setShowForm(true);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Client Directory</h2>
        <button type="button" className="btn primary" onClick={() => setShowForm(true)}>
          + New Client
        </button>
      </div>

      {/* Create / Edit now opens as a real modal instead of an inline form */}
      {showForm && (
        <Modal onClose={closeForm}>
          <ClientForm initialData={editingClient} onSubmit={handleSubmit} onCancel={closeForm} />
        </Modal>
      )}

      {/* View shows a read-only modal with the client's full details */}
      {viewingClient && (
        <Modal onClose={() => setViewingClient(null)}>
          <ClientViewModal client={viewingClient} />
        </Modal>
      )}

      <ClientTable clients={clients} onView={setViewingClient} onEdit={handleEdit} onDelete={onDelete} />
    </div>
  );
}

export default ClientDirectoryPage;
