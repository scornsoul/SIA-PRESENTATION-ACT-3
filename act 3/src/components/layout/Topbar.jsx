// The bar at the top of the page. It just shows the current
// page's title (passed in as "title") and today's date.
function Topbar({ title }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="topbar">
      <h1>{title}</h1>
      <span className="topbar-date">{today}</span>
    </header>
  );
}

export default Topbar;
