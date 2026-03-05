import axios from 'axios';

// Base URL for API requests
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Services API Calls
export const getServices = async () => {
  try {
    const response = await apiClient.get('/services');
    return response.data;
  } catch (error) {
    console.error('Error fetching services:', error);
    throw error;
  }
};

export const getServiceById = async (id) => {
  try {
    const response = await apiClient.get(`/services/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching service:', error);
    throw error;
  }
};

// Pricing API Calls
export const getPricingPlans = async () => {
  try {
    const response = await apiClient.get('/pricing');
    return response.data;
  } catch (error) {
    console.error('Error fetching pricing:', error);
    throw error;
  }
};

// Contact Form API Call
export const submitContactForm = async (formData) => {
  try {
    const response = await apiClient.post('/contact', formData);
    return response.data;
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw error;
  }
};

// Quote Request API Call
export const requestQuote = async (quoteData) => {
  try {
    const response = await apiClient.post('/quotes', quoteData);
    return response.data;
  } catch (error) {
    console.error('Error requesting quote:', error);
    throw error;
  }
};

// User Authentication
export const loginUser = async (email, password) => {
  try {
    const response = await apiClient.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await apiClient.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    console.error('Error registering user:', error);
    throw error;
  }
};

// Claims API Calls
export const submitClaim = async (claimData) => {
  try {
    const response = await apiClient.post('/claims', claimData);
    return response.data;
  } catch (error) {
    console.error('Error submitting claim:', error);
    throw error;
  }
};

export const getClaims = async () => {
  try {
    const response = await apiClient.get('/claims');
    return response.data;
  } catch (error) {
    console.error('Error fetching claims:', error);
    throw error;
  }
};

export const getClaimById = async (id) => {
  try {
    const response = await apiClient.get(`/claims/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching claim:', error);
    throw error;
  }
};

// Policies API Calls
export const getPolicies = async () => {
  try {
    const response = await apiClient.get('/policies');
    return response.data;
  } catch (error) {
    console.error('Error fetching policies:', error);
    throw error;
  }
};

export const getPolicyById = async (id) => {
  try {
    const response = await apiClient.get(`/policies/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching policy:', error);
    throw error;
  }
};

export default apiClient;
