import React, { useEffect, useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import './ShipmentStatus.css';

const ShipmentStatus = () => {
  const [shipments, setShipments] = useState([]);
  const { data, loading, error } = useFetch('/api/shipments/status');

  useEffect(() => {
    if (data) setShipments(data);
  }, [data]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading shipment statuses.</p>;

  return (
    <div className="shipment-status">
      <h1>Shipment Status</h1>
      <table>
        <thead>
          <tr>
            <th>Shipment ID</th>
            <th>Status</th>
            <th>ETA</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((shipment) => (
            <tr key={shipment.id}>
              <td>{shipment.id}</td>
              <td>{shipment.status}</td>
              <td>{shipment.eta}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShipmentStatus;