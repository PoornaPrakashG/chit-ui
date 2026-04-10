import { useState } from "react";
import { logout } from "../services/authService";
import ConfirmModal from "./ConfirmModal";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);

  return (
    <>
      <header className="dash-header">
        <div className="dash-brand">VP CHITS</div>

        <div className="dash-actions">
          <div className="icon-btn">🔔</div>

          <div className="avatar" onClick={() => setOpen(!open)}>
            👤
          </div>

          {open && (
            <div className="dropdown">
              <div className="dropdown-item">Profile</div>
              <div className="dropdown-item">Change Password</div>
              <div
                className="dropdown-item logout-item"
                onClick={() => {
                  setOpen(false);
                  setConfirm(true);
                }}
              >
                Logout
              </div>
            </div>
          )}
        </div>
      </header>

      <ConfirmModal
        show={confirm}
        onCancel={() => setConfirm(false)}
        onConfirm={logout}
      />
    </>
  );
}