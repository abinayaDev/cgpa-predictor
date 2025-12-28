document.addEventListener('DOMContentLoaded', () => {
    // Initialize EmailJS
    // REPLACE WITH YOUR PUBLIC KEY
    emailjs.init("l9OipgZnGiEIOCgBI");

    const feedbackForm = document.getElementById('feedbackForm');
    const btnSubmit = document.getElementById('btnSubmitFeedback');
    const btnText = document.getElementById('btnText');

    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('userName').value.trim();
            const email = document.getElementById('userEmail').value.trim();
            const message = document.getElementById('feedbackMessage').value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all required fields.");
                return;
            }

            // Set loading state
            btnSubmit.disabled = true;
            btnText.textContent = "Sending...";

            const params = {
                from_name: name,
                from_email: email,
                message: message,
                to_email: "cgpa2feedback@gmail.com"
            };

            // REPLACE WITH YOUR SERVICE ID and TEMPLATE ID
            const serviceID = "service_m272dbw";
            const templateID = "template_jzafulx";

            emailjs.send(serviceID, templateID, params)
                .then(function () {
                    alert("Feedback sent successfully!");
                    feedbackForm.reset();
                    btnSubmit.disabled = false;
                    btnText.textContent = "Submit Feedback";
                }, function (error) {
                    console.error("EmailJS Error:", error);
                    alert("Failed to send feedback: " + JSON.stringify(error));
                    btnSubmit.disabled = false;
                    btnText.textContent = "Submit Feedback";
                });
        });
    }
});
