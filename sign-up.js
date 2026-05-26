
const signupForm = document.querySelector('#sign-up');

if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const usename = signupForm.querySelector('#usename');
        const email =signupForm.querySelector('#email');
        const password = signupForm.querySelector('#password');
        const submitButton = signupForm.querySelector('button[type="submit"]');


        submitButton.disabled = true;
        submitButton.textContent = 'sending...';

        // if (!usename.value.trim() || !email.value.trim() || !password.value.trim()) {
        //     alert('please complet every field before sending your message.');
        //     return;
        // }
        if (password.value.length < 8) {
            alert('please complet 8 character in password.');
            return;
        }



        window.setTimeout(() => {
            signupForm.reset();
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';

            const successMessage = document.createElement('p');
            successMessage.textContent = 'Thanks for contacting us!  your message is sent.';
            successMessage.style.marginTop = '1rem';
            successMessage.style.color = 'rgb(255, 153, 21)'
            successMessage.style.fontWeight = ' 800';
           signupForm .appendChild(successMessage);

            window.setTimeout(() => {
                successMessage.remove();
            }, 5000);
        }, 800)

    });
}