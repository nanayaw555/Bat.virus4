require('dotenv').config();
const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
const fetch = require('node-fetch');
const WebSocket = require('ws');

const app = express();

// MongoDB Atlas Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('🔥 MongoDB Connected'))
  .catch(err => console.error('💀 DB Failed:', err));

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static & Body Parsing
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'darkempire666socketstream',
  resave: false,
  saveUninitialized: false,
}));

// Dynamic Routes
app.use('/', require('./routes/public'));
app.use('/admin', require('./routes/admin'));

// 404 Catch All
app.use((req, res) => {
  res.status(404).send('<h1 style="color:red">💀 PAGE NOT FOUND — BUT YOUR DATA IS MINE</h1>');
});

const PORT = process.env.PORT || 10000;
const server = app.listen(PORT, () => {
  console.log(`🚀 Phishing Empire Live: http://localhost:${PORT}`);
});

// WebSocket for LIVE Victim Counter (shown on site)
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'count', value: Math.floor(Math.random() * 99) + 203 }));
  setInterval(() => {
    const fakeCount = Math.floor(Math.random() * 5) + 200;
    ws.send(JSON.stringify({ type: 'count', value: fakeCount }));
  }, 8000);
});

// Broadcast new player drops
setInterval(() => {
  const players = ['Haaland 110', 'Ronaldo Prime', 'Messi 100', 'Neymar+ 99'];
  const drop = players[Math.floor(Math.random() * players.length)];
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({ type: 'drop', player: drop }));
    }
  });
}, 30000);
