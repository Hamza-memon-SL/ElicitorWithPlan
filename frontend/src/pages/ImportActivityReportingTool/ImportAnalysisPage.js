import React, { useEffect, useState } from "react";
import { fetchImportAnalytics } from "../../services/apiService";
import "../../assets/css/style.css";

const ImportAnalysisPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchImportAnalytics()
      .then((data) => {
        setAnalytics(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load analytics data.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="import-analysis-page">
      <h1>Import Analysis</h1>
      {analytics ? (
        <div className="analytics-content">
          {analytics.map((item) => (
            <div key={item.id} className="analytics-item">
              <h3>{item.metric}</h3>
              <p>{item.value}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No analytics data available.</p>
      )}
    </div>
  );
};

export default ImportAnalysisPage;