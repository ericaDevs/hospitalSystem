// REGISTER PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();

    document.querySelectorAll('[data-password-toggle]').forEach((toggleButton) => {
        const passwordInput = document.getElementById(toggleButton.dataset.passwordToggle);
        const showIcon = toggleButton.querySelector('.password-show-icon');
        const hideIcon = toggleButton.querySelector('.password-hide-icon');

        if (!passwordInput || !showIcon || !hideIcon) return;

        toggleButton.addEventListener('click', () => {
            const showPassword = passwordInput.type === 'password';
            passwordInput.type = showPassword ? 'text' : 'password';
            toggleButton.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
            toggleButton.setAttribute('aria-pressed', String(showPassword));
            showIcon.classList.toggle('hidden', showPassword);
            hideIcon.classList.toggle('hidden', !showPassword);
        });
    });

    // HANDLE FORM SUBMISSION
    const form = document.getElementById('register-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);

            try {
                const response = await fetch('/D120_1685_2024/api/register.php', {
                    method: 'POST',
                    body: formData,
                });

                const result = await response.json();
                if (result.success) {
                    alert("Account created successfully, please proceed to sign in.")
                    window.location.href='login.html';
                } 
                else {
                    alert(result.error || "Registration failed!");
                }
            }

            catch (error) {
                alert ("Network error, please try again!")
            }
        });
    }
});