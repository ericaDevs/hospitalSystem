// REGISTER PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();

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
                    alert(result.error || "Regsitration failed!");
                }
            }

            catch (error) {
                alert ("Network error, please try again!")
            }
        });
    }
});