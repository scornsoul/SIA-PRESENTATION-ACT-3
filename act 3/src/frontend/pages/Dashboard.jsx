import { useState, useEffect } from 'react';
import clientController from '../controllers/ClientController';
import technicianService from '../services/TechnicianService';
import appointmentService from '../services/AppointmentService';

/**
 * Dashboard Component - Like Java @Component
 * Shows overview statistics and summary cards
 */
function Dashboard() {
    const [stats, setStats] = useState({
        totalClients: 0,
        activeClients: 0,
        commercial: 0,
        residential: 0,
        technicians: 0,
        appointments: 0,
        todayAppointments: 0
    });
    const [recentClients, setRecentClients] = useState([]);
    const [todaySchedule, setTodaySchedule] = useState([]);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = () => {
        setStats(clientController.getDashboardStats());
        setRecentClients(clientController.getClients().slice(0, 5));

        const today = new Date().toISOString().split('T')[0];
        setTodaySchedule(appointmentService.getAllAppointments().filter(a => a.getDate() === today));
    };

    const getTechnicianName = (techId) => technicianService.getTechnicianById(techId)?.getName() ?? 'Unassigned';
    const getClientName = (clientId) => clientController.getClient(clientId)?.getName() ?? 'Unknown';

    return (
        <>
            <div className="page-header">
                <h2>Dashboard</h2>
            </div>

            <div className="summary-grid">
                <div className="summary-card">
                    <span className="summary-value">{stats.totalClients}</span>
                    <span className="summary-label">Total Clients</span>
                </div>
                <div className="summary-card">
                    <span className="summary-value">{stats.commercial}</span>
                    <span className="summary-label">Commercial</span>
                </div>
                <div className="summary-card">
                    <span className="summary-value">{stats.residential}</span>
                    <span className="summary-label">Residential</span>
                </div>
                <div className="summary-card">
                    <span className="summary-value">{stats.technicians}</span>
                    <span className="summary-label">Technicians</span>
                </div>
                <div className="summary-card">
                    <span className="summary-value">{stats.appointments}</span>
                    <span className="summary-label">Appointments</span>
                </div>
                <div className="summary-card">
                    <span className="summary-value">{stats.todayAppointments}</span>
                    <span className="summary-label">Today</span>
                </div>
            </div>

            <div className="columns-2">
                <div className="panel">
                    <h2>Recent Clients</h2>
                    {recentClients.length === 0 ? (
                        <p className="empty-row">No clients yet</p>
                    ) : (
                        <table className="data-table">
                            <tbody>
                                {recentClients.map(client => (
                                    <tr key={client.getId()}>
                                        <td>{client.getName()}</td>
                                        <td><span className="badge">{client.getCommercialStatus()}</span></td>
                                        <td>₱{client.getBaseFee().toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="panel">
                    <h2>Today's Schedule</h2>
                    {todaySchedule.length === 0 ? (
                        <p className="empty-row">No appointments today</p>
                    ) : (
                        <table className="data-table">
                            <tbody>
                                {todaySchedule.map(appt => (
                                    <tr key={appt.getId()}>
                                        <td>{appt.getTime()}</td>
                                        <td>{getClientName(appt.getClientId())}</td>
                                        <td>{getTechnicianName(appt.getTechnicianId())}</td>
                                        <td><span className="badge">{appt.getStatus()}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </>
    );
}

export default Dashboard;
