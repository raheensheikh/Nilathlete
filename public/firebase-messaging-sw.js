importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyDgg_jrwEbSEjoe0uiYazTvEp4Bhrp1pzw",
  authDomain: "nilathlete.firebaseapp.com",
  projectId: "nilathlete",
  storageBucket: "nilathlete.firebasestorage.app",
  messagingSenderId: "799411361228",
  appId: "1:799411361228:web:c686b64ea6477d4e6f7969",
  measurementId: "G-P5G39Q6TC4",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  console.log("Received background message: ", payload);

  const { title, body } = payload.notification;

  self.registration.showNotification(title, {
    body,
    icon: "/firebase-logo.png", // You can use your own icon here
  });
});
