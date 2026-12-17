// server.js
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

// 1. Inisialisasi Socket.IO Server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // Ganti dengan URL frontend React Anda
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// --- DATA DUMMY SERVER (Nanti diganti DB) ---
// Gunakan struktur data dokter yang sama seperti di React
let poliklinikData = require('./data-poliklinik'); 

// 2. Tentukan Endpoint API REST (Untuk data awal)
app.get('/api/poliklinik', (req, res) => {
  res.json(poliklinikData);
});

// 3. Socket.IO (Handle Koneksi Real-Time)
io.on('connection', (socket) => {
  console.log(`Pengguna tersambung: ${socket.id}`);

  // Contoh: Menerima pendaftaran baru dari frontend
  socket.on('newRegistration', (data) => {
    // Di sini Anda akan mengemas kini kuota di database,
    // tapi untuk demo, kita update di variabel poliklinikData.
    // ... Logika Update Kuota ...
    
    // Setelah kuota diupdate, kirim pembaruan ke semua klien
    io.emit('quotaUpdate', poliklinikData);
  });

  socket.on('disconnect', () => {
    console.log('Pengguna terputus');
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));