
function EquipmentForm({
  editingId,
  formData,
  fieldErrors,
  error,
  onInputChange,
  onSubmit,
  onClose
}) {
  return (
    <div className="equipment-modal-backdrop">
      <div
        className="equipment-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-equipment-title"
      >
        <div className="equipment-modal-heading">
          <div>
            <h3 id="add-equipment-title">
              {editingId ? 'Edit Equipment' : 'Add Equipment'}
            </h3>
            <p>Enter the equipment details below.</p>
          </div>

          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label htmlFor="equipmentName" className="form-label">
              Equipment Name *
            </label>
            <input
              id="equipmentName"
              name="name"
              type="text"
              className={`form-control ${fieldErrors.name ? 'is-invalid' : ''}`}
              value={formData.name}
              onChange={onInputChange}
              maxLength={100}
              required
              placeholder="Enter equipment name"
            />
            {fieldErrors.name && (
              <div className="invalid-feedback">{fieldErrors.name}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="serialNumber" className="form-label">
              Serial Number *
            </label>
            <input
              id="serialNumber"
              name="serial"
              type="text"
              className={`form-control ${fieldErrors.serial ? 'is-invalid' : ''}`}
              value={formData.serial}
              onChange={onInputChange}
              required
              placeholder="Enter unique serial number"
            />
            {fieldErrors.serial && (
              <div className="invalid-feedback">{fieldErrors.serial}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="category" className="form-label">
              Category *
            </label>
            <select
              id="category"
              name="category"
              className={`form-select ${fieldErrors.category ? 'is-invalid' : ''}`}
              value={formData.category}
              onChange={onInputChange}
            >
              <option value="Electrical">Electrical</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Other">Other</option>
            </select>
            {fieldErrors.category && (
              <div className="invalid-feedback">{fieldErrors.category}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="status" className="form-label">
              Status *
            </label>
            <select
              id="status"
              name="status"
              className={`form-select ${fieldErrors.status ? 'is-invalid' : ''}`}
              value={formData.status}
              onChange={onInputChange}
            >
              <option value="Active">Active</option>
              <option value="Under Maintenance">Under Maintenance</option>
              <option value="Inactive">Inactive</option>
            </select>
            {fieldErrors.status && (
              <div className="invalid-feedback">{fieldErrors.status}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="location" className="form-label">
              Location *
            </label>
            <input
              id="location"
              name="location"
              type="text"
              className={`form-control ${fieldErrors.location ? 'is-invalid' : ''}`}
              value={formData.location}
              onChange={onInputChange}
              required
              placeholder="Enter equipment location"
            />
            {fieldErrors.location && (
              <div className="invalid-feedback">{fieldErrors.location}</div>
            )}
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <div className="equipment-modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Equipment' : 'Save Equipment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EquipmentForm;
