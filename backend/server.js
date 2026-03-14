const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: '../.env' }); // Adjust if needed

const app = express();
app.use(express.json());
app.use(cors());

// Basic Route
app.get('/', (req, res) => {
  res.send('NeoConnect API is running...');
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/cases', require('./routes/cases'));
app.use('/api/polls', require('./routes/polls'));

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/neoconnect';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    // Even if mongo fails, let's keep the server alive to show connection errors gracefully
    app.listen(PORT, () => console.log(`Server running on port ${PORT} (DB Connection Failed)`));
  });
