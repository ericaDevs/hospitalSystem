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
