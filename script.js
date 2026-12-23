const DEMO_USER = {
    email: 'jean@projetologin.com',
    senha: 'jean123'
};

const themeInput = document.getElementById('theme-input');
const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const loginMessage = document.getElementById('login-message');
const loginView = document.getElementById('login-view');
const successView = document.getElementById('success-view');
const fillDemoButton = document.getElementById('fill-demo');
const togglePasswordButton = document.getElementById('toggle-password');
const logoutButton = document.getElementById('logout-button');

themeInput.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode', themeInput.checked);
});

fillDemoButton.addEventListener('click', () => {
    emailInput.value = DEMO_USER.email;
    passwordInput.value = DEMO_USER.senha;
    loginMessage.textContent = '';
    passwordInput.focus();
});

togglePasswordButton.addEventListener('click', () => {
    const showing = passwordInput.type === 'text';
    passwordInput.type = showing ? 'password' : 'text';
    togglePasswordButton.textContent = showing ? 'Mostrar' : 'Ocultar';
    togglePasswordButton.setAttribute('aria-label', showing ? 'Mostrar senha' : 'Ocultar senha');
});

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const senha = passwordInput.value;

    if (email === DEMO_USER.email && senha === DEMO_USER.senha) {
        loginMessage.textContent = '';
        loginView.hidden = true;
        successView.hidden = false;
        logoutButton.focus();
        return;
    }

    loginMessage.textContent = 'E-mail ou senha incorretos. Use o acesso demonstrativo abaixo.';
    passwordInput.select();
});

logoutButton.addEventListener('click', () => {
    successView.hidden = true;
    loginView.hidden = false;
    passwordInput.value = '';
    loginMessage.textContent = '';
    emailInput.focus();
});
