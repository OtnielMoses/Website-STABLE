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

// Middleware untuk session (simulasi login)
const session = require('express-session');
app.use(session({
  secret: 'stable-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Set ke true jika menggunakan HTTPS
}));

/**
 * Route untuk halaman landing (non-login)
 */
app.get('/', (req, res) => {
  // Jika sudah login, redirect ke LPLOG
  if (req.session.user) {
    res.redirect('/dashboard');
  } else {
    res.sendFile(path.join(__dirname, 'LPnonLOG.html'));
  }
});

/**
 * Route untuk halaman landing (login)
 */
app.get('/dashboard', (req, res) => {
  // Cek apakah user sudah login
  if (req.session.user) {
    res.sendFile(path.join(__dirname, 'LPLOG.html'));
  } else {
    res.redirect('/signin');
  }
});

/**
 * Route untuk Sign In page
 */
app.get('/signin', (req, res) => {
  // Jika sudah login, redirect ke dashboard
  if (req.session.user) {
    res.redirect('/dashboard');
  } else {
    res.sendFile(path.join(__dirname, 'Sign In.html'));
  }
});

app.get('/sign-in', (req, res) => {
  res.redirect('/signin');
});

/**
 * Route untuk Sign Up page
 */
app.get('/signup', (req, res) => {
  // Jika sudah login, redirect ke dashboard
  if (req.session.user) {
    res.redirect('/dashboard');
  } else {
    res.sendFile(path.join(__dirname, 'Sign Up.html'));
  }
});

app.get('/sign-up', (req, res) => {
  res.redirect('/signup');
});

/**
 * Endpoint untuk form submission Sign In
 */
app.post('/api/signin', (req, res) => {
  const { username, password, remember } = req.body;
  
  // Validasi input
  if (!username || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email/Username dan Password harus diisi' 
    });
  }

  // TODO: Tambahkan logika authentication yang sebenarnya di sini
  // Untuk demo, kita terima semua login dengan validasi sederhana
  console.log('Sign In attempt:', { username, remember });
  
  // Simulasi login berhasil
  // Dalam implementasi nyata, ini harus memverifikasi kredensial dari database
  if (password.length >= 3) { // Syarat sederhana untuk demo
    // Set session user
    req.session.user = {
      username: username,
      loginTime: new Date().toISOString()
    };
    
    res.json({ 
      success: true, 
      message: 'Sign in berhasil',
      redirect: '/dashboard',
      data: { username, remember }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Username atau password salah'
    });
  }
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

  // Validasi email sederhana
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Format email tidak valid'
    });
  }

  // Validasi password minimal 6 karakter
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password minimal 6 karakter'
    });
  }

  // TODO: Tambahkan logika registrasi yang sebenarnya di sini
  // Simpan user ke database, hash password, dll.
  console.log('Sign Up attempt:', { firstname, lastname, email });
  
  res.json({ 
    success: true, 
    message: 'Akun berhasil dibuat! Silakan sign in.',
    redirect: '/signin',
    data: { firstname, lastname, email }
  });
});

/**
 * Endpoint untuk logout
 */
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: 'Gagal logout'
      });
    }
    
    res.json({
      success: true,
      message: 'Logout berhasil',
      redirect: '/'
    });
  });
});

app.get('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    res.redirect('/');
  });
});

/**
 * Endpoint untuk cek status login
 */
app.get('/api/status', (req, res) => {
  if (req.session.user) {
    res.json({
      loggedIn: true,
      user: req.session.user
    });
  } else {
    res.json({
      loggedIn: false
    });
  }
});

/**
 * 404 handler untuk API
 */
app.use('/api/*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'API endpoint tidak ditemukan' 
  });
});

/**
 * 404 handler untuk halaman
 */
app.use((req, res) => {
  // Cek apakah request menginginkan JSON
  if (req.accepts('html')) {
    res.status(404).sendFile(path.join(__dirname, 'LPnonLOG.html'));
  } else {
    res.status(404).json({ 
      success: false, 
      message: 'Halaman tidak ditemukan' 
    });
  }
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
╔══════════════════════════════════════════════════════════╗
║   STABLE Authentication Server                           ║
║   Running on http://localhost:${PORT}                              ║
║                                                          ║
║   Routes:                                                ║
║   GET  /                 → Landing Page (non-login)     ║
║   GET  /dashboard        → Landing Page (login)         ║
║   GET  /signin           → Sign In Page                 ║
║   GET  /signup           → Sign Up Page                 ║
║   POST /api/signin       → Auth Sign In                 ║
║   POST /api/signup       → Auth Sign Up                 ║
║   POST /api/logout       → Logout                       ║
║   GET  /api/status       → Check Login Status           ║
║                                                          ║
║   Flow:                                                  ║
║   LPnonLOG → Sign Up → Sign In → LPLOG                   ║
╚══════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;