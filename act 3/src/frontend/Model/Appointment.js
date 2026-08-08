/**
 * Appointment Model - Like Java POJO
 */
class Appointment {
    constructor(id, clientId, technicianId, date, time, status = 'Scheduled') {
        this.id = id;
        this.clientId = clientId;
        this.technicianId = technicianId;
        this.date = date;
        this.time = time;
        this.status = status;
    }

    // Getters
    getId() { return this.id; }
    getClientId() { return this.clientId; }
    getTechnicianId() { return this.technicianId; }
    getDate() { return this.date; }
    getTime() { return this.time; }
    getStatus() { return this.status; }

    // Setters
    setClientId(clientId) { this.clientId = clientId; }
    setTechnicianId(techId) { this.technicianId = techId; }
    setDate(date) { this.date = date; }
    setTime(time) { this.time = time; }
    setStatus(status) { this.status = status; }

    // Business methods
    isScheduled() {
        return this.status === 'Scheduled';
    }

    isCompleted() {
        return this.status === 'Completed';
    }

    isCancelled() {
        return this.status === 'Cancelled';
    }

    complete() {
        this.status = 'Completed';
    }

    cancel() {
        this.status = 'Cancelled';
    }

    toString() {
        return `Appointment[id=${this.id}, client=${this.clientId}, tech=${this.technicianId}]`;
    }

    static createFromObject(obj) {
        return new Appointment(
            obj.id,
            obj.clientId,
            obj.technicianId,
            obj.date,
            obj.time,
            obj.status
        );
    }

    toObject() {
        return {
            id: this.id,
            clientId: this.clientId,
            technicianId: this.technicianId,
            date: this.date,
            time: this.time,
            status: this.status
        };
    }
}

export default Appointment;