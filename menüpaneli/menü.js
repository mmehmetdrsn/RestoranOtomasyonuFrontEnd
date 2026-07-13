const productData = {
  kunefe: {
    title: 'Künefe',
    desc: 'Peynirli, şerbetli geleneksel tatlı. Üzeri antep fıstığı ile süslenir.',
    prep: '15 dk',
    price: '90 ₺',
    rating: '4.8',
    popularity: '⭐ En çok tercih edilen',
    service: 'Yanında kaymak ile servis edilir.',
    drink: 'Türk Kahvesi, Ayran',
    note: 'Sipariş üzerine taze hazırlanır.',
    wait: '12-15 dakika',
    allergens: 'Gluten, Süt'
  },
  sutlac: {
    title: 'Sütlaç',
    desc: 'Fırında karamelize edilmiş, vanilyalı geleneksel sütlaç.',
    prep: '25 dk',
    price: '60 ₺',
    rating: '4.6',
    popularity: '🔥 En çok tercih edilen',
    service: 'Tarçın ile servis edilir.',
    drink: 'Sade Kahve, Çay',
    note: 'Fırınlanma süresi önemlidir.',
    wait: '20-25 dakika',
    allergens: 'Süt'
  },
  baklava: {
    title: 'Baklava (porsiyon)',
    desc: 'Antep fıstıklı, şerbetli özel baklava dilimi.',
    prep: '10 dk',
    price: '110 ₺',
    rating: '4.9',
    popularity: '👑 En çok tercih edilen',
    service: 'Kaymak veya dondurma ile servis edilir.',
    drink: 'Türk Kahvesi, Şerbet',
    note: 'Günlük taze yapılır.',
    wait: '8-10 dakika',
    allergens: 'Gluten, Fındık'
  },
  kazandibi: {
    title: 'Kazandibi',
    desc: 'Tavuk göğsü kıvamında, hafif yanık karamel aromalı.',
    prep: '20 dk',
    price: '65 ₺',
    rating: '4.5',
    popularity: '👍 Beğenilen',
    service: 'Soğuk servis edilir.',
    drink: 'Sade Kahve, Çay',
    note: 'Karamelize üst kısmıyla bilinir.',
    wait: '15-20 dakika',
    allergens: 'Süt'
  },
  katmer: {
    title: 'Katmer',
    desc: 'Kat kat açılmış hamur, antep fıstığı ve kaymak ile servis edilir.',
    prep: '18 dk',
    price: '120 ₺',
    rating: '4.7',
    popularity: '⭐ Çok beğenilen',
    service: 'Kaymak ve bal ile servis edilir.',
    drink: 'Türk Kahvesi, Ayran',
    note: 'Fıstık miktarı ayarlanabilir.',
    wait: '15-18 dakika',
    allergens: 'Gluten, Süt'
  },
  profiterol: {
    title: 'Profiterol',
    desc: 'Çikolata soslu, kremalı profiterol topları.',
    prep: '20 dk',
    price: '85 ₺',
    rating: '4.4',
    popularity: '🍫 Özel tercih',
    service: 'Çikolata sosu ile birlikte servis edilir.',
    drink: 'Sade Kahve, Soğuk Süt',
    note: 'Sipariş üzerine yapılır.',
    wait: '18-20 dakika',
    allergens: 'Gluten, Süt, Yumurta'
  }
};

// DOM Elements
const title = document.getElementById('detailTitle');
const desc = document.getElementById('detailDesc');
const prep = document.getElementById('detailPrep');
const price = document.getElementById('detailPrice');
const rating = document.getElementById('detailRating');
const popularity = document.getElementById('detailPopularity');
const service = document.getElementById('detailService');
const drink = document.getElementById('detailDrink');
const note = document.getElementById('detailNote');
const wait = document.getElementById('detailWait');
const allergens = document.getElementById('detailAllergens');
const detailBadge = document.querySelector('.detail-badge');

// Product click
document.querySelectorAll('.product').forEach(el => {
  el.addEventListener('click', function() {
    const key = this.dataset.key;
    const data = productData[key];
    if (!data) return;

    title.textContent = data.title;
    desc.textContent = data.desc;
    prep.textContent = data.prep;
    price.textContent = data.price;
    rating.textContent = data.rating;
    popularity.textContent = data.popularity;
    service.textContent = data.service;
    drink.textContent = data.drink;
    note.textContent = data.note;
    wait.textContent = data.wait;
    allergens.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${data.allergens}`;
  });
});

// Category click
document.querySelectorAll('.cat').forEach(cat => {
  cat.addEventListener('click', function() {
    document.querySelectorAll('.cat').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
  });
});

// Edit button
document.getElementById('editBtn').addEventListener('click', () => {
  alert('📝 Ürün düzenleme paneli açılıyor…');
});

// Toggle button
document.getElementById('toggleBtn').addEventListener('click', function() {
  const badge = document.querySelector('.detail-badge');
  if (badge.textContent.includes('Aktif')) {
    badge.innerHTML = '<i class="fas fa-eye-slash"></i> Gizli';
    badge.style.background = '#fce4e4';
    badge.style.color = '#c62828';
    this.innerHTML = '<i class="fas fa-eye"></i> Göster';
  } else {
    badge.innerHTML = '<i class="fas fa-check-circle"></i> Aktif';
    badge.style.background = '#e8f5e9';
    badge.style.color = '#2e7d32';
    this.innerHTML = '<i class="fas fa-eye"></i> Gizle';
  }
});

// Delete button
document.getElementById('deleteBtn').addEventListener('click', () => {
  if (confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
    alert('🗑️ Ürün silindi!');
  }
});