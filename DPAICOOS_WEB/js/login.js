const form = document.getElementById('loginForm');
const error = document.getElementById('error');
form.addEventListener('submit', event => { event.preventDefault(); const username = document.getElementById('username').value.trim(); const password = document.getElementById('password').value; if (username === 'admin' && password === 'admin') { sessionStorage.setItem('dpaicoos_role', 'admin'); location.href = 'admin.html'; } else { error.textContent = 'Usuario o contraseña incorrectos. Intenta nuevamente.'; } });
document.getElementById('guest').addEventListener('click', () => { sessionStorage.removeItem('dpaicoos_role'); location.href = 'index.html#carta'; });
document.getElementById('showPass').addEventListener('click', () => { const input = document.getElementById('password'); input.type = input.type === 'password' ? 'text' : 'password'; });
