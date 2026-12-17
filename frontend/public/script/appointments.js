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