const express = require('express');
const router = express.Router();
const { validateUser } = require('../middleware/validate');

// In-memory database (array)
let users = [
  { id: 1, name: 'Ali Hassan',  email: 'ali@example.com',  role: 'admin' },
  { id: 2, name: 'Sara Khan',   email: 'sara@example.com', role: 'user'  },
];
let nextId = 3;

// GET /api/users — sare users lao
router.get('/', (req, res) => {
  res.status(200).json({ success: true, count: users.length, data: users });
});

// GET /api/users/:id — ek user lao
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  res.status(200).json({ success: true, data: user });
});

// POST /api/users — naya user banao
router.post('/', validateUser, (req, res) => {
  const { name, email, role } = req.body;
  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ success: false, message: 'Email already exists' });
  }
  const newUser = { id: nextId++, name, email, role: role || 'user' };
  users.push(newUser);
  res.status(201).json({ success: true, data: newUser });
});

// DELETE /api/users/:id — user hatao
router.delete('/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  users.splice(idx, 1);
  res.status(204).send();
});

module.exports = router;