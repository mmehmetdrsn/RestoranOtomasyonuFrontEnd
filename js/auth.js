// =============================================
// AUTH.JS - Yetkilendirme ve Oturum Yönetimi
// =============================================

const Auth = {
    // Kullanıcı bilgilerini getir
    getUser: function() {
        const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (userData) {
            try {
                return JSON.parse(userData);
            } catch (e) {
                return null;
            }
        }
        return null;
    },

    // Token'ı getir
    getToken: function() {
        return localStorage.getItem('token') || sessionStorage.getItem('token');
    },

    // Giriş yapmış mı?
    isLoggedIn: function() {
        return !!this.getToken() && !!this.getUser();
    },

    // Çıkış yap
    logout: function() {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        sessionStorage.removeItem('user');
        sessionStorage.removeItem('token');
        window.location.href = 'login.html';
    },

    // Rol kontrolü
    hasRole: function(role) {
        const user = this.getUser();
        return user && user.role === role;
    },

    // Admin mi?
    isAdmin: function() {
        return this.hasRole('admin');
    },

    // Sayfa yetki kontrolü
    requireAuth: function(redirectUrl = 'login.html') {
        if (!this.isLoggedIn()) {
            window.location.href = redirectUrl;
            return false;
        }
        return true;
    },

    // Admin yetkisi kontrolü
    requireAdmin: function(redirectUrl = 'login.html') {
        if (!this.isLoggedIn()) {
            window.location.href = redirectUrl;
            return false;
        }
        if (!this.isAdmin()) {
            alert('Bu sayfaya erişim yetkiniz yok!');
            window.location.href = 'waiter-panel.html';
            return false;
        }
        return true;
    },

    // Rol bazlı yönlendirme
    redirectByRole: function() {
        const user = this.getUser();
        if (!user) return;

        const roleRedirects = {
            'admin': 'admin-panel.html',
            'waiter': 'waiter-panel.html',
            'cashier': 'cashier-panel.html'
        };

        const currentPage = window.location.pathname.split('/').pop();
        const targetPage = roleRedirects[user.role] || 'index.html';

        if (currentPage !== targetPage && currentPage !== 'login.html') {
            window.location.href = targetPage;
        }
    }
};

// =============================================
// OTOMATİK YÖNLENDİRME
// (login hariç tüm sayfalarda çalışır)
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    // Login sayfası değilse yetki kontrolü yap
    if (currentPage !== 'login.html') {
        // Giriş yapılmamışsa login'e yönlendir
        if (!Auth.isLoggedIn()) {
            window.location.href = 'login.html';
            return;
        }
        
        // Admin sayfasında değilse ve admin değilse yönlendir
        if (currentPage === 'admin-panel.html' && !Auth.isAdmin()) {
            alert('Bu sayfaya erişim yetkiniz yok!');
            window.location.href = 'waiter-panel.html';
        }
    }
    
    // Login sayfasında zaten giriş yapmışsa yönlendir
    if (currentPage === 'login.html' && Auth.isLoggedIn()) {
        const user = Auth.getUser();
        const roleRedirects = {
            'admin': 'admin-panel.html',
            'waiter': 'waiter-panel.html',
            'cashier': 'cashier-panel.html'
        };
        window.location.href = roleRedirects[user.role] || 'index.html';
    }
});