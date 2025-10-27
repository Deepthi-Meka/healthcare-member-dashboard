import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section contact-only">
          <h4>Contact Info</h4>
          <div className="contact-info">
            <div className="contact-item">
              <Phone size={16} />
              <span>1-800-HEALTH-1</span>
            </div>
            <div className="contact-item">
              <Mail size={16} />
              <span>support@healthcareplus.com</span>
            </div>
            <div className="contact-item">
              <MapPin size={16} />
              <span>123 Wellness Drive, Health City, HC 12345</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2025 HealthCare Plus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;