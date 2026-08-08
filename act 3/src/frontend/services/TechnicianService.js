import Technician from '../Model/Technician';
import { initialTechnicians } from '../../data/mockData';

/**
 * TechnicianService - Like a Java @Service
 * Owns the in-memory technician list
 */
class TechnicianService {
    constructor() {
        this.technicians = initialTechnicians.map(Technician.createFromObject);
    }

    getAllTechnicians() {
        return this.technicians.filter(t => t.isActive);
    }

    getAllTechniciansIncludingInactive() {
        return this.technicians;
    }

    getTechnicianById(id) {
        return this.technicians.find(t => t.getId() === Number(id)) || null;
    }

    getTechnicianName(id) {
        const tech = this.getTechnicianById(id);
        return tech ? tech.getName() : 'Not assigned';
    }
}

// Singleton instance - Like a Spring @Bean
const technicianService = new TechnicianService();
export default technicianService;
