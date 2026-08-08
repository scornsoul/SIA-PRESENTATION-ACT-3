import { useState } from 'react';
import technicianService from '../services/TechnicianService';

const emptyForm = { name: '', phone: '', email: '' };

// UI-only for now: technicians start from the existing TechnicianService
// data but are then edited in local state, since there's no
// create/update/deactivate logic wired up yet. Swap this for real
// service calls once that lands, the same way ClientDirectory talks
// to ClientController.
const initialTechnicians = technicianService.getAllTechniciansIncludingInactive().map(t => ({
    id: t.getId(),
    name: t.getName(),
    phone: t.getPhone(),
    email: t.getEmail(),
    isActive: t.isActive
}));

/**
 * TechnicianRoster Component - Like Java @Component
 * Displays technicians in a table with search and add/edit/deactivate actions
 */
function TechnicianRoster() {
    const [technicians, setTechnicians] = useState(initialTechnicians);
    const [searchTerm, setSearchTerm] = useState('');
    const [modalMode, setModalMode] = useState(null); // 'add' | 'edit'
    const [selectedTechnician, setSelectedTechnician] = useState(null);
    const [formData, setFormData] = useState(emptyForm);

    const filteredTechnicians = technicians.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const openModal = (mode, technician = null) => {
        setSelectedTechnician(technician);
        setFormData(technician
            ? { name: technician.name, phone: technician.phone, email: technician.email }
            : emptyForm);
        setModalMode(mode);
    };

    const closeModal = () => {
        setModalMode(null);
        setSelectedTechnician(null);
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            const nextId = technicians.length ? Math.max(...technicians.map(t => t.id)) + 1 : 1;
            setTechnicians([...technicians, { id: nextId, ...formData, isActive: true }]);
        } else {
            setTechnicians(technicians.map(t =>
                t.id === selectedTechnician.id ? { ...t, ...formData } : t
            ));
        }
        closeModal();
    };

    const toggleActive = (technician) => {
        setTechnicians(technicians.map(t =>
            t.id === technician.id ? { ...t, isActive: !t.isActive } : t
        ));
    };

    return (
        <>
            <div className="page-header">
                <h2>Technician Roster</h2>
                <button className="btn primary" onClick={() => openModal('add')}>Add Technician</button>
            </div>

            <input
                type="text"
                className="search-input"
                placeholder="Search by name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="panel">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTechnicians.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="empty-row">No technicians found</td>
                            </tr>
                        ) : filteredTechnicians.map(technician => (
                            <tr key={technician.id}>
                                <td>{technician.name}</td>
                                <td>{technician.phone}</td>
                                <td>{technician.email}</td>
                                <td><span className="badge">{technician.isActive ? 'Active' : 'Inactive'}</span></td>
                                <td className="actions">
                                    <button className="btn small" onClick={() => openModal('edit', technician)}>Edit</button>
                                    <button className="btn small danger" onClick={() => toggleActive(technician)}>
                                        {technician.isActive ? 'Deactivate' : 'Activate'}
                                    </button>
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
                        <h2>{modalMode === 'add' ? 'Add Technician' : 'Edit Technician'}</h2>
                        <form className="panel-form" onSubmit={handleSubmit}>
                            <label>
                                Name
                                <input name="name" value={formData.name} onChange={handleInputChange} required />
                            </label>
                            <label>
                                Phone
                                <input name="phone" value={formData.phone} onChange={handleInputChange} required />
                            </label>
                            <label>
                                Email
                                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                            </label>
                            <div className="form-actions">
                                <button type="submit" className="btn primary">{modalMode === 'add' ? 'Create' : 'Save'}</button>
                                <button type="button" className="btn" onClick={closeModal}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default TechnicianRoster;
