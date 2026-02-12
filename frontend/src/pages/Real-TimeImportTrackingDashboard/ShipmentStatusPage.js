import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import './ShipmentStatusPage.css';

const ShipmentStatusPage = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShipmentStatus = async () => {
      try {
        const response = await apiService.get('/shipments/status');
        setShipments(response.data);
      } catch (error) {
        console.error('Error fetching shipment status:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchShipmentStatus();
  }, []);

  if (loading) return <div>Loading shipment status...</div>;

  return (
    <div className="shipment-status-page">
      <h1>Shipment Status</h1>
      <table>
        <thead>
          <tr>
            <th>Shipment ID</th>
            <th>Status</th>
            <th>Estimated Delivery</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((shipment) => (
            <tr key={shipment.id}>
              <td>{shipment.id}</td>
              <td>{shipment.status}</td>
              <td>{shipment.estimatedDelivery}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShipmentStatusPage;