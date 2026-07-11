const tableData = [
    // 1. Sıra - 4 masa
    { id: 1, number: 'M1', status: 'empty', capacity: 4, detail: '' },
    { id: 2, number: 'M2', status: 'occupied', capacity: 2, detail: 'Ahmet Y. - 2 kişi' },
    { id: 3, number: 'M3', status: 'reserved', capacity: 6, detail: 'Ayşe K. - 19:30' },
    { id: 4, number: 'M4', status: 'empty', capacity: 4, detail: '' },
    
    // 2. Sıra - 4 masa
    { id: 5, number: 'M5', status: 'occupied', capacity: 2, detail: 'Mehmet D. - 3 kişi' },
    { id: 6, number: 'M6', status: 'cleaning', capacity: 4, detail: 'Temizlik yapılıyor' },
    { id: 7, number: 'M7', status: 'reserved', capacity: 8, detail: 'Can A. - 20:00' },
    { id: 8, number: 'M8', status: 'empty', capacity: 2, detail: '' },
    
    // 3. Sıra - 4 masa
    { id: 9, number: 'M9', status: 'occupied', capacity: 4, detail: 'Zeynep T. - 4 kişi' },
    { id: 10, number: 'M10', status: 'empty', capacity: 6, detail: '' },
    { id: 11, number: 'M11', status: 'occupied', capacity: 2, detail: 'Ali R. - 2 kişi' },
    { id: 12, number: 'M12', status: 'reserved', capacity: 4, detail: 'Selin Y. - 21:00' },
    
    // 4. Sıra - 4 masa
    { id: 13, number: 'M13', status: 'empty', capacity: 8, detail: '' },
    { id: 14, number: 'M14', status: 'cleaning', capacity: 4, detail: 'Temizlik yapılıyor' },
    { id: 15, number: 'M15', status: 'occupied', capacity: 2, detail: 'Murat K. - 2 kişi' },
    { id: 16, number: 'M16', status: 'empty', capacity: 6, detail: '' },
    
    // 5. Sıra - 4 masa
    { id: 17, number: 'M17', status: 'occupied', capacity: 4, detail: 'Fatma T. - 4 kişi' },
    { id: 18, number: 'M18', status: 'reserved', capacity: 2, detail: 'Emre A. - 22:00' },
    { id: 19, number: 'M19', status: 'empty', capacity: 6, detail: '' },
    { id: 20, number: 'M20', status: 'cleaning', capacity: 4, detail: 'Temizlik yapılıyor' },
    
    // 6. Sıra - 3 masa (toplam 23 masa)
    { id: 21, number: 'M21', status: 'empty', capacity: 4, detail: '' },
    { id: 22, number: 'M22', status: 'occupied', capacity: 2, detail: 'Hakan S. - 2 kişi' },
    { id: 23, number: 'M23', status: 'reserved', capacity: 8, detail: 'Grup Rezervasyonu - 20:30' },
];


//  SAYFA YÜKLENDİĞİNDE

document.addEventListener('DOMContentLoaded', function() {
    
    // Tarih ve saati göster
    updateDateTime();
    setInterval(updateDateTime, 60000);

    // Hoş geldin mesajını özelleştir
    customizeWelcome();

    // Çıkış butonu
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }

    // Menü öğelerine tıklama
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
            this.classList.add('active');
            const menuText = this.textContent.trim();
            console.log('Menü seçildi:', menuText);
        });
    });

    // MASA HARİTASINI OLUŞTUR 
    renderTables(tableData);
    updateSummaryStats();

    // Demo: Dashboard verilerini güncelle
    fetchDashboardData();
});


//  TARİH VE SAAT

function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const dateString = now.toLocaleDateString('tr-TR', options);
    const timeString = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    
    const dateTimeEl = document.getElementById('currentDateTime');
    if (dateTimeEl) {
        dateTimeEl.textContent = `🕐 ${dateString} - ${timeString}`;
    }
}


//  HOŞ GELDİN MESAJI

function customizeWelcome() {
    const hour = new Date().getHours();
    let greeting = 'İyi Günler';
    
    if (hour < 12) greeting = 'Günaydın';
    else if (hour < 18) greeting = 'İyi Günler';
    else greeting = 'İyi Akşamlar';
    
    const welcomeP = document.querySelector('.welcome p');
    if (welcomeP) {
        const currentText = welcomeP.textContent;
        welcomeP.textContent = `${greeting}! ${currentText}`;
    }
}


//  ÇIKIŞ YAP

function logout() {
    if (confirm('Çıkış yapmak istediğinize emin misiniz?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    }
}


//  HIZLI İŞLEM BUTONLARI

function createOrder() {
    alert('📝 Yeni sipariş oluşturma sayfasına yönlendiriliyorsunuz...');
}

function addProduct() {
    alert('🍽️ Ürün ekleme sayfasına yönlendiriliyorsunuz...');
}

function addCustomer() {
    alert('👤 Müşteri kaydetme sayfasına yönlendiriliyorsunuz...');
}

function viewReports() {
    alert('📊 Raporlar sayfasına yönlendiriliyorsunuz...');
}


//  MASA HARİTASI FONKSİYONLARI

function renderTables(tables) {
    const grid = document.getElementById('tableGrid');
    if (!grid) return;

    grid.innerHTML = tables.map(table => {
        let icon = 'fa-chair';
        let statusText = 'Boş';
        
        switch(table.status) {
            case 'empty':
                icon = 'fa-chair';
                statusText = 'Boş';
                break;
            case 'occupied':
                icon = 'fa-users';
                statusText = 'Dolu';
                break;
            case 'reserved':
                icon = 'fa-clock';
                statusText = 'Rezerve';
                break;
            case 'cleaning':
                icon = 'fa-broom';
                statusText = 'Temizlik';
                break;
        }

        const detailHtml = table.detail ? 
            `<div class="table-detail">${table.detail}</div>` : '';

        return `
            <div class="table-card status-${table.status}" 
                 data-table-id="${table.id}"
                 onclick="tableClick(${table.id})">
                <div class="table-icon">
                    <i class="fas ${icon}"></i>
                </div>
                <div class="table-number">${table.number}</div>
                <div class="table-status">${statusText}</div>
                ${detailHtml}
            </div>
        `;
    }).join('');
}

function tableClick(tableId) {
    const table = tableData.find(t => t.id === tableId);
    if (!table) return;

    const statusEmoji = {
        'empty': '🟢',
        'occupied': '🔴',
        'reserved': '🟡',
        'cleaning': '🔵'
    };

    const statusText = {
        'empty': 'Boş',
        'occupied': 'Dolu',
        'reserved': 'Rezerve',
        'cleaning': 'Temizlik'
    };

    let message = `📋 Masa ${table.number}\n`;
    message += `Durum: ${statusEmoji[table.status]} ${statusText[table.status]}\n`;
    message += `Kapasite: ${table.capacity} kişi\n`;
    
    if (table.detail) {
        message += `Detay: ${table.detail}`;
    }

    alert(message);
}

function updateTableStatus(tableId, newStatus) {
    const table = tableData.find(t => t.id === tableId);
    if (table) {
        table.status = newStatus;
        renderTables(tableData);
        updateSummaryStats();
        showNotification(`Masa ${table.number} durumu güncellendi: ${newStatus}`, 'success');
    }
}

function updateSummaryStats() {
    const total = tableData.length;
    const occupied = tableData.filter(t => t.status === 'occupied').length;
    const reserved = tableData.filter(t => t.status === 'reserved').length;
    const empty = tableData.filter(t => t.status === 'empty').length;
    const cleaning = tableData.filter(t => t.status === 'cleaning').length;

    const tablesEl = document.getElementById('occupiedTables');
    if (tablesEl) {
        tablesEl.textContent = `${occupied}/${total}`;
    }

    console.log(`📊 Masa Özeti: Dolu: ${occupied}, Rezerve: ${reserved}, Boş: ${empty}, Temizlik: ${cleaning}`);
}


//  DASHBOARD VERİLERİNİ GETİR

function fetchDashboardData() {
    console.log('📊 Dashboard verileri yükleniyor...');
    
    const data = {
        todaySales: '2.450 TL',
        newCustomers: 12,
        activeOrders: 8,
        occupiedTables: '14/20',
        activities: [
            { text: 'Sipariş #1234 tamamlandı', time: '17:32' },
            { text: 'Yeni müşteri kaydedildi (Ayşe K.)', time: '17:30' },
            { text: 'Ürün "Tepsi Kebap" eklendi', time: '17:28' },
            { text: 'Sipariş #1232 iptal edildi', time: '17:15' }
        ],
        tasks: [
            { text: 'Siparişleri onayla', status: 'pending' },
            { text: 'Stokları kontrol et', status: 'pending' },
            { text: 'Müşteri e-postalarına cevap ver', status: 'done' },
            { text: 'Gün sonu raporunu hazırla', status: 'pending' }
        ]
    };
    
    updateDashboard(data);
}

function updateDashboard(data) {
    const salesEl = document.getElementById('todaySales');
    const customersEl = document.getElementById('newCustomers');
    const ordersEl = document.getElementById('activeOrders');
    const tablesEl = document.getElementById('occupiedTables');
    
    if (salesEl) salesEl.textContent = data.todaySales;
    if (customersEl) customersEl.textContent = data.newCustomers;
    if (ordersEl) ordersEl.textContent = data.activeOrders;
    if (tablesEl) tablesEl.textContent = data.occupiedTables;
    
    const activityList = document.getElementById('activityList');
    if (activityList && data.activities) {
        activityList.innerHTML = data.activities.map(activity => `
            <div class="activity-item">
                <span>${activity.text}</span>
                <span class="time">${activity.time}</span>
            </div>
        `).join('');
    }
    
    const taskList = document.getElementById('taskList');
    if (taskList && data.tasks) {
        taskList.innerHTML = data.tasks.map(task => `
            <div class="task-item">
                <span class="dot ${task.status}"></span>
                <span>${task.text}</span>
            </div>
        `).join('');
    }
}


//  BİLDİRİM SİSTEMİ

function showNotification(message, type = 'info') {
    const colors = {
        info: '#c9a86c',
        success: '#2e7d5e',
        error: '#b33c3c',
        warning: '#e8a838'
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 25px;
        border-radius: 12px;
        font-weight: 500;
        box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        max-width: 350px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Animasyon için CSS ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);