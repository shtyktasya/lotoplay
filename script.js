

document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🚀 Сайт «Грим та Грім» завантажено', 'color:#ffeb3b; font-weight:600');

    // ==================== ЕЛЕМЕНТИ ====================
    const btnBurger      = document.getElementById('btnBurger');
    const mobileMenu     = document.getElementById('mobileMenu');
    const mobileClose    = document.getElementById('mobileClose');
    const ticketModal    = document.getElementById('ticketModal');
    const modalClose     = document.getElementById('modalClose');
    const contactForm    = document.getElementById('contactForm');

    let currentConcert = '';

    // ==================== МОБІЛЬНЕ МЕНЮ ====================
    const openMobileMenu = () => {
        mobileMenu.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    };

    const closeMobileMenu = () => {
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
    };

    btnBurger.addEventListener('click', openMobileMenu);
    mobileClose.addEventListener('click', closeMobileMenu);

    // Закриття при кліку на посилання
    document.querySelectorAll('.mobile-list a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Закриття при кліку поза меню
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !btnBurger.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (mobileMenu.classList.contains('is-open')) closeMobileMenu();
            if (ticketModal.style.display === 'flex') closeTicketModal();
        }
    });

    // ==================== МОДАЛЬНЕ ВІКНО КВИТКІВ ====================
    window.openTicketModal = (title, date) => {
        currentConcert = `${title} — ${date}`;

        document.getElementById('modalTitle').textContent = 'Замовлення квитка';
        document.getElementById('modalDescription').innerHTML = `
            <strong>${currentConcert}</strong><br><br>
            Ціна від 650 грн<br>
            Кількість місць обмежена
        `;

        ticketModal.style.display = 'flex';
    };

    const closeTicketModal = () => {
        ticketModal.style.display = 'none';
    };

    modalClose.addEventListener('click', closeTicketModal);

    // Закриття модалки при кліку на фон
    ticketModal.addEventListener('click', (e) => {
        if (e.target === ticketModal) closeTicketModal();
    });

    // Симуляція GET-запиту для квитків
    window.simulateGetRequest = () => {
        const params = new URLSearchParams({
            concert: currentConcert,
            action: 'ticket_order',
            timestamp: new Date().toISOString()
        });

        fetch(`https://httpbin.org/get?${params}`, { method: 'GET' })
            .then(res => res.json())
            .then(data => {
                console.log('✅ Квиток замовлено:', data);
                alert('Квиток успішно замовлено!');
                closeTicketModal();
            })
            .catch(() => {
                alert('Квиток зарезервовано (симуляція)');
                closeTicketModal();
            });
    };

    // ==================== ФОРМА КОНТАКТІВ ====================
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name    = document.getElementById('name').value.trim();
            const email   = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            let isValid = true;

            // Очищення попередніх помилок
            document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
                el.classList.remove('error');
            });

            if (name.length < 2) {
                document.getElementById('name').classList.add('error');
                isValid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                document.getElementById('email').classList.add('error');
                isValid = false;
            }

            if (message.length < 10) {
                document.getElementById('message').classList.add('error');
                isValid = false;
            }

            if (!isValid) return;

            // Відправка GET запиту
            const params = new URLSearchParams({
                name,
                email,
                message,
                source: 'contact_form',
                timestamp: new Date().toISOString()
            });

            fetch(`https://httpbin.org/get?${params}`, { method: 'GET' })
                .then(() => {
                    alert('Дякуємо! Ваше повідомлення відправлено.');
                    contactForm.reset();
                })
                .catch(() => {
                    alert('Дякуємо! Повідомлення прийнято (симуляція).');
                    contactForm.reset();
                });
        });
    }

    // ==================== ПЛАВНИЙ СКРОЛ ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});