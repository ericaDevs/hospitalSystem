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