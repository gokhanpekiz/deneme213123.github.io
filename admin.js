// =============================================
// admin.js - Admin Paneli JavaScript
// =============================================

// ── Sabitler ──────────────────────────────────
const ADMIN_PASSWORD = 'admin123';   // Basit şifre kontrolü

// ── DOM Referansları ───────────────────────────
const loginPage    = document.getElementById('loginPage');
const adminPage    = document.getElementById('adminPage');
const loginError   = document.getElementById('loginError');
const productList  = document.getElementById('productList');
const adminCount   = document.getElementById('adminCount');
const formMsg      = document.getElementById('formMsg');
const toastEl      = document.getElementById('adminToast');

// Form alanları
const fName     = document.getElementById('fName');
const fPrice    = document.getElementById('fPrice');
const fImage    = document.getElementById('fImage');
const fCategory = document.getElementById('fCategory');

// ── Sayfa Yüklendiğinde ────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Eğer oturum açıksa direkt paneli göster
  if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    showAdmin();
  }
});

// ── Giriş ─────────────────────────────────────
function doLogin() {
  const user = document.getElementById('fUser').value.trim();
  const pass = document.getElementById('fPass').value;

  if (user === 'admin' && pass === ADMIN_PASSWORD) {
    sessionStorage.setItem('adminLoggedIn', 'true');
    loginError.textContent = '';
    showAdmin();
  } else {
    loginError.textContent = '❌ Kullanıcı adı veya şifre hatalı.';
    document.getElementById('fPass').value = '';
  }
}

// Enter tuşuyla giriş
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && loginPage.style.display !== 'none') doLogin();
});

// ── Çıkış ─────────────────────────────────────
function doLogout() {
  sessionStorage.removeItem('adminLoggedIn');
  adminPage.classList.remove('visible');
  loginPage.style.display = 'flex';
  document.getElementById('fPass').value = '';
}

// ── Admin Panelini Göster ──────────────────────
function showAdmin() {
  loginPage.style.display = 'none';
  adminPage.classList.add('visible');
  loadProducts();
}

// ── API: Ürünleri Yükle ───────────────────────
async function loadProducts() {
  productList.innerHTML = `<div class="list-loading">Yükleniyor…</div>`;

  try {
    const res = await fetch('/products');
    const data = await res.json();

    renderAdminProducts(data.products);
    adminCount.textContent = `${data.products.length} ürün`;
  } catch {
    productList.innerHTML = `<div class="empty-list">Ürünler yüklenemedi.</div>`;
  }
}

// ── Ürünleri Admin Listesine Çiz ──────────────
function renderAdminProducts(list) {
  if (list.length === 0) {
    productList.innerHTML = `<div class="empty-list">Henüz ürün yok. İlk ürünü ekle!</div>`;
    return;
  }

  productList.innerHTML = '';
  list.forEach((p, i) => {
    const row = document.createElement('div');
    row.className = 'admin-product-row';
    row.style.animationDelay = `${i * 40}ms`;

    row.innerHTML = `
      <img class="admin-product-img"
           src="${p.image}"
           alt="${p.name}"
           onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80'">
      <div class="admin-product-info">
        <div class="admin-product-name">${p.name}</div>
        <div class="admin-product-meta">#${p.id} · ${p.category || 'Genel'}</div>
      </div>
      <span class="admin-product-price">${formatPrice(p.price)} TL</span>
      <button class="del-btn" onclick="deleteProduct(${p.id})" title="Sil">🗑</button>
    `;

    productList.appendChild(row);
  });
}

// ── API: Ürün Ekle ────────────────────────────
async function addProduct() {
  const name     = fName.value.trim();
  const price    = parseFloat(fPrice.value);
  const image    = fImage.value.trim();
  const category = fCategory.value;

  // İstemci tarafı doğrulama
  if (!name) return showFormMsg('İsim alanı boş olamaz.', 'err');
  if (!price || price <= 0) return showFormMsg('Geçerli bir fiyat girin.', 'err');

  const btn = document.querySelector('.submit-btn');
  btn.disabled = true;
  btn.textContent = 'Ekleniyor…';

  try {
    const res = await fetch('/add-product', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price, image, category })
    });

    const data = await res.json();

    if (data.success) {
      showFormMsg(`✓ "${name}" eklendi!`, 'ok');
      showToast(`✓ ${name} eklendi`, 'ok');
      clearForm();
      loadProducts();
    } else {
      showFormMsg(data.message || 'Hata oluştu.', 'err');
    }
  } catch {
    showFormMsg('Sunucuya bağlanılamadı.', 'err');
  } finally {
    btn.disabled = false;
    btn.textContent = '➕ Ürünü Ekle';
  }
}

// ── API: Ürün Sil ─────────────────────────────
async function deleteProduct(id) {
  if (!confirm('Bu ürünü silmek istediğinden emin misin?')) return;

  try {
    const res = await fetch(`/delete-product/${id}`, { method: 'DELETE' });
    const data = await res.json();

    if (data.success) {
      showToast('Ürün silindi', 'ok');
      loadProducts();
    } else {
      showToast(data.message || 'Silinemedi', 'err');
    }
  } catch {
    showToast('Sunucu hatası', 'err');
  }
}

// ── Yardımcılar ───────────────────────────────

function clearForm() {
  fName.value = '';
  fPrice.value = '';
  fImage.value = '';
  fCategory.value = 'Elektronik';
}

function showFormMsg(msg, type) {
  formMsg.textContent = msg;
  formMsg.className = `form-msg ${type}`;
  setTimeout(() => { formMsg.textContent = ''; formMsg.className = 'form-msg'; }, 3000);
}

function showToast(msg, type = '') {
  toastEl.textContent = msg;
  toastEl.className = `toast ${type}`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toastEl.classList.add('show'));
  });
  setTimeout(() => toastEl.classList.remove('show'), 2500);
}

function formatPrice(n) {
  return Number(n).toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
