const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);

const API_URL = isLocal
  ? 'http://localhost:5000/api'
  : 'https://codealpha-ecommercestore-6llb.onrender.com/api';

// Returns a fresh Firebase token if logged in, otherwise null
async function getToken() {
  const user = auth.currentUser;
  return user ? user.getIdToken() : null;
}

async function apiRequest(path, method = 'GET', body = null) {
  const headers = { 'Content-Type': 'application/json' };
  const token = await getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(API_URL + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

async function logout() {
  await auth.signOut();
  window.location.href = 'index.html';
}