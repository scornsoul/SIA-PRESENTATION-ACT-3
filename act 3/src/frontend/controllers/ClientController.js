import Client from '../Model/Client';
import { initialClients } from '../../data/mockData';
import technicianService from '../services/TechnicianService';
import appointmentService from '../services/AppointmentService';

/**
 * ClientController - Like a Java @Controller
 * Owns the in-memory client list and the CRUD/business logic around it
 */
class ClientController {
    constructor() {
        this.clients = initialClients.map(Client.createFromObject);
        this.nextId = this.clients.length
            ? Math.max(...this.clients.map(c => c.getId())) + 1
            : 1;
    }

    getClients(searchTerm = '') {
        const active = this.clients.filter(c => !c.isArchived);
        if (!searchTerm) return active;

        const term = searchTerm.toLowerCase();
        return active.filter(c =>
            c.getName().toLowerCase().includes(term) ||
            c.getCommercialStatus().toLowerCase().includes(term) ||
            String(c.getBaseFee()).includes(term)
        );
    }

    getClient(id) {
        return this.clients.find(c => c.getId() === Number(id)) || null;
    }

    createClient(formData) {
        if (!formData.name || !formData.baseFee || !formData.registrationDate) {
            return { success: false, message: 'Please fill in all required fields.' };
        }

        const client = new Client(
            this.nextId++,
            formData.name,
            Number(formData.baseFee),
            formData.registrationDate,
            formData.commercialStatus,
            formData.contractFile
        );
        this.clients.push(client);
        return { success: true, message: `${client.getName()} was added successfully.` };
    }

    updateClient(id, formData) {
        const client = this.getClient(id);
        if (!client) {
            return { success: false, message: 'Client not found.' };
        }

        client.setName(formData.name);
        client.setBaseFee(Number(formData.baseFee));
        client.setRegistrationDate(formData.registrationDate);
        client.setCommercialStatus(formData.commercialStatus);
        client.setContractFile(formData.contractFile);
        return { success: true, message: `${client.getName()} was updated successfully.` };
    }

    archiveClient(id) {
        const client = this.getClient(id);
        if (!client) {
            return { success: false, message: 'Client not found.' };
        }

        client.archive();
        return { success: true, message: `${client.getName()} was archived.` };
    }

    getDashboardStats() {
        const activeClients = this.clients.filter(c => !c.isArchived);
        return {
            totalClients: this.clients.length,
            activeClients: activeClients.length,
            commercial: activeClients.filter(c => c.isCommercial()).length,
            residential: activeClients.filter(c => c.isResidential()).length,
            technicians: technicianService.getAllTechnicians().length,
            appointments: appointmentService.getAllAppointments().length,
            todayAppointments: appointmentService.getTodaysAppointments().length
        };
    }
}

// Singleton instance - Like a Spring @Bean
const clientController = new ClientController();
export default clientController;
