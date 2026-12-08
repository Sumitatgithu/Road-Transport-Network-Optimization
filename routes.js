const express = require('express');
const { optimizeNearestNeighbour } = require('../utils/optimizer');
const router = express.Router();

router.post('/optimize', (req, res) => {
  const { start, stops } = req.body;
  if (!start || !Array.isArray(stops) || stops.length === 0) {
    return res.status(400).json({ message: 'Provide a start location and at least one stop.' });
  }

  const allPoints = [start, ...stops];
  const valid = allPoints.every(point =>
    Number.isFinite(Number(point.latitude)) &&
    Number.isFinite(Number(point.longitude))
  );
  if (!valid) return res.status(400).json({ message: 'Every point needs valid latitude and longitude.' });

  res.json(optimizeNearestNeighbour(start, stops));
});

module.exports = router;
