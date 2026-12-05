require('dotenv').config();              // 1. load .env
require('./config/firebase');            // 2. start Firebase Admin

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

connectDB();
const app = express();                   // 3. create app

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('E-commerce API is running'));

// 4. routes (always AFTER app is created)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));