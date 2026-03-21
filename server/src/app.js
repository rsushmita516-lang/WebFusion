const express = require('express');
const cors = require('cors');
const dropoffRoutes = require('./routes/dropoffRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ message: 'E-Waste Locator API is running.' });
});

app.use('/api/dropoff-points', dropoffRoutes);

module.exports = app;
