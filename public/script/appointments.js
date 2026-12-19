// APPOINTMENT PAGE
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();


    // HANDLE FORM SUBMISSION
    const form = document.getElementById('appointment-form');
    const confirmBox = document.getElementById('appointment-confirmation');
    if (form && confirmBox) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);

            try {
                const response = await fetch('/D120_1685_2024/api/appointment.php', {
                    method: 'POST',
                    body: formData,
                });

                const result = await response.json();
                if (result.success) {
                    confirmBox.removeAttribute('hidden');
                    confirmBox.classList.remove('hidden');
                    form.reset();
                } else {
                    alert(result.error || "Could not save your appointment!");
                }
            }

            catch (error) {
                console.error('Appointment request failed:', error);
                alert("Network error, please try again!")
            }
        });
    }
});