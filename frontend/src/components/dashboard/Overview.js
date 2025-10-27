import React from 'react';
import { 
  Shield, 
  Heart, 
  Calendar, 
  DollarSign, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import './Overview.css';

const Overview = () => {
  const stats = [
    {
      title: 'Insurance Coverage',
      value: '95%',
      subtitle: 'Active Coverage',
      icon: Shield,
      color: '#28a745',
      trend: '+5%'
    },
    {
      title: 'Wellness Score',
      value: '87',
      subtitle: 'Health Rating',
      icon: Heart,
      color: '#dc3545',
      trend: '+12%'
    },
    {
      title: 'Next Appointment',
      value: '3',
      subtitle: 'Days Away',
      icon: Calendar,
      color: '#007bff',
      trend: null
    },
    {
      title: 'Available Benefits',
      value: '$2,450',
      subtitle: 'Remaining',
      icon: DollarSign,
      color: '#28a745',
      trend: '-$150'
    }
  ];

  const recentActivities = [
    {
      type: 'appointment',
      title: 'Annual Physical Checkup',
      subtitle: 'Completed on Oct 15, 2025',
      status: 'completed',
      icon: CheckCircle
    },
    {
      type: 'claim',
      title: 'Prescription Claim',
      subtitle: 'Processed - $45.00',
      status: 'processed',
      icon: CheckCircle
    },
    {
      type: 'wellness',
      title: 'Wellness Goal Achieved',
      subtitle: '10,000 steps milestone',
      status: 'achievement',
      icon: TrendingUp
    },
    {
      type: 'reminder',
      title: 'Preventive Care Reminder',
      subtitle: 'Schedule your dental cleaning',
      status: 'pending',
      icon: AlertTriangle
    }
  ];

  const upcomingEvents = [
    {
      date: 'Oct 23',
      title: 'Dental Cleaning',
      time: '2:00 PM',
      doctor: 'Dr. Smith'
    },
    {
      date: 'Oct 28',
      title: 'Wellness Workshop',
      time: '6:00 PM',
      doctor: 'Health Center'
    },
    {
      date: 'Nov 5',
      title: 'Follow-up Consultation',
      time: '10:30 AM',
      doctor: 'Dr. Johnson'
    }
  ];

  return (
    <div className="overview">
      <div className="overview-header">
        <h1>Welcome to Omini Portal</h1>
        <p>Here's your health benefits overview for October 2025</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}20` }}>
                <Icon size={24} style={{ color: stat.color }} />
              </div>
              <div className="stat-content">
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-title">{stat.title}</p>
                <p className="stat-subtitle">{stat.subtitle}</p>
                {stat.trend && (
                  <span className={`stat-trend ${stat.trend.startsWith('+') ? 'positive' : 'negative'}`}>
                    {stat.trend}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="overview-content">
        {/* Recent Activities */}
        <div className="activity-section">
          <h2>Recent Activities</h2>
          <div className="activity-list">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="activity-item">
                  <div className={`activity-icon ${activity.status}`}>
                    <Icon size={20} />
                  </div>
                  <div className="activity-content">
                    <h4>{activity.title}</h4>
                    <p>{activity.subtitle}</p>
                  </div>
                  <div className="activity-time">
                    <Clock size={16} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="events-section">
          <h2>Upcoming Events</h2>
          <div className="events-list">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="event-item">
                <div className="event-date">
                  <span className="date">{event.date}</span>
                </div>
                <div className="event-content">
                  <h4>{event.title}</h4>
                  <p>{event.time} • {event.doctor}</p>
                </div>
                <button className="btn btn-sm btn-outline">View</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn">
            <Calendar size={20} />
            Schedule Appointment
          </button>
          <button className="action-btn">
            <Shield size={20} />
            View Insurance Details
          </button>
          <button className="action-btn">
            <Heart size={20} />
            Track Wellness Goals
          </button>
          <button className="action-btn">
            <DollarSign size={20} />
            Submit Claim
          </button>
        </div>
      </div>
    </div>
  );
};

export default Overview;