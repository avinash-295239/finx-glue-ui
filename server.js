const express = require('express');
const fetch = require('node-fetch');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 8080; // Backend runs on 8081, React on 8080

app.use(bodyParser.json());

// Serve static files from React build
app.use(express.static(path.join(__dirname, 'build')));

// Proxy endpoint for authentication
app.post('/api/auth', async (req, res) => {
  const { username, password } = req.body;
  // Hardcoded client credentials
  const client_id = 'Website';
  const client_secret = 'YLtGLHE1nqN9pEjeicIKRONYZvoOU1M4';
  const params = new URLSearchParams();
  params.append('client_id', client_id);
  params.append('username', username);
  params.append('password', password);
  params.append('client_secret', client_secret);
  params.append('grant_type', 'password');

  try {
    const response = await fetch('https://auth.fincuro.in/realms/ai-code-gen/protocol/openid-connect/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Auth server error' });
  }
});

// Serve React's index.html for any non-API route (SPA fallback)
app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
