# Ticket Management System

A React application for managing software maintenance tickets with Firebase integration.

## Features

- **Tutorial Section**: Learn about code auditing and maintenance cycles
- **Code Auditor Tool**: Basic linter for JavaScript code quality checks
- **Ticket Management**: Create, update, and manage maintenance tickets
- **Firebase Integration**: Cloud-based ticket storage with real-time updates

## Firebase Setup

1. Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)

2. Enable Firestore Database:
   - Go to Firestore Database in your Firebase console
   - Click "Create database"
   - Choose "Start in test mode" for development
   - Select a location for your database

3. Get your Firebase configuration:
   - Go to Project Settings (gear icon)
   - Scroll down to "Your apps" section
   - Click "Add app" and select Web (</>)
   - Copy the configuration object

4. Set up environment variables:
   - Copy `.env.example` to `.env.local`
   - Fill in your Firebase configuration values:
   ```bash
   cp .env.example .env.local
   ```
   - Edit `.env.local` with your actual Firebase config values

## Installation

```bash
npm install
```

## Available Scripts

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.

## Firebase Security Rules

For production, update your Firestore security rules in the Firebase console:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tickets/{ticket} {
      allow read, write: if true; // For development - restrict in production
    }
  }
}
```

## Technologies Used

- React 19
- Firebase/Firestore
- Tailwind CSS
- Lucide React (icons)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
