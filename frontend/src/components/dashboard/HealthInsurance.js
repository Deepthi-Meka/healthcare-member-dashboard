import React from 'react';
import { Shield, CheckCircle, Clock, DollarSign, FileText, Phone } from 'lucide-react';
import './HealthInsurance.css';

const HealthInsurance = () => {
  const insuranceDetails = {
    planName: 'Premium Health Plus',
    policyNumber: 'HP-789456123',
    groupNumber: 'GRP-001234',
    effectiveDate: 'January 1, 2025',
    renewalDate: 'December 31, 2025',
    status: 'Active'
  };

  const coverageDetails = [
    {
      category: 'Medical',
      coverage: '80% after deductible',
      deductible: '$1,500',
      outOfPocket: '$6,000',
      used: '$450',
      remaining: '$5,550'
    },
    {
      category: 'Prescription',
      coverage: '$10 generic / $30 brand',
      deductible: '$200',
      outOfPocket: '$3,000',
      used: '$180',
      remaining: '$2,820'
    },
    {
      category: 'Dental',
      coverage: '100% preventive',
      deductible: '$100',
      outOfPocket: '$1,500',
      used: '$75',
      remaining: '$1,425'
    },
    {
      category: 'Vision',
      coverage: '$200 frames allowance',
      deductible: '$0',
      outOfPocket: '$500',
      used: '$0',
      remaining: '$500'
    }
  ];

  const benefits = [
    {
      title: 'Preventive Care',
      description: '100% covered annual physicals, screenings, and immunizations',
      status: 'included',
      icon: CheckCircle
    },
    {
      title: 'Emergency Services',
      description: '24/7 emergency room coverage with $200 copay',
      status: 'included',
      icon: CheckCircle
    },
    {
      title: 'Specialist Visits',
      description: '$40 copay for in-network specialists',
      status: 'included',
      icon: CheckCircle
    },
    {
      title: 'Mental Health',
      description: 'Covered therapy sessions and counseling services',
      status: 'included',
      icon: CheckCircle
    },
    {
      title: 'Maternity Care',
      description: 'Comprehensive prenatal and postnatal care',
      status: 'included',
      icon: CheckCircle
    },
    {
      title: 'Telehealth',
      description: 'Virtual consultations with no copay',
      status: 'included',
      icon: CheckCircle
    }
  ];

  const recentClaims = [
    {
      date: 'Oct 15, 2025',
      provider: 'City Medical Center',
      service: 'Annual Physical',
      amount: '$320.00',
      covered: '$320.00',
      status: 'Approved'
    },
    {
      date: 'Oct 8, 2025',
      provider: 'QuickCare Pharmacy',
      service: 'Prescription - Lisinopril',
      amount: '$45.00',
      covered: '$35.00',
      status: 'Processed'
    },
    {
      date: 'Sep 22, 2025',
      provider: 'Wellness Dental',
      service: 'Dental Cleaning',
      amount: '$150.00',
      covered: '$150.00',
      status: 'Approved'
    }
  ];

  return (
    <div className="health-insurance">
      <div className="insurance-header">
        <div className="header-content">
          <Shield size={32} className="header-icon" />
          <div>
            <h1>Health Insurance</h1>
            <p>Manage your health coverage and benefits</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline">
            <FileText size={16} />
            Download ID Card
          </button>
          <button className="btn btn-primary">
            <Phone size={16} />
            Contact Support
          </button>
        </div>
      </div>

      {/* Insurance Summary */}
      <div className="insurance-summary">
        <h2>Plan Summary</h2>
        <div className="summary-grid">
          <div className="summary-item">
            <label>Plan Name</label>
            <value>{insuranceDetails.planName}</value>
          </div>
          <div className="summary-item">
            <label>Policy Number</label>
            <value>{insuranceDetails.policyNumber}</value>
          </div>
          <div className="summary-item">
            <label>Group Number</label>
            <value>{insuranceDetails.groupNumber}</value>
          </div>
          <div className="summary-item">
            <label>Status</label>
            <value className="status-active">
              <CheckCircle size={16} />
              {insuranceDetails.status}
            </value>
          </div>
          <div className="summary-item">
            <label>Effective Date</label>
            <value>{insuranceDetails.effectiveDate}</value>
          </div>
          <div className="summary-item">
            <label>Renewal Date</label>
            <value>{insuranceDetails.renewalDate}</value>
          </div>
        </div>
      </div>

      {/* Coverage Details */}
      <div className="coverage-section">
        <h2>Coverage Details</h2>
        <div className="coverage-grid">
          {coverageDetails.map((coverage, index) => (
            <div key={index} className="coverage-card">
              <h3>{coverage.category}</h3>
              <div className="coverage-info">
                <div className="coverage-item">
                  <span className="label">Coverage</span>
                  <span className="value">{coverage.coverage}</span>
                </div>
                <div className="coverage-item">
                  <span className="label">Deductible</span>
                  <span className="value">{coverage.deductible}</span>
                </div>
                <div className="coverage-item">
                  <span className="label">Out-of-Pocket Max</span>
                  <span className="value">{coverage.outOfPocket}</span>
                </div>
                <div className="usage-bar">
                  <div className="usage-label">
                    <span>Used: {coverage.used}</span>
                    <span>Remaining: {coverage.remaining}</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ 
                        width: `${(parseInt(coverage.used.replace('$', '').replace(',', '')) / 
                                  parseInt(coverage.outOfPocket.replace('$', '').replace(',', ''))) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits List */}
      <div className="benefits-section">
        <h2>Covered Benefits</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">
                  <Icon size={20} />
                </div>
                <div className="benefit-content">
                  <h4>{benefit.title}</h4>
                  <p>{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Claims */}
      <div className="claims-section">
        <div className="section-header">
          <h2>Recent Claims</h2>
          <button className="btn btn-sm btn-outline">View All Claims</button>
        </div>
        <div className="claims-table">
          <div className="table-header">
            <span>Date</span>
            <span>Provider</span>
            <span>Service</span>
            <span>Amount</span>
            <span>Covered</span>
            <span>Status</span>
          </div>
          {recentClaims.map((claim, index) => (
            <div key={index} className="table-row">
              <span>{claim.date}</span>
              <span>{claim.provider}</span>
              <span>{claim.service}</span>
              <span>{claim.amount}</span>
              <span>{claim.covered}</span>
              <span className={`status ${claim.status.toLowerCase()}`}>
                {claim.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthInsurance;