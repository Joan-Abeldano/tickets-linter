import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyBSQKn4Xkuz4qqN2BADuWhue8cRb25XnC0",
    authDomain: "mi-app-modular-25745.firebaseapp.com",
    projectId: "mi-app-modular-25745",
    storageBucket: "mi-app-modular-25745.firebasestorage.app",
    messagingSenderId: "914118416101",
    appId: "1:914118416101:web:70b2a1aa772c9e8f5d260c",
    measurementId: "G-LEB3TSHR1L"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);