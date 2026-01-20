/* eslint-disable no-restricted-globals */

// This file must exist at /firebase-messaging-sw.js so Firebase Messaging
// can register a push service worker and avoid "Registration failed" errors.
// Initialize Firebase here if you want background notifications.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
