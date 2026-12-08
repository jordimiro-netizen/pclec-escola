import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getAuth, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { getFirestore, doc, getDoc } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAcxQfx3PiQraOQpyrAYIIVm_0K0h7FxMA',
  authDomain: 'lectia-38370.firebaseapp.com',
  projectId: 'lectia-38370',
  storageBucket: 'lectia-38370.firebasestorage.app',
  messagingSenderId: '47259219179',
  appId: '1:47259219179:web:56050ea571005bac52faae'
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export async function login(email, password) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  try {
    const profile = await getDoc(doc(db, 'users', user.uid));
    if (!profile.exists()) throw new Error('Perfil no autoritzat');
    return { uid: user.uid, role: profile.data().role };
  } catch (error) {
    await signOut(auth);
    throw error;
  }
}
export const logout = () => signOut(auth);
