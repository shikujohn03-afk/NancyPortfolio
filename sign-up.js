
const signupForm = document.querySelector('#sign-up');

if (signupForm) {
    signupForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const username = signupForm.querySelector('#username');
        const email = signupForm.querySelector('#email');
        const password = signupForm.querySelector('#password');
        const submitButton = signupForm.querySelector('button[type="submit"]');

        if (!username.value.trim() || !email.value.trim() || !password.value.trim()) {
            alert('Please complete every field before signing up.');
            return;
        }

        if (password.value.length < 8) {
            alert('Password must be at least 8 characters long.');
            return;
        }

        submitButton.disabled = true;
        const previousText = submitButton.textContent;
        submitButton.textContent = 'Signing up...';

        const formData = new FormData(signupForm);

        try {
            const response = await fetch('signup.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            const statusMessage = document.createElement('p');
            statusMessage.className = 'signup-status';
            statusMessage.textContent = result.message;
            statusMessage.style.marginTop = '1rem';
            statusMessage.style.fontWeight = '700';
            statusMessage.style.color = result.success ? '#2d8f2d' : '#d32f2f';

            const existingMessage = signupForm.querySelector('.signup-status');
            if (existingMessage) {
                existingMessage.remove();
            }

            signupForm.appendChild(statusMessage);

            if (result.success) {
                signupForm.reset();
                window.setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            }

            window.setTimeout(() => {
                statusMessage.remove();
            }, 6000);
        } catch (error) {
            alert('Something went wrong while creating your account. Please try again.');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = previousText || 'sign-up';
        }
    });
}
