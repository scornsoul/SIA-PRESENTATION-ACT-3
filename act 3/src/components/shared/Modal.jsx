// A reusable popup box. Anything passed as "children" gets shown
// centered on screen over a dimmed background.
// We use this for both the Add/Edit client form and the View details
// box, so "Create" opens an actual modal instead of an inline form.
function Modal({ onClose, children }) {
  return (
    // clicking the dark background closes the modal...
    <div className="modal-overlay" onClick={onClose}>
      {/* ...but clicking inside the box itself shouldn't close it,
          so we stop the click from "bubbling up" to the overlay above */}
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

export default Modal;
