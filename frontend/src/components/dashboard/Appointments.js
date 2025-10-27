import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Phone, Plus, Search } from 'lucide-react';
import './Appointments.css';

const Appointments = () => {
  const [viewMode, setViewMode] = useState('upcoming');

  const upcomingAppointments = [
    {
      id: 1,
      date: 'Oct 23, 2025',
      time: '2:00 PM',
      doctor: 'Dr. Sarah Smith',
      specialty: 'General Practice',
      location: 'Main Medical Center',
      type: 'Annual Physical',
      status: 'confirmed'
    },
    {
      id: 2,
      date: 'Oct 25, 2025',
      time: '10:30 AM',
      doctor: 'Dr. Michael Johnson',
      specialty: 'Cardiology',
      location: 'Heart Center',
      type: 'Follow-up',
      status: 'confirmed'
    },
    {
      id: 3,
      date: 'Nov 5, 2025',
      time: '3:15 PM',
      doctor: 'Dr. Emily Davis',
      specialty: 'Dermatology',
      location: 'Skin Care Clinic',
      type: 'Consultation',
      status: 'pending'
    }
  ];

  const pastAppointments = [
    {
      id: 4,
      date: 'Oct 15, 2025',
      time: '9:00 AM',
      doctor: 'Dr. Sarah Smith',
      specialty: 'General Practice',
      location: 'Main Medical Center',
      type: 'Annual Physical',
      status: 'completed'
    },
    {
      id: 5,
      date: 'Sep 20, 2025',
      time: '11:00 AM',
      doctor: 'Dr. Robert Wilson',
      specialty: 'Ophthalmology',
      location: 'Eye Care Center',
      type: 'Eye Exam',
      status: 'completed'
    }
  ];

  return (
    <div className="appointments">
      <div className="appointments-header">
        <div className="header-content">
          <Calendar size={32} className="header-icon" />
          <div>
            <h1>Appointments</h1>
            <p>Manage your medical appointments and schedule new visits</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline">
            <Search size={16} />
            Find Doctor
          </button>
          <button className="btn btn-primary">
            <Plus size={16} />
            Schedule Appointment
          </button>
        </div>
      </div>

      <div className="appointments-tabs">
        <button 
          className={`tab-btn ${viewMode === 'upcoming' ? 'active' : ''}`}
          onClick={() => setViewMode('upcoming')}
        >
          Upcoming ({upcomingAppointments.length})
        </button>
        <button 
          className={`tab-btn ${viewMode === 'past' ? 'active' : ''}`}
          onClick={() => setViewMode('past')}
        >
          Past Appointments
        </button>
      </div>

      <div className="appointments-content">
        {viewMode === 'upcoming' && (
          <div className="appointments-list">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="appointment-card">
                <div className="appointment-date">
                  <div className="date">{appointment.date}</div>
                  <div className="time">{appointment.time}</div>
                </div>
                <div className="appointment-details">
                  <h3>{appointment.type}</h3>
                  <div className="doctor-info">
                    <User size={16} />
                    <span>{appointment.doctor} - {appointment.specialty}</span>
                  </div>
                  <div className="location-info">
                    <MapPin size={16} />
                    <span>{appointment.location}</span>
                  </div>
                </div>
                <div className="appointment-status">
                  <span className={`status ${appointment.status}`}>
                    {appointment.status}
                  </span>
                </div>
                <div className="appointment-actions">
                  <button className="btn btn-sm btn-outline">Reschedule</button>
                  <button className="btn btn-sm btn-primary">
                    <Phone size={14} />
                    Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {viewMode === 'past' && (
          <div className="appointments-list">
            {pastAppointments.map((appointment) => (
              <div key={appointment.id} className="appointment-card past">
                <div className="appointment-date">
                  <div className="date">{appointment.date}</div>
                  <div className="time">{appointment.time}</div>
                </div>
                <div className="appointment-details">
                  <h3>{appointment.type}</h3>
                  <div className="doctor-info">
                    <User size={16} />
                    <span>{appointment.doctor} - {appointment.specialty}</span>
                  </div>
                  <div className="location-info">
                    <MapPin size={16} />
                    <span>{appointment.location}</span>
                  </div>
                </div>
                <div className="appointment-status">
                  <span className={`status ${appointment.status}`}>
                    {appointment.status}
                  </span>
                </div>
                <div className="appointment-actions">
                  <button className="btn btn-sm btn-outline">View Summary</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;