// Read-only display of one client's full details.
// This is the "View" feature — separate from Edit, it never changes
// anything, it just shows everything about the client in one place.
function ClientViewModal({ client }) {
  return (
    <div>
      <h2>{client.name}</h2>
      <dl className="detail-list">
        <dt>Base Fee</dt>
        <dd>₱{client.baseFee.toLocaleString()}</dd>

        <dt>Registration Date</dt>
        <dd>{client.registrationDate}</dd>

        <dt>Status</dt>
        <dd>
          <span className={`badge ${client.commercialStatus.toLowerCase()}`}>{client.commercialStatus}</span>
        </dd>

        <dt>Contract File</dt>
        <dd>{client.contractFile || 'No file uploaded'}</dd>
      </dl>
    </div>
  );
}

export default ClientViewModal;
