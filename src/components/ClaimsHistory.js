import React from 'react';
import { FileText, DollarSign, Clock, CheckCircle } from 'lucide-react';

const ClaimsHistory = () => {
  const claims = [
    {
      id: 'CLM-001234',
      date: 'Oct 15, 2025',
      provider: 'City Medical Center',
      service: 'Annual Physical Exam',
      amount: '$320.00',
      covered: '$320.00',
      status: 'Approved',
      processedDate: 'Oct 16, 2025'
    },
    {
      id: 'CLM-001235',
      date: 'Oct 8, 2025',
      provider: 'QuickCare Pharmacy',
      service: 'Prescription - Lisinopril',
      amount: '$45.00',
      covered: '$35.00',
      status: 'Processed',
      processedDate: 'Oct 9, 2025'
    },
    {
      id: 'CLM-001236',
      date: 'Sep 22, 2025',
      provider: 'Wellness Dental',
      service: 'Dental Cleaning',
      amount: '$150.00',
      covered: '$150.00',
      status: 'Approved',
      processedDate: 'Sep 23, 2025'
    }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ background: 'white', borderRadius: '12px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <FileText size={32} style={{ color: '#007bff' }} />
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#2c3e50', margin: '0 0 4px 0' }}>Claims & History</h1>
            <p style={{ color: '#6c757d', margin: '0' }}>View your medical claims and reimbursement history</p>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#28a745' }}>$505</div>
            <div style={{ fontSize: '12px', color: '#6c757d' }}>Total Covered This Year</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#007bff' }}>3</div>
            <div style={{ fontSize: '12px', color: '#6c757d' }}>Claims Processed</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#ffc107' }}>$10</div>
            <div style={{ fontSize: '12px', color: '#6c757d' }}>Your Out-of-Pocket</div>
          </div>
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#2c3e50', marginBottom: '20px' }}>Recent Claims</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {claims.map((claim) => (
            <div key={claim.id} style={{ 
              border: '1px solid #e9ecef', 
              borderRadius: '8px', 
              padding: '20px',
              transition: 'border-color 0.2s ease'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600' }}>CLAIM ID</div>
                  <div style={{ fontSize: '14px', color: '#2c3e50', fontWeight: '600' }}>{claim.id}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600' }}>SERVICE DATE</div>
                  <div style={{ fontSize: '14px', color: '#2c3e50' }}>{claim.date}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600' }}>AMOUNT</div>
                  <div style={{ fontSize: '14px', color: '#2c3e50', fontWeight: '600' }}>{claim.amount}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6c757d', fontWeight: '600' }}>STATUS</div>
                  <div style={{ 
                    fontSize: '12px', 
                    fontWeight: '600',
                    color: claim.status === 'Approved' ? '#28a745' : '#007bff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <CheckCircle size={12} />
                    {claim.status}
                  </div>
                </div>
              </div>
              
              <div style={{ fontSize: '14px', color: '#2c3e50', fontWeight: '600', marginBottom: '4px' }}>
                {claim.service}
              </div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>
                {claim.provider} • Processed on {claim.processedDate}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClaimsHistory;