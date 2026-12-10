
import { useState } from 'react';
import {
  FaBell,
  FaUserCircle
} from 'react-icons/fa';

function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="topbar">
      <div>
        <h2>Equipment Tracker</h2>
        <p>Manage and monitor your equipment</p>
      </div>

      <div className="topbar-right">
        <div className="dropdown-container">
          <button
            type="button"
            className="icon-button"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={() => {
              setShowNotifications(previous => !previous);
              setShowProfile(false);
            }}
          >
            <FaBell />
          </button>

          {showNotifications && (
            <div className="header-dropdown">
              <h4>Notifications</h4>
              <p>No new notifications.</p>
            </div>
          )}
        </div>

        <div className="dropdown-container">
          <button
            type="button"
            className="icon-button"
            aria-label="User Profile"
            aria-expanded={showProfile}
            onClick={() => {
              setShowProfile(previous => !previous);
              setShowNotifications(false);
            }}
          >
            <FaUserCircle />
          </button>

          {showProfile && (
            <div className="header-dropdown">
              <h4>My Profile</h4>
              <p>Equipment Manager</p>

              <button
                type="button"
                className="dropdown-close"
                onClick={() => setShowProfile(false)}
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
