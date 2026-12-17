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