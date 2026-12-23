importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js",
);
// // Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
  apiKey: "AIzaSyBrkfjoU1rI3D9DZn5NoGe_iO83VmZg69Y",
  authDomain: "centerpty-a4ff1.firebaseapp.com",
  projectId: "centerpty-a4ff1",
  storageBucket: "centerpty-a4ff1.firebasestorage.app",
  messagingSenderId: "702193467222",
  appId: "1:702193467222:web:cf07e33c8d031b376660f7",
  measurementId: "G-0696CQYEZN",
};

firebase?.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase?.messaging();

messaging.onBackgroundMessage(function (payload) {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
