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
