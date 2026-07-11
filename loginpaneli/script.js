document.addEventListener('DOMContentLoaded', function() {

    //  ELEMENTLERİ SEÇ 
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberCheck = document.getElementById('rememberMe');
    const messageBox = document.getElementById('messageBox');
    const roleButtons = document.querySelectorAll('.role');

    //  ROL BUTONLARINA TIKLAMA 
    roleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Tüm butonlardan 'active' sınıfını kaldır
            roleButtons.forEach(b => b.classList.remove('active'));
            // Tıklanan butona 'active' ekle
            this.classList.add('active');

            // Role göre email ve şifreyi doldur
            const role = this.dataset.role;
            if (role === 'admin') {
                emailInput.value = 'admin@restoran.com';
                passwordInput.value = 'admin123';
            } else if (role === 'waiter') {
                emailInput.value = 'garson@restoran.com';
                passwordInput.value = 'garson123';
            } else if (role === 'cashier') {
                emailInput.value = 'kasiyer@restoran.com';
                passwordInput.value = 'kasiyer123';
            }

            // Mesaj kutusunu gizle
            messageBox.style.display = 'none';
            messageBox.className = 'message';
        });
    });

    // FORM GÖNDERİMİ 
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // VALİDASYON (Doğrulama) 
        if (!email || !password) {
            showMessage('Lütfen e-posta ve şifrenizi girin.', 'error');
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            showMessage('Geçerli bir e-posta adresi girin.', 'error');
            return;
        }

        if (password.length < 4) {
            showMessage('Şifre en az 4 karakter olmalıdır.', 'error');
            return;
        }

        // ===== BAŞARILI GİRİŞ =====
        showMessage('✅ Giriş başarılı! Hoş geldiniz.', '');

        // Konsola bilgileri yaz (daha sonra backend'e gönderilecek)
        console.log('Giriş bilgileri:', { 
            email, 
            password, 
            remember: rememberCheck.checked 
        });

        
         window.location.href = 'dashboard.html';
    });

    // MESAJ GÖSTERME FONKSİYONU
    function showMessage(text, type) {
        messageBox.textContent = text;
        messageBox.className = 'message';
        if (type === 'error') {
            messageBox.classList.add('error');
        }
        messageBox.style.display = 'block';

        // 5 saniye sonra mesajı gizle
        clearTimeout(window.msgTimeout);
        window.msgTimeout = setTimeout(() => {
            messageBox.style.display = 'none';
            messageBox.className = 'message';
        }, 5000);
    }

});