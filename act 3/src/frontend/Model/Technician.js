/**
 * Technician Model - Like Java POJO
 */
class Technician {
    constructor(id, name, phone, email) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.email = email;
        this.isActive = true;
    }

    // Getters
    getId() { return this.id; }
    getName() { return this.name; }
    getPhone() { return this.phone; }
    getEmail() { return this.email; }
    isActive() { return this.isActive; }

    // Setters
    setName(name) { this.name = name; }
    setPhone(phone) { this.phone = phone; }
    setEmail(email) { this.email = email; }

    deactivate() {
        this.isActive = false;
    }

    activate() {
        this.isActive = true;
    }

    toString() {
        return `Technician[id=${this.id}, name=${this.name}]`;
    }

    static createFromObject(obj) {
        return new Technician(obj.id, obj.name, obj.phone, obj.email);
    }

    toObject() {
        return {
            id: this.id,
            name: this.name,
            phone: this.phone,
            email: this.email,
            isActive: this.isActive
        };
    }
}

export default Technician;