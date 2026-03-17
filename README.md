<<<<<<< HEAD
# STABLE Authentication System

Sistem autentikasi dengan Sign In dan Sign Up pages untuk aplikasi STABLE.

## Requirements

- Node.js (v14 atau lebih tinggi)
- npm (biasanya sudah include dengan Node.js)

## Installation

1. Buka terminal/command prompt di folder `STABLE`

2. Install dependencies:
```bash
npm install
```

Ini akan menginstall Express.js dan dependencies lainnya.

## Menjalankan Server

```bash
npm start
```

atau

```bash
node server.js
```

Server akan berjalan di `http://localhost:3000`

## Routes

| Method | Path | Deskripsi |
|--------|------|-----------|
| GET | `/` | Redirect ke Sign In |
| GET | `/signin` | Tampilkan Sign In page |
| GET | `/sign-in` | Alias untuk `/signin` |
| GET | `/signup` | Tampilkan Sign Up page |
| GET | `/sign-up` | Alias untuk `/signup` |
| POST | `/api/signin` | Form submission Sign In (demo) |
| POST | `/api/signup` | Form submission Sign Up (demo) |

## Cara Mengakses

Setelah server running, buka browser dan akses:

- **Sign In Page**: http://localhost:3000 atau http://localhost:3000/signin
- **Sign Up Page**: http://localhost:3000/signup

## Navigasi Antar Page

Sistem navigasi menggunakan OOP JavaScript (class `AuthNavigationManager`):

- Klik "Create an account" di Sign In → ke Sign Up
- Klik "Sign in" di Sign Up → ke Sign In

## Struktur Project

```
STABLE/
├── Sign In.html        # Sign In page
├── Sign Up.html        # Sign Up page
├── styles.css          # CSS untuk kedua pages
├── navigation.js       # OOP Navigation Manager
├── server.js           # Express server
├── package.json        # Dependencies
└── README.md           # File ini
```

## Development

Untuk development dengan auto-reload, install nodemon:

```bash
npm install --save-dev nodemon
```

Kemudian update script di `package.json`:
```json
"dev": "nodemon server.js"
```

Jalankan dengan:
```bash
npm run dev
```

## Notes

- Endpoint `/api/signin` dan `/api/signup` saat ini adalah demo
- TODO: Tambahkan logika authentication yang sebenarnya
- CSS dan navigasi sudah berfungsi dengan baik
- Static files di-serve dari folder root

## Troubleshooting

**Port 3000 sudah digunakan?**
```bash
PORT=8000 npm start
```

**Module not found?**
```bash
npm install
```

**Halaman tidak muncul?**
- Pastikan semua file HTML, CSS, dan JS ada di folder STABLE
- Check console untuk error messages
=======
# STABLE Authentication System

Sistem autentikasi dengan Sign In dan Sign Up pages untuk aplikasi STABLE.

## Requirements

- Node.js (v14 atau lebih tinggi)
- npm (biasanya sudah include dengan Node.js)

## Installation

1. Buka terminal/command prompt di folder `STABLE`

2. Install dependencies:
```bash
npm install
```

Ini akan menginstall Express.js dan dependencies lainnya.

## Menjalankan Server

```bash
npm start
```

atau

```bash
node server.js
```

Server akan berjalan di `http://localhost:3000`

## Routes

| Method | Path | Deskripsi |
|--------|------|-----------|
| GET | `/` | Redirect ke Sign In |
| GET | `/signin` | Tampilkan Sign In page |
| GET | `/sign-in` | Alias untuk `/signin` |
| GET | `/signup` | Tampilkan Sign Up page |
| GET | `/sign-up` | Alias untuk `/signup` |
| POST | `/api/signin` | Form submission Sign In (demo) |
| POST | `/api/signup` | Form submission Sign Up (demo) |

## Cara Mengakses

Setelah server running, buka browser dan akses:

- **Sign In Page**: http://localhost:3000 atau http://localhost:3000/signin
- **Sign Up Page**: http://localhost:3000/signup

## Navigasi Antar Page

Sistem navigasi menggunakan OOP JavaScript (class `AuthNavigationManager`):

- Klik "Create an account" di Sign In → ke Sign Up
- Klik "Sign in" di Sign Up → ke Sign In

## Struktur Project

```
STABLE/
├── Sign In.html        # Sign In page
├── Sign Up.html        # Sign Up page
├── styles.css          # CSS untuk kedua pages
├── navigation.js       # OOP Navigation Manager
├── server.js           # Express server
├── package.json        # Dependencies
└── README.md           # File ini
```

## Development

Untuk development dengan auto-reload, install nodemon:

```bash
npm install --save-dev nodemon
```

Kemudian update script di `package.json`:
```json
"dev": "nodemon server.js"
```

Jalankan dengan:
```bash
npm run dev
```

## Notes

- Endpoint `/api/signin` dan `/api/signup` saat ini adalah demo
- TODO: Tambahkan logika authentication yang sebenarnya
- CSS dan navigasi sudah berfungsi dengan baik
- Static files di-serve dari folder root

## Troubleshooting

**Port 3000 sudah digunakan?**
```bash
PORT=8000 npm start
```

**Module not found?**
```bash
npm install
```

**Halaman tidak muncul?**
- Pastikan semua file HTML, CSS, dan JS ada di folder STABLE
- Check console untuk error messages
>>>>>>> ce52371b09e2f5dde4ff78b2ffee32b7e6e3ea40
