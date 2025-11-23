import React, { useEffect, useState } from 'react';
import api from '../api';
import "./InventoryHistorySidebar.css";

function InventoryHistorySidebar({ product }) {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get(`/products/${product.id}/history`);
                setHistory(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        if (product) fetchHistory();
    }, [product]);

    return (
        <div className="history-sidebar">
            <h3 className="history-title">Inventory History: {product.name}</h3>

            {history.length === 0 && (
                <p className="history-empty">No history yet.</p>
            )}

            <div className="history-list">
                {history.map((log) => {
                    const stockChange = log.new_quantity - log.old_quantity;
                    const stockClass = stockChange > 0 ? "stock-increase" : stockChange < 0 ? "stock-decrease" : "";

                    return (
                        <div key={log.id} className="history-item">
                            <p className="history-date">
                                {new Date(log.change_date).toLocaleString()}
                            </p>
                            <p>
                                <span className="history-label">User:</span> {log.user_info}
                            </p>
                            <p>
                                <span className="history-label">Change:</span>
                                <span className={`stock-change ${stockClass}`}>
                                    {stockChange > 0 ? `+${stockChange}` : stockChange}
                                </span>
                            </p>
                            <p>
                                <span className="history-label">From:</span> {log.old_quantity}
                            </p>
                            <p>
                                <span className="history-label">To:</span> {log.new_quantity}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default InventoryHistorySidebar;