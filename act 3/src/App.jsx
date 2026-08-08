import { useState } from 'react';
import Dashboard from './frontend/pages/Dashboard';
import ClientDirectory from './frontend/pages/ClientDirectory';
import Schedule from './frontend/pages/Schedule';
import TechnicianRoster from './frontend/pages/TechnicianRoster';
import './App.css';

// Each page here is self-contained: it pulls its own data from the
// controller/service singletons in src/frontend, so App.jsx just
// switches which one is on screen — no shared state to pass down.
const PAGES = {
  dashboard: { label: 'Dashboard', Component: Dashboard },
  clients: { label: 'Client Directory', Component: ClientDirectory },
  schedule: { label: 'Schedule', Component: Schedule },
  technicians: { label: 'Technician Roster', Component: TechnicianRoster },
};

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const { Component: ActivePage } = PAGES[activePage];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand"></div>
        <nav>
          {Object.entries(PAGES).map(([key, page]) => (
            <button
              key={key}
              className={`sidebar-link ${activePage === key ? 'active' : ''}`}
              onClick={() => setActivePage(key)}
            >
              {page.label}
            </button>
          ))}
        </nav>
      </aside>
      <div className="app-main">
        <main className="app-content">
          <ActivePage />
        </main>
      </div>
    </div>
  );
}

export default App;
