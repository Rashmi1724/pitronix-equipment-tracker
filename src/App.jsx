

import Header from './components/Header';
import DashboardCards from './components/DashboardCards';
import EquipmentTable from './components/EquipmentTable';
import Sidebar from './components/Sidebar';
import EquipmentForm from './components/EquipmentForm';
import { useState, useEffect } from 'react';
import {
  FaTachometerAlt,
  FaTools,
  FaPlus,
  FaSearch,
  FaBell,
  FaUserCircle,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaEdit,
  FaTrash,
  FaMapMarkerAlt
} from 'react-icons/fa';

import './App.css';

const initialEquipment = [
  {
    id: 'EQ001',
    name: 'Diesel Generator',
    serial: 'SN1001',
    category: 'Electrical',
    status: 'Active',
    location: 'Bangalore',
    date: '09 Dec 2026'
  },
  {
    id: 'EQ002',
    name: 'Hydraulic Pump',
    serial: 'SN1002',
    category: 'Mechanical',
    status: 'Under Maintenance',
    location: 'Mysore',
    date: '08 Dec 2026'
  },
  {
    id: 'EQ003',
    name: 'Air Compressor',
    serial: 'SN1003',
    category: 'Mechanical',
    status: 'Active',
    location: 'Chennai',
    date: '07 Dec 2026'
  },
  {
    id: 'EQ004',
    name: 'Control Panel',
    serial: 'SN1004',
    category: 'Electrical',
    status: 'Inactive',
    location: 'Bangalore',
    date: '06 Dec 2026'
  }
];

const emptyForm = {
  name: '',
  serial: '',
  category: 'Electrical',
  status: 'Active',
  location: ''
};

function App() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [equipment, setEquipment] = useState(() => {
  try {
    const savedEquipment = localStorage.getItem('pitronix_equipment');

    if (savedEquipment) {
      const parsedEquipment = JSON.parse(savedEquipment);

      if (Array.isArray(parsedEquipment)) {
        return parsedEquipment;
      }
    }

    return initialEquipment;
  } catch (error) {
    console.error('Error loading equipment:', error);
    return initialEquipment;
  }
});

const [storageError, setStorageError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
const [statusFilter, setStatusFilter] = useState('All');
  useEffect(() => {
  try {
    localStorage.setItem(
      'pitronix_equipment',
      JSON.stringify(equipment)
    );

    setStorageError('');
  } catch (error) {
    console.error('Error saving equipment:', error);

    setStorageError(
      'Unable to save equipment. Your browser storage may be unavailable or full.'
    );
  }
}, [equipment]);

  const total = equipment.length;
  const active = equipment.filter(e => e.status === 'Active').length;
  const maintenance = equipment.filter(
    e => e.status === 'Under Maintenance'
  ).length;
  const inactive = equipment.filter(e => e.status === 'Inactive').length;
  const filteredEquipment = equipment.filter(item => {
  const search = searchTerm.toLowerCase().trim();

  const matchesSearch =
    item.name.toLowerCase().includes(search) ||
    item.serial.toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === 'All' || item.status === statusFilter;

  return matchesSearch && matchesStatus;
});

 
const handleInputChange = (event) => {
  const { name, value } = event.target;

  setFormData(previous => ({
    ...previous,
    [name]: value
  }));

  setFieldErrors(previous => ({
    ...previous,
    [name]: ''
  }));

  setError('');
};


  const handleAddEquipment = (event) => {
    event.preventDefault();

    
const errors = {};

if (!formData.name.trim()) {
  errors.name = 'Equipment name is required.';
} else if (formData.name.trim().length > 100) {
  errors.name = 'Name cannot exceed 100 characters.';
}

if (!formData.serial.trim()) {
  errors.serial = 'Serial number is required.';
} else {
  const serialExists = equipment.some(
    item =>
      item.serial.toLowerCase() === formData.serial.trim().toLowerCase() &&
      item.id !== editingId
  );

  if (serialExists) {
    errors.serial = 'This serial number already exists.';
  }
}

if (!formData.location.trim()) {
  errors.location = 'Location is required.';
}

if (!['Electrical', 'Mechanical', 'Other'].includes(formData.category)) {
  errors.category = 'Please select a valid category.';
}

if (!['Active', 'Under Maintenance', 'Inactive'].includes(formData.status)) {
  errors.status = 'Please select a valid status.';
}

setFieldErrors(errors);

if (Object.keys(errors).length > 0) {
  setError('Please correct the highlighted fields.');
  return;
}

setError('');

    const nextIdNumber = equipment.reduce((maximum, item) => {
      const number = Number(item.id.replace('EQ', ''));
      return Math.max(maximum, number);
    }, 0) + 1;

    const newEquipment = {
      id: `EQ${String(nextIdNumber).padStart(3, '0')}`,
      name: formData.name.trim(),
      serial: formData.serial.trim(),
      category: formData.category,
      status: formData.status,
      location: formData.location.trim(),
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    };
    if (editingId) {
  setEquipment(previous =>
    previous.map(item =>
      item.id === editingId
        ? { ...newEquipment, id: item.id, date: item.date }
        : item
    )
  );

  setSuccess('Equipment updated successfully!');
} else {
  setEquipment(previous => [...previous, newEquipment]);
  setSuccess('Equipment added successfully!');
}

setFormData(emptyForm);
setShowForm(false);
setEditingId(null);
setError('');

setTimeout(() => setSuccess(''), 3000);
return;

    setEquipment(previous => [...previous, newEquipment]);
    setFormData(emptyForm);
    setShowForm(false);
    setError('');
    setSuccess('Equipment added successfully!');

    setTimeout(() => setSuccess(''), 3000);
  };

  
const handleEditEquipment = (item) => {
  setFormData({
    name: item.name,
    serial: item.serial,
    category: item.category,
    status: item.status,
    location: item.location
  });

  setEditingId(item.id);
  setError('');
  setSuccess('');
  setFieldErrors({});
  setShowForm(true);
};

const handleDeleteEquipment = (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this equipment?'
  );

  if (confirmDelete) {
    setEquipment(previous =>
      previous.filter(item => item.id !== id)
    );

    setSuccess('Equipment deleted successfully!');

    setTimeout(() => setSuccess(''), 3000);
  }
};

const closeForm = () => {
  setShowForm(false);
  setFormData(emptyForm);
  setEditingId(null);
  setError('');
  setFieldErrors({});
};

  return (
    <div className="app-layout">
       <Sidebar />

      

<main className="main-content">
        <Header />


        <section className="dashboard-section" id="dashboard">
          <div className="welcome-section">
            <div>
              <h3>Dashboard Overview</h3>
              <p>Here's what's happening with your equipment.</p>
            </div>
            <span className="today-date">
  {new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })}
</span>
          </div>

          <DashboardCards
  total={total}
  active={active}
  maintenance={maintenance}
  inactive={inactive}
/>

         <EquipmentTable
  equipment={equipment}
  filteredEquipment={filteredEquipment}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  statusFilter={statusFilter}
  setStatusFilter={setStatusFilter}
  success={success}
  storageError={storageError}
  onAdd={() => {
    setSuccess('');
    setEditingId(null);
    setFieldErrors({});
    setFormData(emptyForm);
    setShowForm(true);
  }}
  onEdit={handleEditEquipment}
  onDelete={handleDeleteEquipment}
/>
</section>
</main>


           {showForm && (
        <EquipmentForm
          editingId={editingId}
          formData={formData}
          fieldErrors={fieldErrors}
          error={error}
          onInputChange={handleInputChange}
          onSubmit={handleAddEquipment}
          onClose={closeForm}
        />
      )}
    </div>
  );
}

export default App;
