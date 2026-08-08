import { useState, useEffect } from 'react';
import clientController from '../controllers/ClientController';
import technicianService from '../services/TechnicianService';
import appointmentService from '../services/AppointmentService';

const emptyForm = {
    name: '',
    baseFee: '',
    registrationDate: '',
    commercialStatus: 'Residential',
    contractFile: ''
};

/**
 * ClientDirectory Component - Like Java @Component
 * Displays searchable table with CRUD operations
 */
function ClientDirectory() {
    const [clients, setClients] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [modalMode, setModalMode] = useState(null); // 'add' | 'edit' | 'view' | 'delete'
    const [selectedClient, setSelectedClient] = useState(null);
    const [formData, setFormData] = useState(emptyForm);
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadClients();
    }, [searchTerm]);

    const loadClients = () => {
        setClients(clientController.getClients(searchTerm));
    };

    const openModal = (mode, client = null) => {
        setMessage('');
        setSelectedClient(client);
        setFormData(client ? {
            name: client.getName(),
            baseFee: client.getBaseFee(),
            registrationDate: client.getRegistrationDate(),
            commercialStatus: client.getCommercialStatus(),
            contractFile: client.getContractFile()
        } : emptyForm);
        setModalMode(mode);
    };

    const closeModal = () => {
        setModalMode(null);
        setSelectedClient(null);
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = modalMode === 'add'
            ? clientController.createClient(formData)
            : clientController.updateClient(selectedClient.getId(), formData);

        if (result.success) {
            loadClients();
            closeModal();
        } else {
            setMessage(result.message);
        }
    };

    const handleArchive = () => {
        clientController.archiveClient(selectedClient.getId());
        loadClients();
        closeModal();
    };

    const getTechnicianName = (clientId) => {
        const appointment = appointmentService.getAppointmentForClient(clientId);
        return appointment ? technicianService.getTechnicianName(appointment.getTechnicianId()) : 'Not assigned';
    };

    return (
        <>
            <div className="page-header">
                <h2>Client Directory</h2>
                <button className="btn primary" onClick={() => openModal('add')}>Add Client</button>
            </div>

            <input
                type="text"
                className="search-input"
                placeholder="Search by name, fee, or status"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="panel">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Client</th>
                            <th>Base Fee</th>
                            <th>Registered</th>
                            <th>Status</th>
                            <th>Technician</th>
                            <th>Contract</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="empty-row">No clients found</td>
                            </tr>
                        ) : clients.map(client => (
                            <tr key={client.getId()}>
                                <td>{client.getName()}</td>
                                <td>₱{client.getBaseFee().toLocaleString()}</td>
                                <td>{client.getRegistrationDate()}</td>
                                <td><span className="badge">{client.getCommercialStatus()}</span></td>
                                <td>{getTechnicianName(client.getId())}</td>
                                <td className="file-name">{client.getContractFile()}</td>
                                <td className="actions">
                                    <button className="btn small" onClick={() => openModal('view', client)}>View</button>
                                    <button className="btn small" onClick={() => openModal('edit', client)}>Edit</button>
                                    <button className="btn small danger" onClick={() => openModal('delete', client)}>Archive</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {(modalMode === 'add' || modalMode === 'edit') && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>×</button>
                        <h2>{modalMode === 'add' ? 'Add Client' : 'Edit Client'}</h2>
                        <form className="panel-form" onSubmit={handleSubmit}>
                            {message && <p className="form-error">{message}</p>}
                            <label>
                                Name
                                <input name="name" value={formData.name} onChange={handleInputChange} required />
                            </label>
                            <label>
                                Base Fee (₱)
                                <input type="number" name="baseFee" value={formData.baseFee} onChange={handleInputChange} required />
                            </label>
                            <label>
                                Registration Date
                                <input type="date" name="registrationDate" value={formData.registrationDate} onChange={handleInputChange} required />
                            </label>
                            <label>
                                Status
                                <select name="commercialStatus" value={formData.commercialStatus} onChange={handleInputChange}>
                                    <option value="Residential">Residential</option>
                                    <option value="Commercial">Commercial</option>
                                </select>
                            </label>
                            <label>
                                Contract File
                                <input name="contractFile" value={formData.contractFile} onChange={handleInputChange} />
                            </label>
                            <div className="form-actions">
                                <button type="submit" className="btn primary">{modalMode === 'add' ? 'Create' : 'Save'}</button>
                                <button type="button" className="btn" onClick={closeModal}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {modalMode === 'view' && selectedClient && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>×</button>
                        <h2>{selectedClient.getName()}</h2>
                        <dl className="detail-list">
                            <dt>Base Fee</dt><dd>₱{selectedClient.getBaseFee().toLocaleString()}</dd>
                            <dt>Registered</dt><dd>{selectedClient.getRegistrationDate()}</dd>
                            <dt>Status</dt><dd>{selectedClient.getCommercialStatus()}</dd>
                            <dt>Contract</dt><dd>{selectedClient.getContractFile()}</dd>
                            <dt>Technician</dt><dd>{getTechnicianName(selectedClient.getId())}</dd>
                        </dl>
                    </div>
                </div>
            )}

            {modalMode === 'delete' && selectedClient && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>×</button>
                        <h2>Archive client?</h2>
                        <p>{selectedClient.getName()} will be archived. This can't be undone.</p>
                        <div className="form-actions">
                            <button className="btn danger" onClick={handleArchive}>Archive</button>
                            <button className="btn" onClick={closeModal}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default ClientDirectory;
