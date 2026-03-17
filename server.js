<<<<<<< HEAD
const express = require('express');
const path = require('path');
const app = express();

// Konfigurasi port
const PORT = process.env.PORT || 3000;

// Middleware untuk serve static files
app.use(express.static(path.join(__dirname)));

// Middleware untuk parsing form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/**
 * Route untuk Sign In page
 */
app.get('/signin', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign In.html'));
});

app.get('/sign-in', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign In.html'));
});

/**
 * Route untuk Sign Up page
 */
app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign Up.html'));
});

app.get('/sign-up', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign Up.html'));
});

/**
 * Default route - redirect ke Sign In
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign In.html'));
});

/**
 * Endpoint untuk form submission Sign In
 */
app.post('/api/signin', (req, res) => {
  const { email, password, remember } = req.body;
  
  // Validasi input
  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email dan Password harus diisi' 
    });
  }

  // TODO: Tambahkan logika authentication di sini
  console.log('Sign In attempt:', { email, remember });
  
  res.json({ 
    success: true, 
    message: 'Sign in berhasil (endpoint demo)',
    data: { email, remember }
  });
});

/**
 * Endpoint untuk form submission Sign Up
 */
app.post('/api/signup', (req, res) => {
  const { firstname, lastname, email, password } = req.body;
  
  // Validasi input
  if (!firstname || !lastname || !email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Semua field harus diisi' 
    });
  }

  // TODO: Tambahkan logika registrasi di sini
  console.log('Sign Up attempt:', { firstname, lastname, email });
  
  res.json({ 
    success: true, 
    message: 'Sign up berhasil (endpoint demo)',
    data: { firstname, lastname, email }
  });
});

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Halaman tidak ditemukan' 
  });
});

/**
 * Error handler
 */
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    success: false, 
    message: 'Terjadi kesalahan pada server' 
  });
});

/**
 * Jalankan server
 */
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   STABLE Authentication Server         ║
║   Running on http://localhost:${PORT}          ║
║                                        ║
║   Routes:                              ║
║   GET  /               → Sign In        ║
║   GET  /signin         → Sign In        ║
║   GET  /signup         → Sign Up        ║
║   POST /api/signin     → Auth Sign In   ║
║   POST /api/signup     → Auth Sign Up   ║
╚════════════════════════════════════════╝
  `);
});

module.exports = app;
=======
const express = require('express');
const path = require('path');
const app = express();

// Konfigurasi port
const PORT = process.env.PORT || 3000;

// Middleware untuk serve static files
app.use(express.static(path.join(__dirname)));

// Middleware untuk parsing form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/**
 * Route untuk Sign In page
 */
app.get('/signin', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign In.html'));
});

app.get('/sign-in', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign In.html'));
});

/**
 * Route untuk Sign Up page
 */
app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign Up.html'));
});

app.get('/sign-up', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign Up.html'));
});

/**
 * Default route - redirect ke Sign In
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Sign In.html'));
});

/**
 * Endpoint untuk form submission Sign In
 */
app.post('/api/signin', (req, res) => {
  const { email, password, remember } = req.body;
  
  // Validasi input
  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email dan Password harus diisi' 
    });
  }

  // TODO: Tambahkan logika authentication di sini
  console.log('Sign In attempt:', { email, remember });
  
  res.json({ 
    success: true, 
    message: 'Sign in berhasil (endpoint demo)',
    data: { email, remember }
  });
});

/**
 * Endpoint untuk form submission Sign Up
 */
app.post('/api/signup', (req, res) => {
  const { firstname, lastname, email, password } = req.body;
  
  // Validasi input
  if (!firstname || !lastname || !email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Semua field harus diisi' 
    });
  }

  // TODO: Tambahkan logika registrasi di sini
  console.log('Sign Up attempt:', { firstname, lastname, email });
  
  res.json({ 
    success: true, 
    message: 'Sign up berhasil (endpoint demo)',
    data: { firstname, lastname, email }
  });
});

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Halaman tidak ditemukan' 
  });
});

/**
 * Error handler
 */
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    success: false, 
    message: 'Terjadi kesalahan pada server' 
  });
});

/**
 * Jalankan server
 */
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   STABLE Authentication Server         ║
║   Running on http://localhost:${PORT}          ║
║                                        ║
║   Routes:                              ║
║   GET  /               → Sign In        ║
║   GET  /signin         → Sign In        ║
║   GET  /signup         → Sign Up        ║
║   POST /api/signin     → Auth Sign In   ║
║   POST /api/signup     → Auth Sign Up   ║
╚════════════════════════════════════════╝
  `);
});

module.exports = app;
>>>>>>> ce52371b09e2f5dde4ff78b2ffee32b7e6e3ea40
