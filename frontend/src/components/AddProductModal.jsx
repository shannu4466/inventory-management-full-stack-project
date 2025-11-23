import React, { useState } from "react";
import api from "../api";
import "./AddProductModal.css";
import toast from "react-hot-toast";

function AddProductModal({ onClose, onAdded }) {
    const [form, setForm] = useState({
        name: "",
        unit: "",
        category: "",
        brand: "",
        stock: 0,
        status: "In Stock",
        image: "",
    });
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (field, val) => {
        setForm((prev) => ({ ...prev, [field]: val }));
    };

    const handleSubmit = async () => {
        setErrorMessage("");
        try {
            const res = await api.post("/products", form);
            onAdded(res.data);
            onClose();
            toast.success("Product Added Successful")
        } catch (err) {
            setErrorMessage("Failed to add product. Check your input.");
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-box-small">
                <h2 className="modal-title-small">Add Product</h2>

                {errorMessage && <p className="error-message">{errorMessage}</p>}

                <div className="form-group-small">
                    <label className="modal-label-small">Name</label>
                    <input
                        className="modal-input-small"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                    />
                </div>

                <div className="form-group-small">
                    <label className="modal-label-small">Unit</label>
                    <input
                        className="modal-input-small"
                        value={form.unit}
                        onChange={(e) => handleChange("unit", e.target.value)}
                    />
                </div>

                <div className="form-group-small">
                    <label className="modal-label-small">Category</label>
                    <input
                        className="modal-input-small"
                        value={form.category}
                        onChange={(e) => handleChange("category", e.target.value)}
                    />
                </div>

                <div className="form-group-small">
                    <label className="modal-label-small">Brand</label>
                    <input
                        className="modal-input-small"
                        value={form.brand}
                        onChange={(e) => handleChange("brand", e.target.value)}
                    />
                </div>

                <div className="form-group-small">
                    <label className="modal-label-small">Stock</label>
                    <input
                        type="number"
                        min="0"
                        className="modal-input-small"
                        value={form.stock}
                        onChange={(e) =>
                            handleChange("stock", parseInt(e.target.value || 0, 10))
                        }
                    />
                </div>

                <div className="form-group-small">
                    <label className="modal-label-small">Status</label>
                    <select
                        className="modal-input-small"
                        value={form.status}
                        onChange={(e) => handleChange("status", e.target.value)}
                    >
                        <option value="In Stock">In Stock</option>
                        <option value="Out of Stock">Out of Stock</option>
                    </select>
                </div>

                <div className="form-group-small">
                    <label className="modal-label-small">Image URL</label>
                    <input
                        className="modal-input-small"
                        value={form.image}
                        onChange={(e) => handleChange("image", e.target.value)}
                    />
                </div>

                <div className="modal-actions-small">
                    <button className="modal-btn-cancel-small" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="modal-btn-save-small" onClick={handleSubmit}>
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AddProductModal;
