const express = require('express');
const router = express.Router();
const db = require('../db');

// CREATE
router.post('/', (req, res) => {
  const { user_email, plan_name, start_date, end_date, monthly_cost, status } = req.body;
  const query = `INSERT INTO subscription (user_email, plan_name, start_date, end_date, monthly_cost, status) VALUES (?, ?, ?, ?, ?, ?)`;
  db.query(query, [user_email, plan_name, start_date, end_date, monthly_cost, status], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId });
  });
});

// READ
router.get('/', (req, res) => {
  db.query('SELECT * FROM subscription', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// UPDATE
router.put('/:id', (req, res) => {
  const id = req.params.id;
  const { user_email, plan_name, start_date, end_date, monthly_cost, status } = req.body;
  const query = `UPDATE subscription SET user_email=?, plan_name=?, start_date=?, end_date=?, monthly_cost=?, status=? WHERE subscription_id=?`;
  db.query(query, [user_email, plan_name, start_date, end_date, monthly_cost, status, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Updated' });
  });
});

// DELETE
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM subscription WHERE subscription_id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Deleted' });
  });
});

module.exports = router;
