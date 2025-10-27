import React, { useState } from 'react';
import { Menu, Bell, User, LogOut } from 'lucide-react';
import './Header.css';

const Header = ({ onMenuClick, sidebarOpen, onLogout, username }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    setShowProfileMenu(false);
    onLogout();
  };

  return (
    <header className="header">
      <div className="header-left">
        <button 
          className="menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
        <h1 className="header-title">Omini Member portal</h1>
      </div>
      
      <div className="header-right">
        <div className="member-info">
          <span className="member-name">{username || 'User'}</span>
          <span className="member-id">ID: MBR-12345</span>
        </div>
        
        <button className="header-btn notification-btn">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
        
        <div className="profile-dropdown">
          <button 
            className="header-btn profile-btn"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <User size={20} />
          </button>
          
          {showProfileMenu && (
            <div className="profile-menu">
              <div className="profile-menu-header">
                <div className="profile-avatar">
                  <User size={24} />
                </div>
                <div className="profile-info">
                  <div className="profile-name">{username || 'User'}</div>
                  <div className="profile-email">member@omini.com</div>
                </div>
              </div>
              <div className="profile-menu-divider"></div>
              <button className="profile-menu-item" onClick={handleLogout}>
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;