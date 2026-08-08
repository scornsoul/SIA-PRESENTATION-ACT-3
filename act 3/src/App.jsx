import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import DashboardPage from './pages/DashboardPage';
import ClientDirectoryPage from './pages/ClientDirectoryPage';
import TechnicianRosterPage from './pages/TechnicianRosterPage';
import SchedulePage from './pages/SchedulePage';
import { initialClients, initialTechnicians, initialAppointments } from './data/mockData';
import './App.css';

// text shown in the Topbar for each page
const PAGE_TITLES = {
  dashboard: 'Dashboard',
  clients: 'Client Directory',
  technicians: 'Technician Roster',
  schedule: 'Schedule',
};

// App.jsx is the "brain" of the whole app. It's the only place that
// holds the real data (clients, technicians, appointments) and the
// only place that changes it. Every page below just receives data
// and callback functions as props — none of them touch this data directly.
// That's a common React pattern: keep state as high up as the
// components that need to share it, and pass it down from there.
function App() {
  // Client Directory is the landing page so a searchable table
  // shows up immediately when the app opens — no clicking required.
  const [activePage, setActivePage] = useState('clients');
  const [clients, setClients] = useState(initialClients);
  const [technicians, setTechnicians] = useState(initialTechnicians);
  const [appointments, setAppointments] = useState(initialAppointments);

  // --- client actions ---

  const addClient = (data) => {
    // Date.now() is an easy way to get a number that's always unique,
    // good enough for a mock app with no real backend
    setClients((prev) => [...prev, { ...data, id: Date.now(), archived: false }]);
  };

  const updateClient = (id, data) => {
    setClients((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  };

  const deleteClient = (id) => {
    if (!window.confirm('Delete this client? This cannot be undone.')) return;
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  // --- technician actions ---

  const addTechnician = (data) => {
    setTechnicians((prev) => [...prev, { ...data, id: Date.now() }]);
  };

  const deleteTechnician = (id) => {
    if (!window.confirm('Remove this technician from the roster?')) return;
    setTechnicians((prev) => prev.filter((t) => t.id !== id));
  };

  // --- schedule actions ---

  const addAppointment = (data) => {
    setAppointments((prev) => [...prev, { ...data, id: Date.now() }]);
  };

  // picks which page component to show based on the sidebar selection,
  // and hands each one exactly the data + handlers it needs
  const renderPage = () => {
    switch (activePage) {
      case 'clients':
        return (
          <ClientDirectoryPage
            clients={clients}
            onAdd={addClient}
            onUpdate={updateClient}
            onDelete={deleteClient}
          />
        );
      case 'technicians':
        return (
          <TechnicianRosterPage technicians={technicians} onAdd={addTechnician} onDelete={deleteTechnician} />
        );
      case 'schedule':
        return (
          <SchedulePage
            clients={clients}
            technicians={technicians}
            appointments={appointments}
            onAdd={addAppointment}
          />
        );
      default:
        return <DashboardPage clients={clients} technicians={technicians} appointments={appointments} />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <div className="app-main">
        <Topbar title={PAGE_TITLES[activePage]} />
        <main className="app-content">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
