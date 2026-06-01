import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'db.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper to read database
const readDB = () => {
  try {
    if (!fs.existsSync(dbPath)) {
      // Return empty database structure if file doesn't exist
      return { products: [], deals: [], orders: [] };
    }
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading DB:', error);
    return { products: [], deals: [], orders: [] };
  }
};

// Helper to write database
const writeDB = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing DB:', error);
  }
};

// API Routes

// 1. GET /api/products - list all products (with optional category filter)
app.get('/api/products', (req, res) => {
  const db = readDB();
  const { category } = req.query;
  
  if (category) {
    const filtered = db.products.filter(
      p => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json(filtered);
  }
  
  res.json(db.products);
});

// 2. GET /api/products/:id - get single product
app.get('/api/products/:id', (req, res) => {
  const db = readDB();
  const product = db.products.find(p => p.id === req.params.id);
  
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  res.json(product);
});

// 3. GET /api/deals - active deals
app.get('/api/deals', (req, res) => {
  const db = readDB();
  res.json(db.deals || []);
});

// 4. POST /api/orders - place a new order
app.post('/api/orders', (req, res) => {
  const db = readDB();
  const { customerName, phone, items, totalAmount, orderType, deliveryAddress, pickupTime } = req.body;

  // Simple validation
  if (!customerName || !phone || !items || !items.length || !totalAmount || !orderType) {
    return res.status(400).json({ error: 'Missing required order details' });
  }

  // Business Rules Validation (Frontend should handle this too, but we verify here)
  // Calculate total quantities & check for Custom Cake/Bulk Orders or total > 2000
  const isCustomCakeOrBulk = items.some(item => 
    item.name.toLowerCase().includes('wedding') || 
    item.name.toLowerCase().includes('custom') || 
    item.name.toLowerCase().includes('bulk') ||
    item.productId === 'cake-4' // cake-4 is Classic Wedding Tier Cake
  );

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const eligibleForDelivery = totalAmount > 2000 || isCustomCakeOrBulk || totalQuantity >= 10;

  if (orderType === 'delivery' && !eligibleForDelivery) {
    return res.status(400).json({ 
      error: 'Order does not meet the criteria for home delivery. Delivery is only available for orders above ₹2000, bulk orders, or custom cakes.' 
    });
  }

  if (orderType === 'delivery' && !deliveryAddress) {
    return res.status(400).json({ error: 'Delivery address is required for delivery orders' });
  }

  // Auto-generate order ID (BK- followed by a random 6-character uppercase alphanumeric string)
  const randStr = Math.random().toString(36).substring(2, 8).toUpperCase();
  const orderId = `BK-${randStr}`;

  const newOrder = {
    orderId,
    customerName,
    phone,
    items,
    totalAmount,
    orderType,
    deliveryAddress: orderType === 'delivery' ? deliveryAddress : undefined,
    pickupTime: orderType === 'pickup' ? pickupTime : undefined,
    status: 'pending',
    createdAt: new Date()
  };

  db.orders.push(newOrder);
  writeDB(db);

  res.status(201).json(newOrder);
});

// 5. GET /api/orders/:id - get order by ID for confirmation screen
app.get('/api/orders/:id', (req, res) => {
  const db = readDB();
  const order = db.orders.find(o => o.orderId === req.params.id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json(order);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
