const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { spawn } = require('child_process');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

const upload = multer({ dest: 'uploads/' });

// Mock users
const users = [
  { id: 1, username: 'doctor1', password: '$2a$10$...', role: 'doctor' },
  { id: 2, username: 'patient1', password: '$2a$10$...', role: 'patient' }
];

const JWT_SECRET = 'sepsis-prediction-secret-key';

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Login
app.post('/api/auth/login', async (req, res) => {
  const { username, password, role } = req.body;
  const user = users.find(u => u.username === username && u.role === role);
  
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
  res.json({ token, role: user.role });
});

// ML Prediction endpoint
app.post('/api/predict', upload.single('csvFile'), (req, res) => {
  const pythonProcess = spawn('python', ['ml_model/sepsis_predictor.py', req.file.path]);
  
  let output = '';
  pythonProcess.stdout.on('data', (data) => {
    output += data.toString();
  });
  
  pythonProcess.on('close', (code) => {
    try {
      const result = JSON.parse(output);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Prediction failed' });
    }
  });
});

// Dashboard stats
app.get('/api/stats', authenticateToken, (req, res) => {
  res.json({
    highRisk: 12,
    mediumRisk: 25,
    lowRisk: 156,
    totalPatients: 193
  });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});