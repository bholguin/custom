import {
  getApp,
  getApps,
  initializeApp,
  type FirebaseApp,
  type FirebaseOptions,
} from "firebase/app";
import {
  getMessaging,
  getToken,
  isSupported,
  type Messaging,
} from "firebase/messaging";

export type FcmTokenOptions = {
  firebaseConfig: FirebaseOptions;
  vapidKey: string;
  serviceWorkerPath?: string;
};

let cachedApp: FirebaseApp | null = null;
let cachedMessaging: Messaging | null = null;

const getFirebaseApp = (firebaseConfig: FirebaseOptions): FirebaseApp => {
  if (cachedApp) {
    return cachedApp;
  }

  cachedApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return cachedApp;
};

const getMessagingInstance = async (
  firebaseConfig: FirebaseOptions,
): Promise<Messaging> => {
  if (cachedMessaging) {
    return cachedMessaging;
  }

  const supported = await isSupported();
  if (!supported) {
    throw new Error("Firebase Messaging is not supported in this browser.");
  }

  cachedMessaging = getMessaging(getFirebaseApp(firebaseConfig));
  return cachedMessaging;
};

const registerMessagingServiceWorker = async (
  serviceWorkerPath: string,
): Promise<ServiceWorkerRegistration> => {
  if (!("serviceWorker" in navigator)) {
    throw new Error("Service workers are not supported in this browser.");
  }

  // Explicit registration avoids "Registration failed - push service error"
  // when the service worker file is missing or blocked.
  return navigator.serviceWorker.register(serviceWorkerPath);
};

const requestNotificationPermission =
  async (): Promise<NotificationPermission> => {
    if (Notification.permission !== "default") {
      return Notification.permission;
    }

    return Notification.requestPermission();
  };

export const getFcmToken = async ({
  firebaseConfig,
  vapidKey,
  serviceWorkerPath = "/firebase-messaging-sw.js",
}: FcmTokenOptions): Promise<string | null> => {
  if (!window.isSecureContext) {
    throw new Error("FCM requires HTTPS or localhost.");
  }

  const permission = await requestNotificationPermission();
  if (permission !== "granted") {
    return null;
  }

  const [messaging, registration] = await Promise.all([
    getMessagingInstance(firebaseConfig),
    registerMessagingServiceWorker(serviceWorkerPath),
  ]);

  return getToken(messaging, {
    vapidKey,
    serviceWorkerRegistration: registration,
  });
};
