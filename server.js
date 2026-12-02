import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for Discord requests
app.post('/api/discord', async (req, res) => {
  try {
    const { endpoint, method = 'GET', token, body } = req.body;

    if (!token) {
      return res.status(400).json({ error: 'Token required' });
    }

    const response = await fetch(`https://discord.com/api/v9${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: token
      },
      ...(body && { body: JSON.stringify(body) })
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : null;

    if (!response.ok && response.status !== 204) {
      return res.status(response.status).json({
        error: data?.message || `Discord API error: ${response.status}`
      });
    }

    res.json(data || { success: true });
  } catch (error) {
    console.error('API error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 HypeDeck Web Server running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});
