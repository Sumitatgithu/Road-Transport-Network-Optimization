const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM locations ORDER BY id DESC');
    res.json(rows);
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, address, latitude, longitude } = req.body;
    if (!name || !address || !Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude))) {
      return res.status(400).json({ message: 'Name, address, latitude and longitude are required.' });
    }
    const [result] = await db.execute(
      'INSERT INTO locations (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name, address, Number(latitude), Number(longitude)]
    );
    const [rows] = await db.execute('SELECT * FROM locations WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await db.execute('DELETE FROM locations WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Location not found.' });
    res.json({ message: 'Location deleted.' });
  } catch (error) { next(error); }
});

module.exports = router;
