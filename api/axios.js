
import axios from 'axios';

// Ensure json-server is running: npx json-server --watch db.json --port 3002
const API_BASE_URL = 'http://localhost:3002';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

export const employeeService = {
  getAll: async () => {
    try {
      const response = await apiClient.get('/employees');
      return response.data;
    } catch (error) {
      console.error('Fetch All Error:', error.message);
      throw error;
    }
  },
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/employees/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Fetch One Error (ID: ${id}):`, error.message);
      throw error;
    }
  },
  create: async (employee) => {
    try {
      const response = await apiClient.post('/employees', employee);
      return response.data;
    } catch (error) {
      console.error('Create Error:', error.message);
      throw error;
    }
  },
  update: async (id, employee) => {
    try {
      const response = await apiClient.put(`/employees/${id}`, employee);
      return response.data;
    } catch (error) {
      console.error(`Update Error (ID: ${id}):`, error.message);
      throw error;
    }
  },
  delete: async (id) => {
    try {
      await apiClient.delete(`/employees/${id}`);
    } catch (error) {
      console.error(`Delete Error (ID: ${id}):`, error.message);
      throw error;
    }
  },
};

export default apiClient;
