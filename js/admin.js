// =============================================
// ADMIN.JS - Admin Paneli İşlemleri
// =============================================

document.addEventListener('DOMContentLoaded', function() {

    // =============================================
    // 1. KULLANICI BİLGİLERİNİ GÖSTER
    // =============================================
    const user = Auth.getUser();
    if (user) {
        const nameEl = document.querySelector('.profile .name');
        const roleEl = document.querySelector('.profile .role');
        const avatarEl = document.querySelector('.profile .avatar');
        
        if (nameEl) nameEl.textContent = user.name || 'Admin';
        if (roleEl) roleEl.textContent = 'Yönetici';
        if (avatarEl) avatarEl.textContent = (user.name || 'A')[0].toUpperCase();
    }

    // =============================================
    // 2. MENU İTEMS - AKTİF SAYFA İŞARETLEME
    // =============================================
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.menu-item').forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage) {
            item.classList.add('active');
        }
    });

    // =============================================
    // 3. ÇIKIŞ YAP
    // =============================================
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Çıkış yapmak istediğinize emin misiniz?')) {
                Auth.logout();
            }
        });
    }

    // =============================================
    // 4. SAAT GÖSTER
    // =============================================
    function updateClock() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        const clockEl = document.getElementById('clock');
        if (clockEl) {
            clockEl.textContent = now.toLocaleDateString('tr-TR', options);
        }
    }
    updateClock();
    setInterval(updateClock, 60000);

    // =============================================
    // 5. TOAST BİLDİRİM
    // =============================================
    function showToast(message, type = 'success') {
        const colors = {
            success: '#2ecc71',
            error: '#e74c3c',
            warning: '#f39c12',
            info: '#3498db'
        };

        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 14px 24px;
            background: ${colors[type] || colors.success};
            color: #fff;
            border-radius: 12px;
            font-family: 'Segoe UI', sans-serif;
            font-size: 14px;
            font-weight: 500;
            z-index: 9999;
            box-shadow: 0 8px 30px rgba(0,0,0,0.15);
            animation: slideIn 0.3s ease;
            max-width: 400px;
        `;
        toast.textContent = message;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // =============================================
    // 6. ÖRNEK VERİLER (Dashboard için)
    // =============================================
    // İstatistik kartlarına animasyon ekle
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.textContent.replace(/[^0-9]/g, ''));
        if (target && !isNaN(target)) {
            let current = 0;
            const increment = Math.ceil(target / 40);
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = current + (el.textContent.includes('₺') ? '₺' : '');
            }, 30);
        }
    });

    // =============================================
    // 7. ARAMA FONKSİYONU
    // =============================================
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    showToast('🔍 "' + query + '" için arama yapılıyor...', 'info');
                }
            }
        });
    }

    console.log('✅ Admin paneli başarıyla yüklendi!');
    console.log('👤 Kullanıcı:', user);

});

// =============================================
// 8. TOAST ANİMASYONLARI
// =============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);