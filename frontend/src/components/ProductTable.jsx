import React, { useState } from 'react';
import api from '../api';
import "./ProductTable.css";
import toast from "react-hot-toast";

function ProductTable({ products, onProductUpdate, onRowClick }) {
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [productToDelete, setProductToDelete] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [message, setMessage] = useState('');

    const startEdit = (product) => {
        setEditingId(product.id);
        setEditForm({ ...product });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditForm({});
    };

    const handleChange = (field, value) => {
        setEditForm(prev => ({ ...prev, [field]: value }));
    };

    const saveEdit = async () => {
        try {
            const res = await api.put(`/products/${editingId}`, {
                ...editForm,
                changedBy: "admin"
            });

            onProductUpdate(res.data);
            setEditingId(null);

            toast.success("Product updated succesful")
            setTimeout(() => setMessage(""), 3000);
        } catch (err) {
            console.error(err);
            setMessage("Update failed");
            setTimeout(() => setMessage(""), 3000);
        }
    };

    const statusLabel = (stock) =>
        Number(stock) === 0 ? "Out of Stock" : "In Stock";

    const statusClass = (stock) =>
        Number(stock) === 0 ? "badge badge-red" : "badge badge-green";

    const handleDeleteConfirm = async (product) => {
        try {
            await api.delete(`/products/${product.id}`);
            const updatedList = products.filter((item) => item.id !== product.id);
            onProductUpdate(updatedList);
            setShowDeleteModal(false);
            setProductToDelete(null);
            setMessage(`Deleted ${product.name} successfully`);
            setTimeout(() => setMessage(''), 3000);
            toast.success("Deleted successful")
        } catch (err) {
            console.error(err);
            setMessage("Failed to delete product");
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="table-container">

            {message && <div className="table-message">{message}</div>}

            <table className="product-table">
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Unit</th>
                        <th>Category</th>
                        <th>Brand</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((p) => (
                        <tr key={p.id} onClick={() => onRowClick(p)} className={editingId === p.id ? "editing-row" : ""}>

                            <td>
                                {p.image ? (
                                    <img src={p.image} alt={p.name} className="product-img" />
                                ) : "No Image"}
                            </td>

                            <td>
                                {editingId === p.id ? (
                                    <input
                                        className="table-edit-input"
                                        value={editForm.name}
                                        onChange={(e) => handleChange("name", e.target.value)}
                                    />
                                ) : p.name}
                            </td>

                            <td>
                                {editingId === p.id ? (
                                    <input
                                        className="table-edit-input"
                                        value={editForm.unit}
                                        onChange={(e) => handleChange("unit", e.target.value)}
                                    />
                                ) : p.unit}
                            </td>

                            <td>
                                {editingId === p.id ? (
                                    <input
                                        className="table-edit-input"
                                        value={editForm.category}
                                        onChange={(e) => handleChange("category", e.target.value)}
                                    />
                                ) : p.category}
                            </td>

                            <td>
                                {editingId === p.id ? (
                                    <input
                                        className="table-edit-input"
                                        value={editForm.brand}
                                        onChange={(e) => handleChange("brand", e.target.value)}
                                    />
                                ) : p.brand}
                            </td>

                            <td>
                                {editingId === p.id ? (
                                    <input
                                        type="number"
                                        className="table-edit-input"
                                        min="0"
                                        value={editForm.stock}
                                        onChange={(e) => handleChange("stock", Number(e.target.value))}
                                    />
                                ) : p.stock}
                            </td>

                            <td>
                                {editingId === p.id ? (
                                    <select
                                        className="table-edit-status-select"
                                        value={editForm.status}
                                        onChange={(e) => handleChange("status", e.target.value)}
                                    >
                                        <option>In Stock</option>
                                        <option>Out of Stock</option>
                                    </select>
                                ) : (
                                    <span className={statusClass(p.stock)}>
                                        {statusLabel(p.stock)}
                                    </span>
                                )}
                            </td>

                            <td onClick={(e) => e.stopPropagation()}>
                                {editingId === p.id ? (
                                    <div className="edit-actions">
                                        <button className="action-btn save-btn" onClick={saveEdit}>Save</button>
                                        <button className="action-btn cancel-btn" onClick={cancelEdit}>Cancel</button>
                                    </div>
                                ) : (
                                    <>
                                        <button className="action-btn edit-btn" onClick={() => startEdit(p)}>Edit</button>
                                        <button
                                            className="action-btn delete-btn"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setProductToDelete(p);
                                                setShowDeleteModal(true);
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {showDeleteModal && productToDelete && (
                <div className="delete-overlay">
                    <div className="delete-modal">
                        <h3 className="delete-title">Delete Product</h3>
                        <p className="delete-msg">
                            Are you sure you want to delete <strong>{productToDelete.name}</strong>?
                        </p>

                        <div className="delete-actions">
                            <button className="delete-confirm" onClick={() => handleDeleteConfirm(productToDelete)}>Yes, Delete</button>
                            <button className="delete-cancel" onClick={() => setShowDeleteModal(false)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default ProductTable;
