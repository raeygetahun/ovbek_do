// Import the functions you need from the SDKs you need
const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

let app = null;
let auth = /** @type {any} */ ({});
let firestore = null;

if (!DEMO_MODE) {
    const { getApp, getApps, initializeApp } = require("firebase/app");
    const { getAuth } = require("firebase/auth");
    const { getFirestore } = require('firebase/firestore');

    const firebaseConfig = {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
        measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
    };

    app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth();
    firestore = getFirestore();
}

async function getNameByEmail(email, isAdmin) {
    if (DEMO_MODE) return 'Demo User';
    try {
        const { collection, query, where, getDocs } = require("firebase/firestore");
        const adminsCollectionRef = isAdmin ? collection(firestore, "admins") : collection(firestore, "volunteers");
        const q = query(adminsCollectionRef, where("email", "==", email));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            const data = doc.data();
            const firstName = data.firstName;
            const lastName = data.lastName;
            const Name = `${firstName} ${lastName}`;
            return Name;
        } else {
            return null;
        }
    } catch (error) {
        console.error("Error fetching admin member:", error);
        return undefined;
    }
}

export { app, auth, getNameByEmail }