import { useState, useEffect } from 'react';
import { getQueries, postQuery } from '../services/apiService';

export const useQuery = () => {
  const [queries, setQueries] = useState([]);

  useEffect(() => {
    const fetchQueries = async () => {
      try {
        const data = await getQueries();
        setQueries(data);
      } catch (error) {
        console.error('Error fetching queries:', error);
      }
    };
    fetchQueries();
  }, []);

  const createQuery = async (queryData) => {
    try {
      const newQuery = await postQuery(queryData);
      setQueries((prevQueries) => [...prevQueries, newQuery]);
    } catch (error) {
      console.error('Error creating query:', error);
    }
  };

  return { queries, createQuery };
};