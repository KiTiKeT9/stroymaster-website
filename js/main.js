/**
 * СтройМастер — JavaScript
 * Интерактивность сайта
 */

document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initPhoneMask();
    initFormValidation();
});

// Мобильное меню
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.textContent = nav.classList.contains('active') ? '✕' : '☰';
        });
        
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                menuToggle.textContent = '☰';
            });
        });
        
        // Закрытие меню при клике вне
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                nav.classList.remove('active');
                menuToggle.textContent = '☰';
            }
        });
    }
}

// Маска телефона
function initPhoneMask() {
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener('input', function(e) {
            let v = e.target.value.replace(/\D/g, '');
            if (v.length > 0) {
                if (v[0] === '7' || v[0] === '8') v = v.substring(1);
                let f = '+7';
                if (v.length > 0) f += ' (' + v.substring(0, 3);
                if (v.length > 3) f += ') ' + v.substring(3, 6);
                if (v.length > 6) f += '-' + v.substring(6, 8);
                if (v.length > 8) f += '-' + v.substring(8, 10);
                e.target.value = f;
            }
        });
    });
}

// Валидация форм
function initFormValidation() {
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            const required = form.querySelectorAll('[required]');
            let valid = true;

            required.forEach(input => {
                if (!input.value.trim()) {
                    valid = false;
                    input.style.borderColor = 'var(--error)';
                } else {
                    input.style.borderColor = '#d1d5db';
                }
            });

            const email = form.querySelector('input[type="email"]');
            if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                valid = false;
                email.style.borderColor = 'var(--error)';
            }

            // Валидация телефона
            const phone = form.querySelector('input[type="tel"]');
            if (phone && phone.value && phone.value.trim() !== '') {
                const digits = phone.value.replace(/\D/g, '');
                // Российский номер: 11 цифр, начинается с 7 или 8
                const isValidPhone = digits.length === 11 && (digits[0] === '7' || digits[0] === '8');
                if (!isValidPhone) {
                    valid = false;
                    phone.style.borderColor = 'var(--error)';
                } else {
                    phone.style.borderColor = '#d1d5db';
                }
            }

            if (!valid) e.preventDefault();
        });
    });
}
