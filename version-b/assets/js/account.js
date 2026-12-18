import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, sendEmailVerification } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, doc, getDoc } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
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
const logout = document.getElementById('account-logout');
const identity = document.getElementById('account-identity');
const emailVerification = document.getElementById('email-verification');
const emailVerificationStatus = document.getElementById('email-verification-status');
const emailVerificationSend = document.getElementById('email-verification-send');
const emailVerificationRefresh = document.getElementById('email-verification-refresh');
const submit = document.getElementById('account-submit');
const diagnostic = document.getElementById('firestore-diagnostic');
const firestoreStatus = document.getElementById('firestore-status');
const firestoreCheck = document.getElementById('firestore-check');
const driveDiagnostic = document.getElementById('drive-diagnostic');
const driveStatus = document.getElementById('drive-status');
const driveCheck = document.getElementById('drive-check');
const DRIVE_DIAGNOSTIC_URL = 'https://atc-papa-documents.wispy-dust-cc1c.workers.dev/v1/papa/admin/drive-diagnostic';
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
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = getFirestore(app);
  let currentUser = null;
  emailVerificationSend.addEventListener('click', async () => {
    if (!currentUser || currentUser.emailVerified) return;
    emailVerificationSend.disabled = true;
    emailVerificationStatus.textContent = 'Envoi du nouveau lien en cours…';
    try {
      await sendEmailVerification(currentUser);
      emailVerificationStatus.textContent = 'Nouveau lien envoyé à ton adresse e-mail. Vérifie aussi les courriers indésirables, puis clique sur « Actualiser mon statut ».';
    } catch (error) {
      emailVerificationStatus.textContent = error?.code === 'auth/too-many-requests'
        ? 'Trop de demandes. Patiente avant de demander un autre e-mail.'
        : 'Envoi impossible (' + (error?.code || 'erreur réseau') + ').';
    } finally { emailVerificationSend.disabled = false; }
  });
  emailVerificationRefresh.addEventListener('click', async () => {
    if (!currentUser) return;
    emailVerificationRefresh.disabled = true;
    try {
      await currentUser.reload();
      await currentUser.getIdToken(true);
      const verified = currentUser.emailVerified;
      emailVerification.hidden = verified;
      emailVerificationStatus.textContent = verified
        ? 'Adresse e-mail vérifiée. Tu peux relancer le diagnostic Google Drive.'
        : 'Adresse encore non vérifiée. Ouvre le lien reçu par e-mail, puis réessaie.';
      status.textContent = verified ? 'Adresse e-mail vérifiée. Connexion active.' : 'Connexion active ; vérification de l’adresse e-mail en attente.';
    } catch (error) {
      emailVerificationStatus.textContent = 'Actualisation impossible (' + (error?.code || 'erreur réseau') + ').';
    } finally { emailVerificationRefresh.disabled = false; }
  });
  firestoreCheck.addEventListener('click', async () => {
    if (!currentUser) return;
    firestoreCheck.disabled = true;
    firestoreStatus.textContent = 'Lecture de ton profil en cours…';
    try {
      const snap = await getDoc(doc(db, 'users', currentUser.uid));
      if (!snap.exists()) {
        firestoreStatus.textContent = 'Accès Firestore autorisé, mais aucun profil trouvé pour ce compte. Vérifier l’UID avant de poursuivre.';
      } else {
        const data = snap.data();
        firestoreStatus.textContent = data.active === true && data.role === 'superadmin'
          ? 'Profil actif et rôle superadmin confirmés par Firestore. Les albums restent verrouillés.'
          : 'Profil accessible, mais rôle superadmin actif non confirmé. Aucune autorisation supplémentaire accordée.';
      }
    } catch (error) {
      firestoreStatus.textContent = error?.code === 'permission-denied'
        ? 'Lecture refusée par les règles Firestore actuellement publiées. C’est attendu tant que la production reste verrouillée.'
        : 'Vérification indisponible : ' + (error?.code || 'erreur de connexion') + '.';
    } finally { firestoreCheck.disabled = false; }
  });
  driveCheck.addEventListener('click', async () => {
    if (!currentUser) return;
    driveCheck.disabled = true;
    driveStatus.textContent = 'Vérification OAuth et Drive en cours…';
    try {
      const token = await currentUser.getIdToken();
      const response = await fetch(DRIVE_DIAGNOSTIC_URL, {
        method: 'GET', headers: { Authorization: 'Bearer ' + token }, cache: 'no-store'
      });
      const result = await response.json();
      if (!response.ok) {
        driveStatus.textContent = response.status === 403
          ? 'Accès refusé par le Worker (' + (result.reason || result.error || 'HTTP 403') + ').'
          : 'Diagnostic indisponible (HTTP ' + response.status + ').';
      } else if (result.oauth === 'ok' && result.drive === 'ok') {
        driveStatus.textContent = 'Connexion OAuth réussie. Dossier Drive accessible : ' + (result.folderName || 'Papa') + '.';
      } else if (result.oauth === 'ok') {
        driveStatus.textContent = 'OAuth réussi, mais accès Drive non validé (' +
          (result.driveStatus ? 'HTTP ' + result.driveStatus : result.drive) + ').';
      } else {
        driveStatus.textContent = 'Échec du renouvellement OAuth ou configuration indisponible.';
      }
    } catch {
      driveStatus.textContent = 'Impossible de joindre le diagnostic. Vérifier la connexion et les autorisations CORS.';
    } finally { driveCheck.disabled = false; }
  });
  onAuthStateChanged(auth, user => {
    currentUser = user;
    const loggedIn = Boolean(user);
    emailVerification.hidden = !loggedIn || Boolean(user?.emailVerified);
    emailVerificationStatus.textContent = loggedIn && !user.emailVerified ? 'Ton adresse e-mail doit être vérifiée pour accéder au diagnostic sécurisé.' : '';
    diagnostic.hidden = !loggedIn;
    driveDiagnostic.hidden = !loggedIn;
    driveStatus.textContent = loggedIn ? 'Test réservé au superadministrateur.' : '';
    firestoreStatus.textContent = loggedIn ? 'Clique sur « Vérifier mes droits Firestore » pour contrôler les règles réellement publiées.' : '';
    form.hidden = loggedIn;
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
  logout.addEventListener('click', async () => {
    try { await signOut(auth); } catch (error) { showError(error); }
  });
} catch (_) {
  status.textContent = 'Le service de connexion ne peut pas être chargé. Vérifie ta connexion Internet.';
}
