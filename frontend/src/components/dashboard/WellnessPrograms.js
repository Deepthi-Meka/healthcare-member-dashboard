import React, { useState } from 'react';
import { 
  Heart, 
  Target, 
  TrendingUp, 
  Award, 
  Calendar,
  Play,
  CheckCircle,
  Clock,
  Users,
  MapPin
} from 'lucide-react';
import './WellnessPrograms.css';

const WellnessPrograms = () => {
  const [activeTab, setActiveTab] = useState('goals');

  const wellnessGoals = [
    {
      id: 1,
      title: 'Daily Steps',
      target: 10000,
      current: 7845,
      unit: 'steps',
      icon: Target,
      color: '#007bff',
      daysLeft: 15
    },
    {
      id: 2,
      title: 'Weekly Exercise',
      target: 150,
      current: 120,
      unit: 'minutes',
      icon: Heart,
      color: '#28a745',
      daysLeft: 3
    },
    {
      id: 3,
      title: 'Weight Goal',
      target: 165,
      current: 172,
      unit: 'lbs',
      icon: TrendingUp,
      color: '#ffc107',
      daysLeft: 60
    },
    {
      id: 4,
      title: 'Sleep Hours',
      target: 8,
      current: 7.2,
      unit: 'hours',
      icon: Clock,
      color: '#6f42c1',
      daysLeft: 7
    }
  ];

  const programs = [
    {
      id: 1,
      title: 'Fitness Challenge 2025',
      description: 'Complete 30 workouts in 30 days and earn wellness points',
      duration: '30 days',
      participants: 1245,
      reward: '$50 HSA Credit',
      progress: 65,
      status: 'active',
      image: '🏃‍♂️'
    },
    {
      id: 2,
      title: 'Mindfulness Meditation',
      description: 'Daily 10-minute meditation sessions for mental wellness',
      duration: '21 days',
      participants: 890,
      reward: '$25 Gift Card',
      progress: 85,
      status: 'active',
      image: '🧘‍♀️'
    },
    {
      id: 3,
      title: 'Nutrition Workshop',
      description: 'Learn healthy eating habits with our certified nutritionist',
      duration: '4 weeks',
      participants: 567,
      reward: 'Certificate',
      progress: 0,
      status: 'upcoming',
      image: '🥗'
    },
    {
      id: 4,
      title: 'Stress Management',
      description: 'Techniques and tools to manage workplace stress effectively',
      duration: '6 weeks',
      participants: 432,
      reward: '$75 HSA Credit',
      progress: 100,
      status: 'completed',
      image: '😌'
    }
  ];

  const achievements = [
    {
      title: 'Step Master',
      description: 'Achieved 10,000 steps for 7 consecutive days',
      date: 'Oct 15, 2025',
      points: 100,
      icon: '🏆'
    },
    {
      title: 'Early Bird',
      description: 'Completed morning workouts for 2 weeks',
      date: 'Oct 8, 2025',
      points: 75,
      icon: '🌅'
    },
    {
      title: 'Mindful Warrior',
      description: 'Finished 21-day meditation challenge',
      date: 'Sep 30, 2025',
      points: 150,
      icon: '🧘‍♂️'
    },
    {
      title: 'Hydration Hero',
      description: 'Tracked water intake for 30 days',
      date: 'Sep 15, 2025',
      points: 50,
      icon: '💧'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Virtual Yoga Class',
      date: 'Oct 25, 2025',
      time: '6:00 PM - 7:00 PM',
      location: 'Online',
      spots: 15,
      registered: true
    },
    {
      title: 'Healthy Cooking Demo',
      date: 'Oct 30, 2025',
      time: '12:00 PM - 1:00 PM',
      location: 'Main Office Kitchen',
      spots: 8,
      registered: false
    },
    {
      title: 'Walking Group',
      date: 'Nov 2, 2025',
      time: '7:00 AM - 8:00 AM',
      location: 'Central Park',
      spots: 20,
      registered: false
    }
  ];

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  const renderGoals = () => (
    <div className="goals-section">
      <div className="goals-header">
        <h2>My Wellness Goals</h2>
        <button className="btn btn-primary">Set New Goal</button>
      </div>
      <div className="goals-grid">
        {wellnessGoals.map((goal) => {
          const Icon = goal.icon;
          const percentage = getProgressPercentage(goal.current, goal.target);
          return (
            <div key={goal.id} className="goal-card">
              <div className="goal-header">
                <div className="goal-icon" style={{ backgroundColor: `${goal.color}20` }}>
                  <Icon size={20} style={{ color: goal.color }} />
                </div>
                <div className="goal-info">
                  <h3>{goal.title}</h3>
                  <p>{goal.daysLeft} days left</p>
                </div>
              </div>
              <div className="goal-progress">
                <div className="progress-numbers">
                  <span className="current">{goal.current.toLocaleString()}</span>
                  <span className="target">/ {goal.target.toLocaleString()} {goal.unit}</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: goal.color 
                    }}
                  ></div>
                </div>
                <div className="progress-percentage">
                  {Math.round(percentage)}% complete
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderPrograms = () => (
    <div className="programs-section">
      <div className="programs-header">
        <h2>Wellness Programs</h2>
        <button className="btn btn-outline">Browse All Programs</button>
      </div>
      <div className="programs-grid">
        {programs.map((program) => (
          <div key={program.id} className={`program-card ${program.status}`}>
            <div className="program-image">
              <span className="program-emoji">{program.image}</span>
              <div className={`status-badge ${program.status}`}>
                {program.status}
              </div>
            </div>
            <div className="program-content">
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              <div className="program-details">
                <div className="detail-item">
                  <Clock size={16} />
                  <span>{program.duration}</span>
                </div>
                <div className="detail-item">
                  <Users size={16} />
                  <span>{program.participants} participants</span>
                </div>
                <div className="detail-item">
                  <Award size={16} />
                  <span>{program.reward}</span>
                </div>
              </div>
              {program.status === 'active' && program.progress > 0 && (
                <div className="program-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${program.progress}%` }}
                    ></div>
                  </div>
                  <span>{program.progress}% complete</span>
                </div>
              )}
            </div>
            <div className="program-actions">
              {program.status === 'active' && (
                <button className="btn btn-primary">
                  <Play size={16} />
                  Continue
                </button>
              )}
              {program.status === 'upcoming' && (
                <button className="btn btn-primary">Join Program</button>
              )}
              {program.status === 'completed' && (
                <button className="btn btn-success">
                  <CheckCircle size={16} />
                  Completed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAchievements = () => (
    <div className="achievements-section">
      <h2>Recent Achievements</h2>
      <div className="achievements-grid">
        {achievements.map((achievement, index) => (
          <div key={index} className="achievement-card">
            <div className="achievement-icon">
              <span>{achievement.icon}</span>
            </div>
            <div className="achievement-content">
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
              <div className="achievement-meta">
                <span className="date">{achievement.date}</span>
                <span className="points">+{achievement.points} points</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEvents = () => (
    <div className="events-section">
      <h2>Upcoming Events</h2>
      <div className="events-list">
        {upcomingEvents.map((event, index) => (
          <div key={index} className="event-card">
            <div className="event-info">
              <h3>{event.title}</h3>
              <div className="event-details">
                <div className="detail-item">
                  <Calendar size={16} />
                  <span>{event.date}</span>
                </div>
                <div className="detail-item">
                  <Clock size={16} />
                  <span>{event.time}</span>
                </div>
                <div className="detail-item">
                  <MapPin size={16} />
                  <span>{event.location}</span>
                </div>
              </div>
              <p>{event.spots} spots available</p>
            </div>
            <div className="event-actions">
              {event.registered ? (
                <button className="btn btn-success">
                  <CheckCircle size={16} />
                  Registered
                </button>
              ) : (
                <button className="btn btn-primary">Register</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="wellness-programs">
      <div className="wellness-header">
        <div className="header-content">
          <Heart size={32} className="header-icon" />
          <div>
            <h1>Wellness Programs</h1>
            <p>Track your health goals and participate in wellness activities</p>
          </div>
        </div>
        <div className="wellness-stats">
          <div className="stat-item">
            <span className="stat-value">1,250</span>
            <span className="stat-label">Total Points</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">4</span>
            <span className="stat-label">Active Goals</span>
          </div>
        </div>
      </div>

      <div className="wellness-tabs">
        <button 
          className={`tab-btn ${activeTab === 'goals' ? 'active' : ''}`}
          onClick={() => setActiveTab('goals')}
        >
          My Goals
        </button>
        <button 
          className={`tab-btn ${activeTab === 'programs' ? 'active' : ''}`}
          onClick={() => setActiveTab('programs')}
        >
          Programs
        </button>
        <button 
          className={`tab-btn ${activeTab === 'achievements' ? 'active' : ''}`}
          onClick={() => setActiveTab('achievements')}
        >
          Achievements
        </button>
        <button 
          className={`tab-btn ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          Events
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'goals' && renderGoals()}
        {activeTab === 'programs' && renderPrograms()}
        {activeTab === 'achievements' && renderAchievements()}
        {activeTab === 'events' && renderEvents()}
      </div>
    </div>
  );
};

export default WellnessPrograms;