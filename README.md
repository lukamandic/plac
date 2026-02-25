# Plac

Plac is a real-time messaging web app where registered users can chat with each other privately, with only the two participants able to read their conversation. Each user card displays a live 24-hour bar chart showing message activity for that conversation.

## Live App

Visit the deployed app at: **https://plac-4f5da.web.app**

## Local Development

**Prerequisites:** Node.js 18+ and a Firebase project with Authentication (Email/Password) and Realtime Database enabled.

```bash
# Install dependencies
pnpm install

# Create your environment file
cp .env.example .env

# Fill in your Firebase credentials in .env
# (copy them from Firebase Console → Project Settings → Your apps)

# Start the dev server
pnpm dev
```

The app will be available at `http://localhost:5173`.

### Environment variables

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### Deploy

```bash
pnpm build
firebase deploy
```
