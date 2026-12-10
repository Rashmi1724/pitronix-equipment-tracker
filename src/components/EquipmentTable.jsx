
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaMapMarkerAlt
} from 'react-icons/fa';

function EquipmentTable({
  equipment,
  filteredEquipment,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  success,
  storageError,
  onAdd,
  onEdit,
  onDelete
}) {
  return (
    <div className="equipment-section" id="equipment">
      <div className="table-heading">
        <div>
          <h3>Equipment List</h3>
          <p>View and manage all equipment records.</p>
        </div>

        <button className="add-button" onClick={onAdd}>
          <FaPlus /> Add Equipment
        </button>
      </div>

      {success && (
        <div className="alert alert-success" role="status">
          {success}
        </div>
      )}

      {storageError && (
        <div className="alert alert-warning" role="alert">
          {storageError}
        </div>
      )}

      <div className="search-controls">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by name or serial number..."
            aria-label="Search by equipment name or serial number"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          className="status-filter"
          aria-label="Filter equipment by status"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Under Maintenance">Under Maintenance</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="table-responsive">
        <table className="table equipment-table">
          <thead>
            <tr>
              <th scope="col">Equipment ID</th>
              <th scope="col">Equipment Name</th>
              <th scope="col">Serial Number</th>
              <th scope="col">Category</th>
              <th scope="col">Status</th>
              <th scope="col">Location</th>
              <th scope="col">Created Date</th>
              <th scope="col">Actions</th>
              
            </tr>
          </thead>

          <tbody>
            {filteredEquipment.length > 0 ? (
              filteredEquipment.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td className="equipment-name">{item.name}</td>
                  <td>{item.serial}</td>
                  <td>{item.category}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        item.status === 'Active'
                          ? 'status-active'
                          : item.status === 'Inactive'
                          ? 'status-inactive'
                          : 'status-maintenance'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <FaMapMarkerAlt className="location-icon" />
                    {' '}{item.location}
                  </td>

                  <td>
  {item.date || '—'}
</td>

                  <td>
                    <button
                      type="button"
                      className="action-button edit"
                      aria-label={`Edit ${item.name}`}
                      onClick={() => onEdit(item)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      type="button"
                      className="action-button delete"
                      aria-label={`Delete ${item.name}`}
                      onClick={() => onDelete(item.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  {equipment.length === 0
                    ? 'No equipment records available.'
                    : 'No matching equipment found.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EquipmentTable;
