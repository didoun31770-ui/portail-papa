import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
const config = Object.freeze({
  apiKey: 'AIzaSyC3Cj3MqyD5ADHGhZBBw0utW_b73KgmDCY',
  authDomain: 'atc-portails.firebaseapp.com',
  projectId: 'atc-portails',
  storageBucket: 'atc-portails.firebasestorage.app',
  messagingSenderId: '77300170708',
  appId: '1:77300170708:web:d73a2f71850a577bd7a041'
});
const status = document.getElementById('account-status');
const form = document.getElementById('account-form');
const google = document.getElementById('account-google');
const logout = document.getElementById('account-logout');
const identity = document.getElementById('account-identity');
const submit = document.getElementById('account-submit');
function showError(error) {
  const messages = {
    'auth/invalid-credential': 'Identifiants incorrects ou compte non reconnu.',
    'auth/invalid-email': 'Adresse e-mail invalide.',
    'auth/too-many-requests': 'Trop de tentatives. Réessaie plus tard.',
    'auth/popup-closed-by-user': 'Connexion Google annulée.',
    'auth/account-exists-with-different-credential': 'Un compte existe déjà avec une autre méthode de connexion. Connecte-toi avec ta méthode habituelle pour éviter un doublon.',
    'auth/unauthorized-domain': 'Ce domaine doit être autorisé dans Firebase Authentication.'
  };
  status.textContent = messages[error?.code] || 'Connexion indisponible. Réessaie ultérieurement.';
}
try {
  const auth = getAuth(initializeApp(config));
  onAuthStateChanged(auth, user => {
    const loggedIn = Boolean(user);
    form.hidden = loggedIn;
    google.hidden = loggedIn;
    logout.hidden = !loggedIn;
    identity.hidden = !loggedIn;
    identity.textContent = loggedIn ? 'Compte connecté : ' + (user.email || 'adresse non disponible') : '';
    status.textContent = loggedIn
      ? 'Authentification réussie. Les autorisations Firestore et les souvenirs collaboratifs ne sont pas encore activés.'
      : 'Connecte-toi avec ton compte ATC Portails existant.';
  }, showError);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    submit.disabled = true;
    status.textContent = 'Connexion en cours…';
    try {
      await signInWithEmailAndPassword(auth, document.getElementById('account-email').value.trim(), document.getElementById('account-password').value);
      document.getElementById('account-password').value = '';
    } catch (error) { showError(error); }
    finally { submit.disabled = false; }
  });
  google.addEventListener('click', async () => {
    status.textContent = 'Connexion Google en cours…';
    try { await signInWithPopup(auth, new GoogleAuthProvider()); }
    catch (error) { showError(error); }
  });
  logout.addEventListener('click', async () => {
    try { await signOut(auth); } catch (error) { showError(error); }
  });
} catch (_) {
  status.textContent = 'Le service de connexion ne peut pas être chargé. Vérifie ta connexion Internet.';
}
