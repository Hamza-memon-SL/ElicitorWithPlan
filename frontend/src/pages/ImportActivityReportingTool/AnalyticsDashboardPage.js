import React, { useEffect, useState } from 'react';
import apiService from '../services/apiService';
import './AnalyticsDashboardPage.css';

const AnalyticsDashboardPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true);
        const data = await apiService.get('/analytics/import-data');
        setAnalyticsData(data);
      } catch (error) {
        console.error('Failed to fetch analytics data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, []);

  if (loading) return <div>Loading analytics...</div>;

  if (!analyticsData) return <div>No analytics data available</div>;

  return (
    <div className="analytics-dashboard">
      <h1>Import Analytics</h1>
      <div className="analytics-metrics">
        <div className="metric">
          <h3>Total Queries</h3>
          <p>{analyticsData.totalQueries}</p>
        </div>
        <div className="metric">
          <h3>Resolved Queries</h3>
          <p>{analyticsData.resolvedQueries}</p>
        </div>
        <div className="metric">
          <h3>Pending Queries</h3>
          <p>{analyticsData.pendingQueries}</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboardPage;