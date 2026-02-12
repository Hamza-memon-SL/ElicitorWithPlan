import React, { createContext, useState } from 'react';
import apiService from '../services/apiService';

export const QueryContext = createContext();

export const QueryProvider = ({ children }) => {
  const [queries, setQueries] = useState([]);

  const addQuery = async (query) => {
    try {
      const response = await apiService.post('/queries', query);
      setQueries((prev) => [...prev, response.data]);
    } catch (error) {
      console.error('Error adding query:', error);
    }
  };

  const value = {
    queries,
    addQuery
  };

  return <QueryContext.Provider value={value}>{children}</QueryContext.Provider>;
};