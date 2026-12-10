
import {
  FaTools,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle
} from 'react-icons/fa';

function DashboardCards({ total, active, maintenance, inactive }) {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon blue">
          <FaTools />
        </div>
        <p>Total Equipment</p>
        <h2>{total}</h2>
      </div>

      <div className="stat-card">
        <div className="stat-icon green">
          <FaCheckCircle />
        </div>
        <p>Active Equipment</p>
        <h2>{active}</h2>
      </div>

      <div className="stat-card">
        <div className="stat-icon orange">
          <FaExclamationTriangle />
        </div>
        <p>Under Maintenance</p>
        <h2>{maintenance}</h2>
      </div>

      <div className="stat-card">
        <div className="stat-icon red">
          <FaTimesCircle />
        </div>
        <p>Inactive Equipment</p>
        <h2>{inactive}</h2>
      </div>
    </div>
  );
}

export default DashboardCards;
