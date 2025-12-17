// WAIT FOR DOM TO LOAD
document.addEventListener('DOMContentLoaded', function() {
    
    // CONFIGURATION - YOU MUST REPLACE THESE WITH YOUR EMAILJS KEYS
    // 1. Go to https://www.emailjs.com/ and sign up (Free)
    // 2. Create a "Service" (e.g., Gmail) -> Get SERVICE_ID
    // 3. Create a "Email Template" -> Get TEMPLATE_ID
    // 4. Go to "Account" -> Get PUBLIC_KEY (Replace in index.html too)
    
    const SERVICE_ID = "YOUR_SERVICE_ID";
    const TEMPLATE_ID = "YOUR_TEMPLATE_ID";

    const form = document.getElementById('contact-form');
    const btnText = document.getElementById('btn-text');
    const btnLoader = document.getElementById('btn-loader');
    const statusMsg = document.getElementById('form-status');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop page reload

        // UI Loading State
        const submitBtn = form.querySelector('button');
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';
        statusMsg.textContent = '';

        // Prepare parameters (must match variables in your EmailJS template)
        // e.g. In EmailJS template use {{user_name}}, {{user_email}}, {{message}}
        const templateParams = {
            user_name: document.getElementById('user_name').value,
            user_email: document.getElementById('user_email').value,
            message: document.getElementById('message').value
        };

        // Send Email
        emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
            .then(function() {
                // SUCCESS
                statusMsg.style.color = '#4ade80'; // Green
                statusMsg.textContent = "Message sent successfully! We'll be in touch soon.";
                form.reset();
            }, function(error) {
                // ERROR
                console.error('FAILED...', error);
                statusMsg.style.color = '#f87171'; // Red
                statusMsg.textContent = "Failed to send. Please contact us at contact@appchisel.com";
            })
            .finally(function() {
                // RESET BUTTON STATE
                submitBtn.disabled = false;
                btnText.style.display = 'inline-block';
                btnLoader.style.display = 'none';
            });
    });
});