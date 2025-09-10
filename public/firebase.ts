// import { initializeApp } from "firebase/app";
// import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyDgg_jrwEbSEjoe0uiYazTvEp4Bhrp1pzw",
//   authDomain: "nilathlete.firebaseapp.com",
//   projectId: "nilathlete",
//   storageBucket: "nilathlete.firebasestorage.app",
//   messagingSenderId: "799411361228",
//   appId: "1:799411361228:web:c686b64ea6477d4e6f7969",
//   measurementId: "G-P5G39Q6TC4",
// };

// export const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const provider = new GoogleAuthProvider();
// export const appleProvider = new OAuthProvider("apple.com");
// appleProvider.addScope("email");
// appleProvider.addScope("name");
// appleProvider.setCustomParameters({
//   prompt: "select_account",
// });
// // Do NOT export messaging or analytics directly!
// // Always create/get inside your functions when needed.
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDgg_jrwEbSEjoe0uiYazTvEp4Bhrp1pzw",
  authDomain: "nilathlete.firebaseapp.com",
  projectId: "nilathlete",
  storageBucket: "nilathlete.firebasestorage.app",
  messagingSenderId: "799411361228",
  appId: "1:799411361228:web:c686b64ea6477d4e6f7969",
  measurementId: "G-P5G39Q6TC4",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

const appleProvider = new OAuthProvider("apple.com");
appleProvider.addScope("email");
appleProvider.addScope("name");
appleProvider.setCustomParameters({
  prompt: "select_account",
});

// ✅ Exports
export { app, auth, provider, appleProvider };
