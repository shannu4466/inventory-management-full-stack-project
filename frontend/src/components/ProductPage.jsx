import { useEffect, useState, useRef } from 'react';
import api from '../api';
import ProductTable from './ProductTable';
import InventoryHistorySidebar from './InventoryHistorySidebar';
import AddProductModal from "./AddProductModal";
import "./ProductPage.css";
import toast from "react-hot-toast";

function ProductPage() {
    const [products, setProducts] = useState([]);
    const [originalProducts, setOriginalProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const fileInputRef = useRef(null);
    const [message, setMessage] = useState('');

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
            setOriginalProducts(res.data);
        } catch (err) {
            console.error(err);
            setMessage('Failed to load products');
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSearch = async (value) => {
        setSearchTerm(value);
        if (!value) {
            setProducts(originalProducts);
            return;
        }
        try {
            const res = await api.get(`/products/search?name=${encodeURIComponent(value)}`);
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const filteredProducts = products.filter((p) =>
        categoryFilter ? p.category === categoryFilter : true
    );

    const categories = Array.from(
        new Set(originalProducts.map((p) => p.category).filter(Boolean))
    );

    const handleProductUpdate = (updated) => {
        if (Array.isArray(updated)) {
            setProducts(updated);
            setOriginalProducts(updated);
        } else {
            setProducts((prev) =>
                prev.map((p) => (p.id === updated.id ? updated : p))
            );
            setOriginalProducts((prev) =>
                prev.map((p) => (p.id === updated.id ? updated : p))
            );
        }
    };

    const handleImport = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await api.post('/products/import', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setMessage(`Import: added ${res.data.added}, skipped ${res.data.skipped}`);
            fetchProducts();
            toast.success("Import successful")
        } catch (err) {
            console.error(err);
            setMessage('Import failed');
        }
    };

    const handleExport = async () => {
        try {
            const res = await api.get('/products/export', {
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const a = document.createElement('a');
            a.href = url;
            a.download = 'products.csv';
            document.body.appendChild(a);
            a.click();
            a.remove();
            toast.success("Exported data successful");
        } catch (err) {
            console.error(err);
            setMessage('Export failed');
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        window.location.reload();
    };

    return (
        <div className="ProductPage">
            <div className="project-name">
                <h1>Inventory Management System</h1>
                <p>Manage products efficiently</p>
            </div>
            <div className="product-header">
                <div className="product-controls-left">
                    <input
                        type="text"
                        placeholder="Search by name"
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => handleSearch(e.target.value)}
                    />

                    <select
                        className="category-select"
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>

                    <button className="btn btn-add" onClick={() => setShowAddModal(true)}>
                        Add Product
                    </button>

                    {showAddModal && (
                        <AddProductModal
                            onClose={() => setShowAddModal(false)}
                            onAdded={(p) => {
                                setProducts((prev) => [...prev, p]);
                                setOriginalProducts((prev) => [...prev, p]);
                            }}
                        />
                    )}
                </div>

                <div className="product-controls-right">
                    <button className="btn" onClick={() => fileInputRef.current.click()}>
                        Import CSV
                    </button>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".csv"
                        style={{ display: "none" }}
                        onChange={handleImport}
                    />

                    <button className="btn btn-secondary" onClick={handleExport}>
                        Export CSV
                    </button>

                    <button className='btn btn-danger' onClick={logout}>
                        Logout
                    </button>
                </div>
            </div>

            {message && <p>{message}</p>}

            <div className="product-content">
                <div>
                    <ProductTable
                        products={filteredProducts}
                        onProductUpdate={handleProductUpdate}
                        onRowClick={setSelectedProduct}
                    />
                </div>

                <div className="InventoryHistorySidebar">
                    {selectedProduct && (
                        <InventoryHistorySidebar product={selectedProduct} />
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductPage;