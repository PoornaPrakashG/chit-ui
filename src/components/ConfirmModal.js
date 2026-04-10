export default function ConfirmModal({ show, onConfirm, onCancel }) {
  if (!show) return null;

  return (
    <div className="confirm-overlay">
      <div className="confirm-modal animate-modal">
        <div className="confirm-icon">🔐</div>

        <h3>Confirm Logout</h3>
        <p>
          You are about to logout from <strong>VP Chits</strong>.
          <br />
          Do you want to continue?
        </p>

        <div className="confirm-actions">
          <button className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn-primary" onClick={onConfirm}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}