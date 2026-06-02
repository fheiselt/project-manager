# LoginPage

The authentication screen. Handles both sign-in and sign-up with Firebase email/password auth. Shown whenever there is no authenticated user.

## Props

None. This component reads `auth` directly from `../../firebase`.

## Usage

```jsx
import LoginPage from './Login';

if (!user) return <LoginPage />;
```

## Behaviour

- Toggles between **Sign In** and **Create Account** modes via a link at the bottom.
- On success, Firebase's `onAuthStateChanged` listener in `App.jsx` picks up the new user and hides the login screen automatically.
- Firebase error messages are stripped of the `Firebase:` prefix and the `(auth/...)` code suffix before display, leaving only the human-readable description.
- The submit button is disabled while the request is in flight.

## Firebase Auth methods used

| Mode | Method |
|---|---|
| Sign in | `signInWithEmailAndPassword` |
| Sign up | `createUserWithEmailAndPassword` |
