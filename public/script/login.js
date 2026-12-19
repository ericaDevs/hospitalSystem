// LOGIN PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();

    // PASSWORD TOOGLE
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
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            formData.append('role', selectedRole);

            try {
                const response = await fetch('D120_1685_2024/api/login.php', {
                    method: 'POST',
                    body: formData,
                });

                const results = await response.json();

                if (results.success) {
                    window.location.href = '/D120_1685_2024/frontend/admin/html/overview.html';
                }
                else {
                    alert(results.error || "Sign in failed!");
                }
            }
            catch (error) {
                alert("Network error, please try again later!");
            }
        });
    }
});