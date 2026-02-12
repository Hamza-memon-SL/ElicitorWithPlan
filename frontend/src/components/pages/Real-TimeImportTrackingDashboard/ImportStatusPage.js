import React, { useEffect, useState } from 'react';
import apiService from '../../services/apiService';
import './ImportStatusPage.css';

const ImportStatusPage = () => {
    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchImportStatuses = async () => {
            try {
                const response = await apiService.get('/api/import-status');
                setShipments(response.data);
            } catch (err) {
                setError('Failed to fetch import statuses.');
            } finally {
                setLoading(false);
            }
        };

        fetchImportStatuses();
    }, []);

    if (loading) return <div>Loading status data...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="import-status-page">
            <h1>Import Shipment Status</h1>
            <table className="status-table">
                <thead>
                    <tr>
                        <th>Shipment ID</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Updated On</th>
                    </tr>
                </thead>
                <tbody>
                    {shipments.map((shipment) => (
                        <tr key={shipment.id}>
                            <td>{shipment.id}</td>
                            <td>{shipment.category}</td>
                            <td>{shipment.status}</td>
                            <td>{new Date(shipment.updatedAt).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ImportStatusPage;