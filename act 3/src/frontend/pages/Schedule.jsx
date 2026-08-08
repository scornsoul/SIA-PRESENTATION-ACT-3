import { useState } from 'react';
import clientController from '../controllers/ClientController';
import technicianService from '../services/TechnicianService';
import appointmentService from '../services/AppointmentService';

const STATUS_FILTERS = ['All', 'Scheduled', 'Completed', 'Cancelled'];

const emptyForm = {
    clientId: '',
    technicianId: '',
    date: '',
    time: '',
    status: 'Scheduled'
};

// UI-only for now: appointments start from the existing AppointmentService
// data but are then edited in local state, since there's no
// ScheduleController/create-update-cancel logic yet. Once that lands,
// swap the local `appointments` state + handlers below for real
// service calls, the same way ClientDirectory talks to ClientController.
const initialAppointments = appointmentService.getAllAppointments().map(a => ({
    id: a.getId(),
    clientId: a.getClientId(),
    technicianId: a.getTechnicianId(),
    date: a.getDate(),
    time: a.getTime(),
    status: a.getStatus()
}));

/**
 * Schedule Component - Like Java @Component
 * Lists appointments with status filtering and add/edit/cancel actions
 */
function Schedule() {
    const [appointments, setAppointments] = useState(initialAppointments);
    const [statusFilter, setStatusFilter] = useState('All');
    const [modalMode, setModalMode] = useState(null); // 'add' | 'edit'
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [formData, setFormData] = useState(emptyForm);

    const clients = clientController.getClients();
    const technicians = technicianService.getAllTechnicians();

    const getClientName = (id) => clientController.getClient(id)?.getName() ?? 'Unknown';
    const getTechnicianName = (id) => technicianService.getTechnicianById(id)?.getName() ?? 'Unassigned';

    const filteredAppointments = appointments
        .filter(a => statusFilter === 'All' || a.status === statusFilter)
        .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

    const openModal = (mode, appointment = null) => {
        setSelectedAppointment(appointment);
        setFormData(appointment ? {
            clientId: appointment.clientId,
            technicianId: appointment.technicianId,
            date: appointment.date,
            time: appointment.time,
            status: appointment.status
        } : emptyForm);
        setModalMode(mode);
    };

    const closeModal = () => {
        setModalMode(null);
        setSelectedAppointment(null);
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            clientId: Number(formData.clientId),
            technicianId: Number(formData.technicianId)
        };

        if (modalMode === 'add') {
            const nextId = appointments.length ? Math.max(...appointments.map(a => a.id)) + 1 : 1;
            setAppointments([...appointments, { id: nextId, ...payload }]);
        } else {
            setAppointments(appointments.map(a =>
                a.id === selectedAppointment.id ? { ...a, ...payload } : a
            ));
        }
        closeModal();
    };

    const handleCancel = (appointment) => {
        setAppointments(appointments.map(a =>
            a.id === appointment.id ? { ...a, status: 'Cancelled' } : a
        ));
    };

    return (
        <>
            <div className="page-header">
                <h2>Schedule</h2>
                <button className="btn primary" onClick={() => openModal('add')}>Add Appointment</button>
            </div>

            <div className="schedule-filter">
                {STATUS_FILTERS.map(status => (
                    <button
                        key={status}
                        className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
                        onClick={() => setStatusFilter(status)}
                    >
                        {status}
                    </button>
                ))}
            </div>

            <div className="panel">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Client</th>
                            <th>Technician</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="empty-row">No appointments found</td>
                            </tr>
                        ) : filteredAppointments.map(appointment => (
                            <tr key={appointment.id}>
                                <td>{appointment.date}</td>
                                <td>{appointment.time}</td>
                                <td>{getClientName(appointment.clientId)}</td>
                                <td>{getTechnicianName(appointment.technicianId)}</td>
                                <td><span className="badge">{appointment.status}</span></td>
                                <td className="actions">
                                    <button className="btn small" onClick={() => openModal('edit', appointment)}>Edit</button>
                                    <button
                                        className="btn small danger"
                                        onClick={() => handleCancel(appointment)}
                                        disabled={appointment.status === 'Cancelled'}
                                    >
                                        Cancel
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
                        <h2>{modalMode === 'add' ? 'Add Appointment' : 'Edit Appointment'}</h2>
                        <form className="panel-form" onSubmit={handleSubmit}>
                            <label>
                                Client
                                <select name="clientId" value={formData.clientId} onChange={handleInputChange} required>
                                    <option value="" disabled>Select a client</option>
                                    {clients.map(client => (
                                        <option key={client.getId()} value={client.getId()}>{client.getName()}</option>
                                    ))}
                                </select>
                            </label>
                            <label>
                                Technician
                                <select name="technicianId" value={formData.technicianId} onChange={handleInputChange} required>
                                    <option value="" disabled>Select a technician</option>
                                    {technicians.map(tech => (
                                        <option key={tech.getId()} value={tech.getId()}>{tech.getName()}</option>
                                    ))}
                                </select>
                            </label>
                            <label>
                                Date
                                <input type="date" name="date" value={formData.date} onChange={handleInputChange} required />
                            </label>
                            <label>
                                Time
                                <input type="time" name="time" value={formData.time} onChange={handleInputChange} required />
                            </label>
                            <label>
                                Status
                                <select name="status" value={formData.status} onChange={handleInputChange}>
                                    <option value="Scheduled">Scheduled</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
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

export default Schedule;
