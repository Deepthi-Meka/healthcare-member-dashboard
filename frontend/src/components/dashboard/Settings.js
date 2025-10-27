import React from 'react';
import { Settings as SettingsIcon, User, Bell, Shield, Eye } from 'lucide-react';

const Settings = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ background: 'white', borderRadius: '12px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <SettingsIcon size={32} style={{ color: '#6c757d' }} />
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#2c3e50', margin: '0 0 4px 0' }}>Settings</h1>
            <p style={{ color: '#6c757d', margin: '0' }}>Manage your account preferences and notifications</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Profile Settings */}
          <div style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <User size={20} style={{ color: '#007bff' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#2c3e50', margin: '0' }}>Profile Information</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#6c757d', display: 'block', marginBottom: '4px' }}>Full Name</label>
                <input type="text" value="John Doe" style={{ width: '100%', padding: '8px 12px', border: '1px solid #e9ecef', borderRadius: '4px' }} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#6c757d', display: 'block', marginBottom: '4px' }}>Email</label>
                <input type="email" value="john.doe@example.com" style={{ width: '100%', padding: '8px 12px', border: '1px solid #e9ecef', borderRadius: '4px' }} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#6c757d', display: 'block', marginBottom: '4px' }}>Phone</label>
                <input type="tel" value="(555) 123-4567" style={{ width: '100%', padding: '8px 12px', border: '1px solid #e9ecef', borderRadius: '4px' }} />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#6c757d', display: 'block', marginBottom: '4px' }}>Date of Birth</label>
                <input type="date" value="1985-06-15" style={{ width: '100%', padding: '8px 12px', border: '1px solid #e9ecef', borderRadius: '4px' }} />
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <Bell size={20} style={{ color: '#ffc107' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#2c3e50', margin: '0' }}>Notification Preferences</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Appointment Reminders', 'Wellness Goal Updates', 'Insurance Updates', 'Health Tips'].map((item) => (
                <div key={item} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', color: '#2c3e50' }}>{item}</span>
                  <input type="checkbox" defaultChecked style={{ transform: 'scale(1.2)' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Privacy Settings */}
          <div style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <Shield size={20} style={{ color: '#28a745' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#2c3e50', margin: '0' }}>Privacy & Security</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button style={{ padding: '10px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Change Password
              </button>
              <button style={{ padding: '10px 16px', backgroundColor: '#f8f9fa', color: '#6c757d', border: '1px solid #e9ecef', borderRadius: '4px', cursor: 'pointer' }}>
                Download My Data
              </button>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <button style={{ padding: '12px 24px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '12px' }}>
            Save Changes
          </button>
          <button style={{ padding: '12px 24px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;