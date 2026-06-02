// =============================================
// server.js - Ana Express Sunucusu
// =============================================

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'db.json');

// ── Middleware ─────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Yardımcı Fonksiyonlar ──────────────────────

// db.json'ı okur ve parse eder
function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

// db.json'a yazar
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// ── API Rotaları ───────────────────────────────

// GET /products → Tüm ürünleri getir
app.get('/products', (req, res) => {
  try {
    const db = readDB();
    res.json({ success: true, products: db.products });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ürünler okunamadı.' });
  }
});

// POST /add-product → Yeni ürün ekle
app.post('/add-product', (req, res) => {
  try {
    const { name, price, image, category } = req.body;

    // Basit doğrulama
    if (!name || !price) {
      return res.status(400).json({ success: false, message: 'İsim ve fiyat zorunludur.' });
    }

    const db = readDB();

    // Yeni ürün objesi oluştur
    const newProduct = {
      id: db.nextId,
      name: name.trim(),
      price: parseFloat(price),
      image: image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
      category: category || 'Genel'
    };

    db.products.push(newProduct);
    db.nextId += 1;

    writeDB(db);
    res.json({ success: true, product: newProduct, message: 'Ürün eklendi.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ürün eklenemedi.' });
  }
});

// DELETE /delete-product/:id → Ürün sil
app.delete('/delete-product/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const db = readDB();

    const index = db.products.findIndex(p => p.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Ürün bulunamadı.' });
    }

    db.products.splice(index, 1);
    writeDB(db);

    res.json({ success: true, message: 'Ürün silindi.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ürün silinemedi.' });
  }
});

// ── Sayfa Yönlendirmeleri ──────────────────────

// Ana sayfa
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Admin sayfası
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin', 'index.html'));
});

// ── Sunucuyu Başlat ────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🛒 E-Ticaret Uygulaması Çalışıyor!`);
  console.log(`📦 Mağaza:  http://localhost:${PORT}`);
  console.log(`🔧 Admin:   http://localhost:${PORT}/admin`);
  console.log(`\n[Durdurmak için CTRL+C]\n`);
});
