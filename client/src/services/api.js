import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Database connection check
export const checkDbConnection = async () => {
  try {
    const response = await api.get('/check-db-connection');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to check database connection');
  }
};

// Database initialization
export const initiateTables = async (ddlScript) => {
  try {
    const response = await api.post('/initiate-tables', { ddlScript });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to initialize tables');
  }
};

export const insertSampleData = async (insertScript) => {
  try {
    const response = await api.post('/insert-sample-data', { insertScript });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to insert sample data');
  }
};

// Query execution functions
export const executeSelect = async (sql, binds = {}) => {
  try {
    const response = await api.post('/select', { sql, binds });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to execute select query');
  }
};

export const executeInsert = async (sql, binds = {}) => {
  try {
    const response = await api.post('/insert', { sql, binds });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to execute insert query');
  }
};

export const executeUpdate = async (sql, binds = {}) => {
  try {
    const response = await api.post('/update', { sql, binds });
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message || 'Failed to execute update query';
    throw new Error(errorMessage);
  }
};

export const executeDelete = async (sql, binds = {}) => {
  try {
    const response = await api.post('/delete', { sql, binds });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to execute delete query');
  }
};

export const executeJoin = async (sql, binds = {}) => {
  try {
    const response = await api.post('/join', { sql, binds });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to execute join query');
  }
};

export const executeAggregation1 = async (sql, binds = {}) => {
  try {
    const response = await api.post('/aggregation1', { sql, binds });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to execute aggregation query');
  }
};

export const executeAggregation2 = async (sql, binds = {}) => {
  try {
    const response = await api.post('/aggregation2', { sql, binds });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to execute aggregation query');
  }
};

export const executeNestedAggregation = async (sql, binds = {}) => {
  try {
    const response = await api.post('/nested-aggregation', { sql, binds });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to execute nested aggregation query');
  }
};

export const executeDivision = async (sql, binds = {}) => {
  try {
    const response = await api.post('/division', { sql, binds });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.error || 'Failed to execute division query');
  }
};

