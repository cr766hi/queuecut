const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const queueRoutes = require('./routes/queue');
const uploadRoutes = require('./routes/upload');

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/queue', queueRoutes);
app.use('/api/upload', uploadRoutes);

const PORT = process.env.PORT || 5000;

// If env vars are missing, start in limited mode so the dev doesn't have to debug now.
// This allows the frontend to load; DB-dependent endpoints will return 503 until a valid MONGO_URI is provided.
global.DB_CONNECTED = false;

if (!process.env.MONGO_URI) {
  console.warn('⚠️  Missing MONGO_URI in environment. Starting in LIMITED mode.');
  console.warn('   Copy .env.example to .env and set MONGO_URI + JWT_SECRET to enable DB features.');
  if (!process.env.JWT_SECRET) {
    console.warn('   Also missing JWT_SECRET. Auth will not work until set.');
  }

  app.listen(PORT, () => console.log(`Server running in LIMITED mode on port ${PORT}`));
} else {
  if (!process.env.JWT_SECRET) {
    console.warn('⚠️  JWT_SECRET is missing. Authentication will fail even if DB connects.');
  }

  mongoose
    .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
      global.DB_CONNECTED = true;
      console.log('Connected to MongoDB');
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => {
      console.error('Failed to connect to MongoDB', err);
      console.warn('Starting server in LIMITED mode. Fix MONGO_URI and restart to enable DB features.');
      app.listen(PORT, () => console.log(`Server running in LIMITED mode on port ${PORT}`));
    });
}
