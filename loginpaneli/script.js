document.addEventListener('DOMContentLoaded', function() {

    // =============================================
    //  ELEMENTLERİ SEÇ
    // =============================================
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberCheck = document.getElementById('rememberMe');
    const messageBox = document.getElementById('messageBox');

    // =============================================
    //  FORM GÖNDERİMİ
    // =============================================
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // ===== VALİDASYON (Doğrulama) =====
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

        // =============================================
        //  🔐 BACKEND'E GÖNDER (API ÇAĞRISI)
        //  Şimdilik test modunda, backend hazır olunca değişecek
        // =============================================

        // 📌 TEST KULLANICILARI (Backend hazır olana kadar)
        const users = {
            'admin@restoran.com': { 
                password: 'admin123', 
                role: 'admin', 
                name: 'Admin',
                redirect: 'admin-panel.html'
            },
            'garson@restoran.com': { 
                password: 'garson123', 
                role: 'waiter', 
                name: 'Garson',
                redirect: 'waiter-panel.html'
            },
            'kasiyer@restoran.com': { 
                password: 'kasiyer123', 
                role: 'cashier', 
                name: 'Kasiyer',
                redirect: 'cashier-panel.html'
            }
        };

        // Kullanıcı kontrolü
        if (users[email] && users[email].password === password) {
            const user = users[email];

            // ✅ Başarılı giriş mesajı
            showMessage('✅ Hoş geldiniz, ' + user.name + '! Yönlendiriliyorsunuz...', 'success');

            // Kullanıcı bilgilerini kaydet
            const userData = {
                email: email,
                role: user.role,
                name: user.name,
                redirect: user.redirect
            };

            // "Beni hatırla" seçeneğine göre kaydet
            if (rememberCheck.checked) {
                localStorage.setItem('user', JSON.stringify(userData));
                localStorage.setItem('token', 'fake-jwt-token-' + Date.now());
            } else {
                sessionStorage.setItem('user', JSON.stringify(userData));
                sessionStorage.setItem('token', 'fake-jwt-token-' + Date.now());
            }

            console.log('✅ Giriş başarılı:', userData);

            // 🚀 ROL'E GÖRE YÖNLENDİR
            setTimeout(function() {
                window.location.href = user.redirect;
            }, 1500);

        } else {
            // ❌ Hatalı giriş
            showMessage('❌ Hatalı e-posta veya şifre!', 'error');
        }

        // =============================================
        //  📡 GERÇEK BACKEND BAĞLANTISI (İLERİDE KULLANILACAK)
        // =============================================
        /*
        // Backend'e POST isteği gönder
        fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Başarılı giriş
                const user = data.user;
                showMessage('✅ Hoş geldiniz, ' + user.name + '!', 'success');

                // Token ve kullanıcı bilgilerini kaydet
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(user));

                // Role göre yönlendir
                const roleRedirects = {
                    'admin': 'admin-panel.html',
                    'waiter': 'waiter-panel.html',
                    'cashier': 'cashier-panel.html',
                    'manager': 'manager-panel.html'
                };
                
                setTimeout(function() {
                    window.location.href = roleRedirects[user.role] || 'index.html';
                }, 1500);

            } else {
                showMessage('❌ ' + data.message, 'error');
            }
        })
        .catch(error => {
            showMessage('❌ Sunucu ile bağlantı kurulamadı!', 'error');
            console.error('Login hatası:', error);
        });
        */
    });

    // =============================================
    //  MESAJ GÖSTERME FONKSİYONU
    // =============================================
    function showMessage(text, type) {
        messageBox.textContent = text;
        messageBox.className = 'message';
        
        if (type === 'error') {
            messageBox.classList.add('error');
        } else if (type === 'success') {
            messageBox.style.background = '#eaf4ea';
            messageBox.style.color = '#1d5a2b';
            messageBox.style.borderColor = '#b8d9b8';
        }
        
        messageBox.style.display = 'block';

        clearTimeout(window.msgTimeout);
        window.msgTimeout = setTimeout(() => {
            messageBox.style.display = 'none';
            messageBox.className = 'message';
        }, 5000);
    }

    // =============================================
    //  OTOMATİK GİRİŞ KONTROLÜ
    //  (Daha önce giriş yapmışsa direkt yönlendir)
    // =============================================
    const savedUser = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (savedUser) {
        try {
            const user = JSON.parse(savedUser);
            // Token kontrolü de eklenebilir
            if (user.redirect) {
                // Zaten giriş yapmış, direkt yönlendir
                window.location.href = user.redirect;
            }
        } catch (e) {
            console.log('Oturum bilgisi okunamadı');
        }
    }

});