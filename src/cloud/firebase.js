// The only file that talks to Firebase. It is loaded only when sign-in is needed.
import { initializeApp } from 'firebase/app'
import { deleteUser, getAuth, GoogleAuthProvider, onAuthStateChanged, reauthenticateWithPopup, signInWithPopup, signOut } from 'firebase/auth'
import { deleteDoc, doc, getDoc, getFirestore, serverTimestamp, setDoc } from 'firebase/firestore/lite'

// These values only name the project. The Firestore rules protect the data.
const app = initializeApp({
  apiKey: 'AIzaSyDzOiTre49xLg41wezeqOIYBBGhUmsztiY',
  authDomain: 'prepnest-7694f.firebaseapp.com',
  projectId: 'prepnest-7694f',
  storageBucket: 'prepnest-7694f.firebasestorage.app',
  messagingSenderId: '183042799696',
  appId: '1:183042799696:web:6f5dd284a7ae6a904d3955',
})
const auth = getAuth(app)
const db = getFirestore(app)

export const watchUser = (callback) =>
  onAuthStateChanged(auth, (user) => callback(user && { uid: user.uid, name: user.displayName, email: user.email, photo: user.photoURL }))

export const login = () => signInWithPopup(auth, new GoogleAuthProvider())
export const logout = () => signOut(auth)

export async function load(uid) {
  const snapshot = await getDoc(doc(db, 'users', uid))
  return snapshot.exists() ? JSON.parse(snapshot.data().data) : null
}

export const save = (uid, data) =>
  setDoc(doc(db, 'users', uid), { data: JSON.stringify(data), updated: serverTimestamp() })

// Deleting an account needs a fresh Google check first.
export const confirmUser = () => reauthenticateWithPopup(auth.currentUser, new GoogleAuthProvider())
export const removeData = (uid) => deleteDoc(doc(db, 'users', uid))
export const removeUser = () => deleteUser(auth.currentUser)
