import React from 'react';
import { HelpCircle, Phone, Mail, MessageSquare, FileText, ExternalLink } from 'lucide-react';

const HelpSupport = () => {
  const faqs = [
    {
      question: "How do I schedule an appointment?",
      answer: "You can schedule appointments by clicking the 'Schedule Appointment' button in the Appointments section or by calling our member services line."
    },
    {
      question: "What is covered under my health insurance plan?",
      answer: "Your coverage details are available in the Health Insurance section. For specific questions, please refer to your plan documents or contact member services."
    },
    {
      question: "How do I submit a claim?",
      answer: "Most claims are submitted automatically by your healthcare provider. For manual submissions, use the claims portal in your account."
    },
    {
      question: "How can I track my wellness goals?",
      answer: "Visit the Wellness Programs section to set goals, track progress, and participate in health challenges."
    }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ background: 'white', borderRadius: '12px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <HelpCircle size={32} style={{ color: '#17a2b8' }} />
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#2c3e50', margin: '0 0 4px 0' }}>Help & Support</h1>
            <p style={{ color: '#6c757d', margin: '0' }}>Get assistance with your health benefits and account</p>
          </div>
        </div>

        {/* Contact Options */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#2c3e50', marginBottom: '16px' }}>Contact Us</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            <div style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '20px', textAlign: 'center' }}>
              <Phone size={24} style={{ color: '#28a745', marginBottom: '8px' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#2c3e50', margin: '0 0 8px 0' }}>Phone Support</h3>
              <p style={{ color: '#6c757d', margin: '0 0 8px 0' }}>24/7 Member Services</p>
              <p style={{ fontSize: '18px', fontWeight: '600', color: '#28a745', margin: '0' }}>1-800-HEALTH-1</p>
            </div>
            
            <div style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '20px', textAlign: 'center' }}>
              <Mail size={24} style={{ color: '#007bff', marginBottom: '8px' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#2c3e50', margin: '0 0 8px 0' }}>Email Support</h3>
              <p style={{ color: '#6c757d', margin: '0 0 8px 0' }}>Response within 24 hours</p>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#007bff', margin: '0' }}>support@healthbenefits.com</p>
            </div>
            
            <div style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '20px', textAlign: 'center' }}>
              <MessageSquare size={24} style={{ color: '#ffc107', marginBottom: '8px' }} />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#2c3e50', margin: '0 0 8px 0' }}>Live Chat</h3>
              <p style={{ color: '#6c757d', margin: '0 0 8px 0' }}>Available 9 AM - 6 PM EST</p>
              <button style={{ padding: '8px 16px', backgroundColor: '#ffc107', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Start Chat
              </button>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#2c3e50', marginBottom: '16px' }}>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, index) => (
              <div key={index} style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '16px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#2c3e50', margin: '0 0 8px 0' }}>{faq.question}</h3>
                <p style={{ fontSize: '12px', color: '#6c757d', margin: '0', lineHeight: '1.5' }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#2c3e50', marginBottom: '16px' }}>Resources</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            {[
              { title: 'Member Handbook', icon: FileText },
              { title: 'Provider Directory', icon: ExternalLink },
              { title: 'Prescription Formulary', icon: FileText },
              { title: 'Wellness Resources', icon: ExternalLink }
            ].map((resource, index) => {
              const Icon = resource.icon;
              return (
                <button key={index} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  padding: '12px 16px', 
                  backgroundColor: '#f8f9fa', 
                  border: '1px solid #e9ecef', 
                  borderRadius: '4px', 
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease'
                }}>
                  <Icon size={16} style={{ color: '#6c757d' }} />
                  <span style={{ fontSize: '14px', color: '#2c3e50' }}>{resource.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;