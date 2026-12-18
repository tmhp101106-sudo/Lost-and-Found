// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyB4rMoaaU5S0Dw51ioDYSxaZ0xbRknJ2-M",
  authDomain: "lost-and-found-d522f.firebaseapp.com",
  projectId: "lost-and-found-d522f",
  storageBucket: "lost-and-found-d522f.firebasestorage.app",
  messagingSenderId: "734618785714",
  appId: "1:734618785714:web:993d0a46790ef1c43df6ab"
};


// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
