# Inventory Management System

A simple full-stack inventory management application built with React (frontend) and Node.js/Express + SQLite (backend).

The system supports adding products, inline editing, deleting, searching, filtering, CSV import/export, and inventory history tracking.

---

## Features

### Frontend
- Add product through modal
- Inline editing inside table rows
- Delete product with confirmation
- Search by product name
- Filter by category
- Import CSV
- Export CSV
- View inventory update history
- Clean custom CSS UI

### Backend
- REST API (GET, POST, PUT, DELETE)
- SQLite database
- CSV import using multer and csv-parser
- CSV export with headers
- Inventory history stored when stock changes

---

## Project Structure

```
inventory-system/
│── backend/
│   ├── server.js
│   ├── db.js
│   ├── routes/
│   │   └── products.js
│   └── inventory.db
│
│── frontend/
│   ├── src/
│   │   ├── api.js
│   │   ├── App.js
│   │   ├── components/
│   │   │   ├── ProductPage.jsx
│   │   │   ├── ProductTable.jsx
│   │   │   ├── AddProductModal.jsx
│   │   │   └── InventoryHistorySidebar.jsx
│   │   ├── styles/
│   │   │   ├── ProductTable.css
│   │   │   └── AddProductModal.css
│   └── public/
└── README.md
```

---

# Backend Setup

### 1. Install dependencies
```bash
cd backend
npm init -y
npm install express sqlite3 cors multer csv-parser express-validator dotenv
npm install --save-dev nodemon
```

### 2. Create `db.js`
```javascript
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./inventory.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      unit TEXT,
      category TEXT,
      brand TEXT,
      stock INTEGER NOT NULL,
      status TEXT,
      image TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS inventory_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      old_quantity INTEGER,
      new_quantity INTEGER,
      change_date TEXT,
      user_info TEXT,
      FOREIGN KEY(product_id) REFERENCES products(id)
    )
  `);
});

module.exports = db;
```

### 3. Create `server.js`
```javascript
const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/products");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
```

### 4. Add Routes (`routes/products.js`)
This file contains:
- GET all products  
- GET search  
- POST add  
- PUT update  
- DELETE product  
- POST import CSV  
- GET export CSV  
- GET inventory history  

(Use your final version.)

---

# Frontend Setup

### 1. Create React App
```bash
cd frontend
npx create-react-app .
```

### 2. Install axios
```bash
npm install axios
```

### 3. Create `src/api.js`
```javascript
import axios from "axios";
export default axios.create({
  baseURL: "http://localhost:5000/api",
});
```

### 4. Add components
- ProductPage.jsx  
- ProductTable.jsx  
- AddProductModal.jsx  
- InventoryHistorySidebar.jsx  
(Use your final versions.)

### 5. Add CSS files
- `ProductTable.css`
- `AddProductModal.css`

---

# Running the Project

### Start Backend
```bash
cd backend
npm run dev
```
or
```bash
node server.js
```

### Start Frontend
```bash
cd frontend
npm start
```

---

# CSV Format (for Import)

Required columns:

```
name,unit,category,brand,stock,status,image
```

Example:

```
Laptop,piece,Electronics,HP,20,In Stock,https://image.jpg
Mouse,piece,Electronics,Logitech,0,Out of Stock,https://image.jpg
```

---

# API Overview

### Products
```
GET    /api/products
GET    /api/products/search?name=abc
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
```

### CSV
```
POST /api/products/import
GET  /api/products/export
```

### Inventory History
```
GET /api/products/:id/history
```

---

# Notes
- SQLite database file (`inventory.db`) is created automatically.
- Inline editing updates product immediately after saving.
- History is stored only when stock value changes.

---

