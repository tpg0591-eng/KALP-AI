
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'KALP AI Server is running',
    app: 'KALP AI Editor',
    version: '1.0.0'
  });
});

// API Home
app.get('/api', (req, res) => {
  res.json({
    app: 'KALP AI Editor',
    status: 'Online',
    features: [
      'Video Editor',
      'AI Video',
      'AI Image',
      'AI Voice',
      'Text to Speech',
      'Auto Captions'
    ]
  });
});

// Save Project API
app.post('/api/projects', (req, res) => {
  const { projectName, projectData } = req.body;

  if (!projectName) {
    return res.status(400).json({
      success: false,
      message: 'Project name is required'
    });
  }

  // Temporary response.
  // Database storage will be added later.
  res.json({
    success: true,
    message: 'Project data received',
    projectName,
    projectData: projectData || {}
  });
});

// Serve Website
const distPath = path.join(__dirname, 'dist');

app.use(express.static(distPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`KALP AI Server running on port ${PORT}`);
});
