// This file just holds our starting data.
// There's no real database in this version, so we fill these
// arrays with a few example rows so the app isn't empty when it loads.
// Every client, technician, and appointment is just a plain object
// inside an array — nothing fancy.

export const initialClients = [
  {
    id: 1,
    name: 'Dela Cruz Residence',
    baseFee: 1500,
    registrationDate: '2025-01-12',
    commercialStatus: 'Residential',
    contractFile: 'delacruz_contract.pdf',
  },
  {
    id: 2,
    name: 'Greenfield Mall',
    baseFee: 8000,
    registrationDate: '2024-11-03',
    commercialStatus: 'Commercial',
    contractFile: 'greenfield_contract.pdf',
  },
  {
    id: 3,
    name: 'Santos Bakery',
    baseFee: 2200,
    registrationDate: '2025-03-20',
    commercialStatus: 'Commercial',
    contractFile: 'santos_contract.pdf',
  },
];

export const initialTechnicians = [
  { id: 1, name: 'Sam Reyes', phone: '0917-123-4567', email: 'sam@pestco.com' },
  { id: 2, name: 'Von Ilagan', phone: '0918-234-5678', email: 'von@pestco.com' },
  { id: 3, name: 'Caballero Cruz', phone: '0919-345-6789', email: 'caballero@pestco.com' },
];

// Each appointment links a client and a technician together by their id.
// That's how "Assign Technician" works: we just store the technician's id
// next to the client's id, then look up their names when we display them.
export const initialAppointments = [
  { id: 1, clientId: 1, technicianId: 1, date: '2026-08-08', time: '09:00', status: 'Scheduled' },
  { id: 2, clientId: 2, technicianId: 2, date: '2026-08-08', time: '13:00', status: 'Scheduled' },
  { id: 3, clientId: 3, technicianId: 3, date: '2026-08-10', time: '10:30', status: 'Scheduled' },
];
