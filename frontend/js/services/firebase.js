const firebaseConfig = {
  apiKey: "AIzaSyB9XqZ_iKF4_qpgB1RgVvGGfVFKWyX8K9s",
  authDomain: "codealpha-ecommerce-e12c0.firebaseapp.com",
  projectId: "codealpha-ecommerce-e12c0",
  storageBucket: "codealpha-ecommerce-e12c0.firebasestorage.app",
  messagingSenderId: "631075964500",
  appId: "1:631075964500:web:262309adc74e5d9789cfc1"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Resolves once Firebase knows if someone is logged in (user or null)
function waitForAuth() {
  return new Promise(resolve => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      unsubscribe();
      resolve(user);
    });
  });
}