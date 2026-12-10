
import {
  FaTachometerAlt,
  FaTools
} from 'react-icons/fa';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <FaTools />
        </div>
        <span>PITRONIX</span>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <a href="#dashboard" className="menu-item active">
        <FaTachometerAlt />
        Dashboard
      </a>

      <a href="#equipment" className="menu-item">
        <FaTools />
        Equipment
      </a>

      <div className="sidebar-footer">
        <div className="profile-icon">P</div>
        <div>
          <strong>Administrator</strong>
          <small>Equipment Manager</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
