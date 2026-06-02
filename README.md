# 🛒 VolkanStore – E-Ticaret Uygulaması

Modern, tam işlevsel küçük bir e-ticaret uygulaması.

---

## 📁 Dosya Yapısı

```
ecommerce/
├── server.js              ← Express sunucusu (API + statik dosya sunumu)
├── db.json                ← Ürün veritabanı (JSON)
├── package.json           ← Bağımlılıklar
│
└── public/
    ├── index.html         ← Mağaza ana sayfası
    ├── css/
    │   └── style.css      ← Mağaza stilleri
    ├── js/
    │   └── main.js        ← Mağaza JavaScript
    └── admin/
        ├── index.html     ← Admin paneli
        ├── admin.css      ← Admin stilleri
        └── admin.js       ← Admin JavaScript
```

---

## 🔌 API Endpointleri

| Method   | URL                       | Açıklama           |
|----------|---------------------------|--------------------|
| `GET`    | `/products`               | Tüm ürünleri getir |
| `POST`   | `/add-product`            | Ürün ekle          |
| `DELETE` | `/delete-product/:id`     | Ürün sil           |

---

## 🚀 Kurulum & Çalıştırma

### 1. Node.js'i yükle (yoksa)
https://nodejs.org adresinden LTS sürümünü indir ve kur.

### 2. Bağımlılıkları yükle
```bash
cd ecommerce
npm install
```

### 3. Sunucuyu başlat
```bash
node server.js
```
*(Geliştirme için: `npm run dev` – nodemon ile otomatik yeniden başlatır)*

### 4. Tarayıcıda aç
- **Mağaza:**  http://localhost:3000
- **Admin:**   http://localhost:3000/admin

---

## 🔐 Admin Girişi

| Alan            | Değer      |
|-----------------|------------|
| Kullanıcı Adı   | `admin`    |
| Şifre           | `admin123` |

---

## ✨ Özellikler

**Mağaza (Müşteri Tarafı)**
- Ürün listeleme ve kart görünümü
- Sepete ekle / çıkar / miktar güncelle
- Sepet localStorage'da kalıcı tutulur
- Toplam fiyat otomatik hesaplanır
- Ödeme simülasyonu

**Admin Paneli**
- Şifreli giriş (sessionStorage)
- Ürün ekleme (ad, fiyat, kategori, resim)
- Ürün silme
- Gerçek zamanlı liste güncelleme

**Teknik**
- Express.js REST API
- db.json kalıcı veri saklama
- Mobil uyumlu (responsive) tasarım
- Karanlık tema, modern UI
