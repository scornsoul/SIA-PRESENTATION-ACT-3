/**
 * Client Model - Like a Java POJO/Entity class
 * Equivalent to: public class Client { ... }
 */
class Client {
    // Constructor - Like Java constructor
    constructor(id, name, baseFee, registrationDate, commercialStatus, contractFile) {
        this.id = id;
        this.name = name;
        this.baseFee = baseFee;
        this.registrationDate = registrationDate;
        this.commercialStatus = commercialStatus;
        this.contractFile = contractFile || 'No file';
        this.isArchived = false;
    }

    // Getter methods - Like Java getters
    getId() {
        return this.id;
    }

    getName() {
        return this.name;
    }

    getBaseFee() {
        return this.baseFee;
    }

    getRegistrationDate() {
        return this.registrationDate;
    }

    getCommercialStatus() {
        return this.commercialStatus;
    }

    getContractFile() {
        return this.contractFile;
    }

    // Setter methods - Like Java setters
    setName(name) {
        this.name = name;
    }

    setBaseFee(baseFee) {
        this.baseFee = baseFee;
    }

    setRegistrationDate(date) {
        this.registrationDate = date;
    }

    setCommercialStatus(status) {
        this.commercialStatus = status;
    }

    setContractFile(file) {
        this.contractFile = file;
    }

    // Business methods
    isCommercial() {
        return this.commercialStatus === 'Commercial';
    }

    isResidential() {
        return this.commercialStatus === 'Residential';
    }

    archive() {
        this.isArchived = true;
    }

    unarchive() {
        this.isArchived = false;
    }

    // toString() - Like Java's toString()
    toString() {
        return `Client[id=${this.id}, name=${this.name}, fee=${this.baseFee}]`;
    }

    // Static factory method - Like Java static method
    static createFromObject(obj) {
        return new Client(
            obj.id,
            obj.name,
            obj.baseFee,
            obj.registrationDate,
            obj.commercialStatus,
            obj.contractFile
        );
    }

    // Convert to plain object for storage
    toObject() {
        return {
            id: this.id,
            name: this.name,
            baseFee: this.baseFee,
            registrationDate: this.registrationDate,
            commercialStatus: this.commercialStatus,
            contractFile: this.contractFile,
            isArchived: this.isArchived
        };
    }
}

export default Client;