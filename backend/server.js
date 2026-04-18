const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Database connection (XAMPP Default)
const db = mysql.createConnection({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '',
  database: 'beautify petals_db'
});

db.connect((err) => {
  if (err) {
    console.error('⚠️ Error connecting to MySQL database:', err.message);
    return;
  }
  console.log('✅ Task 7 Backend: Connected to MySQL database.');
});

// --- TASK 7 ENDPOINTS (Social Profile) ---
app.get('/profile', (req, res) => {
  const query = 'SELECT * FROM users WHERE id = 1';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results[0]);
  });
});

app.put('/profile', (req, res) => {
  const { name, bio } = req.body;
  const query = 'UPDATE users SET name = ?, bio = ? WHERE id = 1';
  db.query(query, [name, bio], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

app.get('/profile/posts', (req, res) => {
  const query = 'SELECT * FROM posts ORDER BY created_at DESC';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.listen(port, () => {
  console.log(`🚀 Task 7 Server running on http://localhost:${port}`);
});
