// HOME PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    if (openBtn && drawer) {
        openBtn.addEventListener('click', () => {
            const isHidden = drawer.hasAttribute('hidden');
            if (isHidden) {
                drawer.removeAttribute('hidden');
                openBtn.setAttribute('aria-expanded', 'true');
            } else {
                drawer.setAttribute('hidden', '');
                openBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }
    
    if (closeBtn && drawer && openBtn) {
        closeBtn.addEventListener('click', () => {
            drawer.setAttribute('hidden', '');
            openBtn.setAttribute('aria-expanded', 'false');
        });
    }
});



// SERIVICES PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    if (openBtn && drawer) {
        openBtn.addEventListener('click', () => {
            const isHidden = drawer.hasAttribute('hidden');
            if (isHidden) { drawer.removeAttribute('hidden'); openBtn.setAttribute('aria-expanded', 'true'); }
            else { drawer.setAttribute('hidden', ''); openBtn.setAttribute('aria-expanded', 'false'); }
        });
    }
    if (closeBtn && drawer && openBtn) {
        closeBtn.addEventListener('click', () => {
            drawer.setAttribute('hidden', '');
            openBtn.setAttribute('aria-expanded', 'false');
        });
    }

    const searchInput = document.getElementById('service-search');
    const filterPills = document.querySelectorAll('.filter-pill');
    const cards = document.querySelectorAll('.service-card');
    const emptyMsg = document.getElementById('no-services-msg');
    let activeFilter = 'all';

    function applyFilters() {
        const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let visible = 0;
        cards.forEach((card) => {
            const cat = card.getAttribute('data-category');
            const kw = (card.getAttribute('data-keywords') || '') + ' ' + card.textContent.toLowerCase();
            const matchCat = activeFilter === 'all' || cat === activeFilter;
            const matchQuery = !q || kw.includes(q);
            if (matchCat && matchQuery) {
                card.removeAttribute('hidden');
                visible++;
            } else {
                card.setAttribute('hidden', '');
            }
        });
        if (emptyMsg) {
            if (visible === 0) emptyMsg.removeAttribute('hidden');
            else emptyMsg.setAttribute('hidden', '');
        }
    }

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    filterPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            activeFilter = pill.getAttribute('data-filter');
            filterPills.forEach((p) => {
                p.classList.remove('bg-royal-blue', 'text-on-primary');
                p.classList.add('bg-surface', 'text-deep-navy', 'border', 'border-outline-strong');
            });
            pill.classList.add('bg-royal-blue', 'text-on-primary');
            pill.classList.remove('bg-surface', 'text-deep-navy', 'border', 'border-outline-strong');
            applyFilters();
        });
    });
});



// CONTACTS PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    if (openBtn && drawer) {
        openBtn.addEventListener('click', () => {
            const isHidden = drawer.hasAttribute('hidden');
            if (isHidden) { drawer.removeAttribute('hidden'); openBtn.setAttribute('aria-expanded', 'true'); }
            else { drawer.setAttribute('hidden', ''); openBtn.setAttribute('aria-expanded', 'false'); }
        });
    }
    if (closeBtn && drawer && openBtn) {
        closeBtn.addEventListener('click', () => {
            drawer.setAttribute('hidden', '');
            openBtn.setAttribute('aria-expanded', 'false');
        });
    }

    const form = document.getElementById('contact-form');
    const confirmBox = document.getElementById('contact-confirmation');
    if (form && confirmBox) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            confirmBox.removeAttribute('hidden');
            form.reset();
        });
    }
});


// APPOINTMENT PAGE
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointment-form');
    const notice = document.getElementById('appointment-demo-notice');
    if (form && notice) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            notice.removeAttribute('hidden');
        });
    }
});

// LOGIN PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    let selectedRole = 'patient';
    const roleBtns = document.querySelectorAll('.role-btn');
    roleBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            selectedRole = btn.getAttribute('data-role');
            roleBtns.forEach((b) => {
                b.classList.remove('bg-royal-blue', 'text-on-primary');
                b.classList.add('text-deep-navy', 'hover:bg-primary-container');
            });
            btn.classList.add('bg-royal-blue', 'text-on-primary');
            btn.classList.remove('text-deep-navy', 'hover:bg-primary-container');
        });
    });

    const pwdInput = document.getElementById('login-password');
    const toggleBtn = document.getElementById('toggle-password');
    if (pwdInput && toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const isPwd = pwdInput.type === 'password';
            pwdInput.type = isPwd ? 'text' : 'password';
            toggleBtn.setAttribute('aria-label', isPwd ? 'Hide password' : 'Show password');
        });
    }

    const form = document.getElementById('login-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (selectedRole === 'admin') {
                window.location.href = '../kwavonza-admin-dashboard/AdminDashboard.html';
            } else {
                window.location.href = '../kwavonza-patient-dashboard/PatientDashboard.html';
            }
        });
    }
});



// REGISTER PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();
    const form = document.getElementById('register-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = '../kwavonza-patient-dashboard/PatientDashboard.html';
        });
    }
});