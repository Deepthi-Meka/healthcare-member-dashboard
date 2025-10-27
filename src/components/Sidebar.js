import React from 'react';
import { 
  LayoutDashboard, 
  Shield, 
  Heart, 
  Calendar,
  FileText,
  MessageSquare,
  Settings,
  HelpCircle,
  X
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeTab, onTabChange, isOpen, onClose }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'insurance', label: 'Health Insurance', icon: Shield },
    { id: 'wellness', label: 'Wellness Programs', icon: Heart },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'claims', label: 'Claims & History', icon: FileText },
    { id: 'feedback', label: 'Feedback & Suggestions', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <h2>Health Benefits</h2>
          <button className="sidebar-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <ul className="nav-list">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => {
                      onTabChange(item.id);
                      onClose();
                    }}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;