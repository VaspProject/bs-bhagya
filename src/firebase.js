import { initializeApp } from 'firebase/app';

const firebaseConfig = {
    apiKey: "AIzaSyBB7ntZZKLzVj_Xy7vL2EOj5m50hIwVFAw",
    authDomain: "carebus-v1.firebaseapp.com",
    projectId: "carebus-v1",
    storageBucket: "carebus-v1.firebasestorage.app",
    messagingSenderId: "150128640503",
    appId: "1:150128640503:web:e2b60a10125944be456ef2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app; 