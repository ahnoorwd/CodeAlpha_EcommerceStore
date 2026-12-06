const form = document.getElementById('auth-form');
const msg = document.getElementById('msg');
const isRegister = window.location.pathname.includes('register');

const friendlyError = (code) => ({
  'auth/email-already-in-use': 'This email is already registered. Please log in.',
  'auth/invalid-email': 'Please enter a valid email.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/wrong-password': 'Wrong email or password.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
  'auth/unauthorized-domain': 'This domain is not allowed in Firebase. Add it in Authorized domains.'
}[code] || 'Something went wrong. Please try again.');

// Create/update the MongoDB user, then go back to the shop
async function finishLogin(name) {
  await apiRequest('/auth/sync', 'POST', name ? { name } : {});
  window.location.href = 'index.html';
}

function setLoading(isLoading) {
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = isLoading;
  btn.textContent = isLoading ? 'Please wait...' : (isRegister ? 'Register' : 'Login');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.textContent = '';
  setLoading(true);

  const email = form.email.value.trim();
  const password = form.password.value;

  try {
    if (isRegister) {
      const name = form.displayName.value.trim();
      const cred = await auth.createUserWithEmailAndPassword(email, password);
      await cred.user.updateProfile({ displayName: name });
      await finishLogin(name);
    } else {
      await auth.signInWithEmailAndPassword(email, password);
      await finishLogin();
    }
  } catch (err) {
    msg.textContent = err.code ? friendlyError(err.code) : err.message;
    setLoading(false);
  }
});

document.getElementById('google-btn').addEventListener('click', async () => {
  msg.textContent = '';
  try {
    const result = await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
    await finishLogin(result.user.displayName);
  } catch (err) {
    msg.textContent = err.code ? friendlyError(err.code) : err.message;
  }
});

// Already logged in? Skip this page.
waitForAuth().then(user => {
  if (user) window.location.href = 'index.html';
});