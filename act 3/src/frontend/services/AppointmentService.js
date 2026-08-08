import Appointment from '../Model/Appointment';
import { initialAppointments } from '../../data/mockData';

/**
 * AppointmentService - Like a Java @Service
 * Owns the in-memory appointment list
 */
class AppointmentService {
    constructor() {
        this.appointments = initialAppointments.map(Appointment.createFromObject);
    }

    getAllAppointments() {
        return this.appointments;
    }

    getAppointmentForClient(clientId) {
        return this.appointments.find(a => a.getClientId() === Number(clientId)) || null;
    }

    getTodaysAppointments() {
        const today = new Date().toISOString().split('T')[0];
        return this.appointments.filter(a => a.getDate() === today);
    }
}

// Singleton instance - Like a Spring @Bean
const appointmentService = new AppointmentService();
export default appointmentService;
