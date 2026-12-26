const form = document.querySelector('form');
const emailError = form.querySelector('.js-email-error');
const passwordError = form.querySelector('.js-password-error');
form.addEventListener('submit', (e) => {
    e.preventDefault();

    //Reset error
    emailError.innerText = '';
    passwordError.innerText = '';

    const emailEl = form.querySelector('.js-email');
    const passwordEl = form.querySelector('.js-password');

    const email = emailEl.value;
    const password = passwordEl.value;

    if (!email) {
        emailError.innerText = `Email không được để trống`;
        emailEl.classList.replace('border-gray-300', 'border-red-600');
    } else {
        emailEl.classList.replace('border-gray-300', 'border-green-600');
        emailEl.classList.replace('border-red-600', 'border-green-600');
    }

    if (!password) {
        passwordError.innerText = `Password không được để trống`;
        passwordEl.classList.replace('border-gray-300', 'border-red-600');
    } else {
        passwordEl.classList.replace('border-gray-300', 'border-green-600');
        passwordEl.classList.replace('border-red-600', 'border-green-600');
    }
})