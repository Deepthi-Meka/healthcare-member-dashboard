import React from 'react';
import Overview from './Overview';
import HealthInsurance from './HealthInsurance';
import WellnessPrograms from './WellnessPrograms';
import Appointments from './Appointments';
import ClaimsHistory from './ClaimsHistory';
import FeedbackSuggestions from './FeedbackSuggestions';
import Settings from './Settings';
import HelpSupport from './HelpSupport';

const Dashboard = ({ activeTab }) => {
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'insurance':
        return <HealthInsurance />;
      case 'wellness':
        return <WellnessPrograms />;
      case 'appointments':
        return <Appointments />;
      case 'claims':
        return <ClaimsHistory />;
      case 'feedback':
        return <FeedbackSuggestions />;
      case 'settings':
        return <Settings />;
      case 'help':
        return <HelpSupport />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="dashboard">
      {renderContent()}
    </div>
  );
};

export default Dashboard;