import React, { useEffect, useState } from 'react';
import apiService from '../../services/apiService';
import Layout from '../layout/Layout';

const ShipmentStatusPage = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShipmentStatus = async () => {
      try {
        const response = await apiService.get('/api/shipments/status');
        setShipments(response.data);
      } catch (error) {
        console.error('Failed to fetch shipment status', error);
      } finally {
        setLoading(false);
      }
    };

    fetchShipmentStatus();
  }, []);

  if (loading) {
    return <div>Loading shipment status...</div>;
  }

  return (
    <Layout>
      <h1>Shipment Status</h1>
      <table>
        <thead>
          <tr>
            <th>Shipment ID</th>
            <th>Status</th>
            <th>ETA</th>
            <th>Handler</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((shipment) => (
            <tr key={shipment.id}>
              <td>{shipment.id}</td>
              <td>{shipment.status}</td>
              <td>{shipment.eta}</td>
              <td>{shipment.handler}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
};

export default ShipmentStatusPage;