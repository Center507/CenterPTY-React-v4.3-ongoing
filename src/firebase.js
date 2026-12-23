import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getMessaging,
  getToken,
  onMessage,
  isSupported,
} from "firebase/messaging";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBrkfjoU1rI3D9DZn5NoGe_iO83VmZg69Y",
  authDomain: "centerpty-a4ff1.firebaseapp.com",
  projectId: "centerpty-a4ff1",
  storageBucket: "centerpty-a4ff1.firebasestorage.app",
  messagingSenderId: "702193467222",
  appId: "1:702193467222:web:cf07e33c8d031b376660f7",
  measurementId: "G-0696CQYEZN",
};

const firebaseApp = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = getAuth(firebaseApp);

// Correctly export a promise that resolves to messaging instance (or null)
export const getMessagingObject = async () => {
  try {
    const isSupportedBrowser = await isSupported();
    if (isSupportedBrowser) {
      return getMessaging(firebaseApp);
    }
    return null;
  } catch (err) {
    console.error("Messaging not supported:", err);
    return null;
  }
};

// fetchToken function
export const fetchToken = async (setTokenFound, setFcmToken) => {
  try {
    const messaging = await getMessagingObject();
    if (!messaging) return;

    const currentToken = await getToken(messaging, {
      vapidKey: "",
    });

    if (currentToken) {
      setTokenFound(true);
      setFcmToken(currentToken);
    } else {
      setTokenFound(false);
      setFcmToken();
    }
  } catch (err) {
    console.error("Token fetch error:", err);
  }
};

// onMessageListener function
export const onMessageListener = async () => {
  const messaging = await getMessagingObject();
  if (!messaging) return null;
  return new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
};

// Subscribes to foreground messages and returns the unsubscribe function
// so callers can stop listening on unmount instead of leaking listeners.
export const subscribeToMessages = async (onPayload) => {
  const messaging = await getMessagingObject();
  if (!messaging) return undefined;
  return onMessage(messaging, (payload) => {
    onPayload(payload);
  });
};
