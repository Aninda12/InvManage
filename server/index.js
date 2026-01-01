
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(require('cookie-parser')());

// Path to data
const dataPath = path.join(__dirname, '..', 'data', 'inventory.json');
const usersPath = path.join(__dirname, '..', 'data', 'users.json');

// Users helpers
function readUsers() {
  try {
    const data = fs.readFileSync(usersPath, 'utf8');
    return JSON.parse(data || '[]');
  } catch (error) {
    return [];
  }
}

function writeUsers(data) {
  fs.writeFileSync(usersPath, JSON.stringify(data, null, 2));
}

// Helper functions
function readInventory() {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeInventory(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// Sample routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Express server is running' });
});

app.get('/api/data', (req, res) => {
  res.json({ data: 'Sample data from Express server' });
});

// Inventory routes
app.get('/api/inventory', (req, res) => {
  const inventory = readInventory();
  const token = req.cookies && req.cookies[TOKEN_NAME];

  // If the request has an auth token, return only the items owned by that user
  if (token) {
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      const userItems = inventory.filter((item) => item.ownerId === payload.sub);
      return res.json(userItems);
    } catch (err) {
      // If token invalid, return empty list for safety
      return res.json([]);
    }
  }

  // No token - return an empty list (dashboard is auth-protected and will redirect to sign-in)
  res.json([]);
});

app.post('/api/inventory', (req, res) => {
  const body = req.body;
  const inventory = readInventory();

  // If authenticated, assign the item to the current user
  let ownerId = null;
  const token = req.cookies && req.cookies[TOKEN_NAME];
  if (token) {
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      ownerId = payload.sub;
    } catch (err) {
      ownerId = null;
    }
  }

  const newItem = {
    id: Date.now().toString(),
    ownerId,
    ...body,
    lastUpdated: new Date().toISOString(),
    status: body.quantity <= body.minStock ? 'low_stock' : 'active'
  };

  inventory.push(newItem);
  writeInventory(inventory);

  res.status(201).json(newItem);
});

// Alerts route
app.get('/api/alerts', (req, res) => {
  const inventory = readInventory();
  const token = req.cookies && req.cookies[TOKEN_NAME];

  // Filter to the authenticated user's items if token present
  let items = inventory;
  if (token) {
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      items = inventory.filter((item) => item.ownerId === payload.sub);
    } catch (err) {
      items = [];
    }
  } else {
    items = [];
  }

  const alerts = items.filter((item) => {
    return item.quantity <= item.minStock || item.damaged > 0;
  });
  res.json(alerts);
});

// Auth routes (file-based users + JWT cookie)
const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret_change_this';
const TOKEN_NAME = 'token';

function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  const users = readUsers();
  if (users.find((u) => u.email === email)) return res.status(409).json({ error: 'User already exists' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: Date.now().toString(), email, name: name || '', passwordHash };
  users.push(user);
  writeUsers(users);

  const token = signToken(user);
  res.cookie(TOKEN_NAME, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 7 * 24 * 60 * 60 * 1000 });

  return res.status(201).json({ id: user.id, email: user.email, name: user.name });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  const users = readUsers();
  const user = users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = signToken(user);
  res.cookie(TOKEN_NAME, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 7 * 24 * 60 * 60 * 1000 });

  return res.json({ id: user.id, email: user.email, name: user.name });
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie(TOKEN_NAME);
  res.status(204).end();
});

app.get('/api/auth/me', (req, res) => {
  const token = req.cookies && req.cookies[TOKEN_NAME];
  if (!token) return res.status(200).json({ user: null });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const users = readUsers();
    const user = users.find((u) => u.id === payload.sub);
    if (!user) return res.status(200).json({ user: null });
    return res.json({ user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    return res.status(200).json({ user: null });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Express server running on port ${PORT}`);
});
