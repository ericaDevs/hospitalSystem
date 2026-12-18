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

    // HANDLE FORM SUBMISSION
    const form = document.getElementById('contact-form');
    const confirmBox = document.getElementById('contact-confirmation');
    if (form && confirmBox) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);

            try {
                const reponse = await fetch('/D120_1685_2024/api/contacts.php', {
                    method: 'POST',
                    body: formData,
                });

                const result = await response.json();
                if (result.success) {
                    confirmBox.removeAttribute('hidden');
                    form.reset();
                } else {
                    alert("Could not save your inquiry!");
                }
            }

            catch (error) {
                alert ("Network error, please try again!")
            }
        });
    }
});
