// The list of buttons shown in the sidebar.
// "id" is what we use internally to know which page is selected,
// "label" is the text the user actually sees on the button.
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'clients', label: 'Client Directory' },
  { id: 'technicians', label: 'Technician Roster' },
  { id: 'schedule', label: 'Schedule' },
];

// Sidebar doesn't keep track of which page is active itself.
// It's told which page is active (activePage) and it just reports
// back to App.jsx when a button is clicked (onNavigate).
// This way App.jsx stays the one place that knows "what page are we on".
function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">PestTrack</div>
      <nav>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            // add the "active" class only to the button matching the current page
            className={`sidebar-link${activePage === item.id ? ' active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
