import api from './api';

class HealthInsuranceService {
  // Get user's health insurance information
  async getHealthInsurance(userId) {
    try {
      const response = await api.get(`/health-insurance/user/${userId}`);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to fetch health insurance data',
      };
    }
  }

  // Get insurance policy details
  async getPolicyDetails(policyId) {
    try {
      const response = await api.get(`/health-insurance/policy/${policyId}`);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to fetch policy details',
      };
    }
  }

  // Update insurance information
  async updateInsurance(userId, insuranceData) {
    try {
      const response = await api.put(`/health-insurance/user/${userId}`, insuranceData);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to update insurance information',
      };
    }
  }

  // Get coverage summary
  async getCoverageSummary(userId) {
    try {
      const response = await api.get(`/health-insurance/user/${userId}/coverage`);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to fetch coverage summary',
      };
    }
  }
}

export default new HealthInsuranceService();