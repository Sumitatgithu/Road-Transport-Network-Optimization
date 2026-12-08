require('dotenv').config();
const express = require('express');
const cors = require('cors');
const locationsRouter = require('./routes/locations');
const routesRouter = require('./routes/routes');

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'road-transport-api' }));
app.use('/api/locations', locationsRouter);
app.use('/api/routes', routesRouter);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error. Check backend terminal.' });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running at http://localhost:${port}`));
