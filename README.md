# Welcome to Remix!

- [Remix Docs](https://remix.run/docs)

## Development

From your terminal:

```sh
npm run dev
```

This starts your app in development mode, rebuilding assets on file changes.

## Deployment

First, build your app for production:

```sh
npm run build
```

Then run the app in production mode:

```sh
npm start
```

## Firebase Cloud Messaging (FCM) getToken setup

If you see `AbortError: Registration failed - push service error` when
calling `getToken`, it usually means the push service worker could not
register (missing file, blocked scope, or non-HTTPS origin).

This project includes a helper at `app/config/firebase/index.client.ts`
and a service worker stub at `public/firebase-messaging-sw.js`.

Minimal usage:

```ts
import { getFcmToken } from "~/config/firebase/index.client";

const token = await getFcmToken({
  firebaseConfig: {
    apiKey: "<your-api-key>",
    authDomain: "<your-auth-domain>",
    projectId: "<your-project-id>",
    messagingSenderId: "<your-sender-id>",
    appId: "<your-app-id>",
  },
  vapidKey: "<your-web-push-certificate-key>",
});
```

Checklist to avoid the registration error:

- Serve the app on HTTPS (or http://localhost).
- Keep `public/firebase-messaging-sw.js` at the root path.
- Use the Web Push certificate key from Firebase console (VAPID key).
- Ensure the user grants Notification permission.

Now you'll need to pick a host to deploy it to.

### DIY

If you're familiar with deploying node applications, the built-in Remix app server is production-ready.

Make sure to deploy the output of `remix build`

- `build/`
- `public/build/`

### Using a Template

When you ran `npx create-remix@latest` there were a few choices for hosting. You can run that again to create a new project, then copy over your `app/` folder to the new project that's pre-configured for your target server.

```sh
cd ..
# create a new project, and pick a pre-configured host
npx create-remix@latest
cd my-new-remix-app
# remove the new project's app (not the old one!)
rm -rf app
# copy your app over
cp -R ../my-old-remix-app/app app
```
