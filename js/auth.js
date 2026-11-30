// ===== Auth System (localStorage) =====

const USERS_KEY = 'ngp_users';
const SESSION_KEY = 'ngp_session';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    email: user.email,
    name: user.name,
    createdAt: user.createdAt
  }));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function isLoggedIn() {
  return !!getSession();
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'index.html';
  }
}

function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = 'pages/catalog.html';
  }
}

// ===== Register =====
function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirm').value;
  const alertBox = document.getElementById('alert');

  alertBox.className = 'alert';
  alertBox.style.display = 'none';

  if (!name || !email || !password) {
    showAlert(alertBox, 'Todos los campos son obligatorios.', 'error');
    return;
  }

  if (password.length < 6) {
    showAlert(alertBox, 'La contraseña debe tener al menos 6 caracteres.', 'error');
    return;
  }

  if (password !== confirm) {
    showAlert(alertBox, 'Las contraseñas no coinciden.', 'error');
    return;
  }

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    showAlert(alertBox, 'Ya existe una cuenta con ese correo.', 'error');
    return;
  }

  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password, // En producción usar hash. Aquí solo demo.
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);
  setSession(newUser);

  showAlert(alertBox, '¡Cuenta creada! Redirigiendo...', 'success');
  setTimeout(() => {
    window.location.href = 'pages/catalog.html';
  }, 900);
}

// ===== Login =====
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const alertBox = document.getElementById('alert');

  alertBox.className = 'alert';
  alertBox.style.display = 'none';

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    showAlert(alertBox, 'Correo o contraseña incorrectos.', 'error');
    return;
  }

  setSession(user);
  showAlert(alertBox, '¡Bienvenido! Redirigiendo...', 'success');
  setTimeout(() => {
    window.location.href = 'pages/catalog.html';
  }, 700);
}

function showAlert(el, msg, type) {
  el.textContent = msg;
  el.className = `alert alert-${type}`;
  el.style.display = 'block';
}

function logout() {
  clearSession();
  window.location.href = '../index.html';
}

// ===== Init header user info =====
function initHeader() {
  const session = getSession();
  if (!session) return;

  const nameEl = document.getElementById('user-name');
  const avatarEl = document.getElementById('user-avatar');

  if (nameEl) nameEl.textContent = session.name.split(' ')[0];
  if (avatarEl) {
    avatarEl.textContent = session.name.charAt(0).toUpperCase();
  }
}