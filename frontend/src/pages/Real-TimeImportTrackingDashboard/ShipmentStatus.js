import React, { useEffect, useState } from 'react';
import { fetchShipmentStatus } from '../services/queryService';

const ShipmentStatus = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getShipments = async () => {
      try {
        const data = await fetchShipmentStatus();
        setShipments(data);
      } catch (err) {
        setError('Failed to load shipment statuses.');
      } finally {
        setLoading(false);
      }
    };

    getShipments();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Shipment Status</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Query</th>
            <th>Status</th>
            <th>Updated At</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((shipment) => (
            <tr key={shipment.id}>
              <td>{shipment.id}</td>
              <td>{shipment.query}</td>
              <td>{shipment.status}</td>
              <td>{shipment.updatedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShipmentStatus;