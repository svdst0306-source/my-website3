const scene = document.getElementById('scene');
const lampSwitch = document.getElementById('lampSwitch');
const password = document.getElementById('password');
const showPassword = document.getElementById('showPassword');
const form = document.getElementById('loginForm');
const message = document.getElementById('message');

lampSwitch.addEventListener('click', () => {
  const isLit = scene.classList.toggle('lit');
  lampSwitch.setAttribute('aria-pressed', String(isLit));
  lampSwitch.querySelector('strong').textContent = isLit ? 'Вимкнути лампу' : 'Увімкнути лампу';
});

showPassword.addEventListener('click', () => {
  const visible = password.type === 'password';
  password.type = visible ? 'text' : 'password';
  showPassword.setAttribute('aria-label', visible ? 'Приховати пароль' : 'Показати пароль');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  message.textContent = 'Це демонстраційна форма — авторизація не підключена.';
});

document.getElementById('forgot').addEventListener('click', (event) => {
  event.preventDefault();
  message.textContent = 'Функція відновлення пароля поки що не підключена.';
});
document.getElementById('signup').addEventListener('click', (event) => {
  event.preventDefault();
  message.textContent = 'Реєстрація поки що не підключена.';
});
