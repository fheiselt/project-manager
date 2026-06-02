# Project Manager

A React + Firebase expense tracking app for managing project costs across multiple groups and employees.

## Features

- **Multi-project management** — sidebar navigation between projects
- **Expense groups** — organise expenses into labelled groups, each with a group-level cost multiplier
- **Employee tracking** — assign employees to projects and auto-populate expense rows in groups
- **Saved templates** — reusable saved groups and expense items speed up new project setup
- **Excel export** — one-click `.xlsx` export per project with per-group sheets and a summary tab
- **Auto employee sync** — groups with the 👥 toggle ON automatically gain a new expense row whenever an employee is added to the project
- **Authentication** — email/password sign-in via Firebase Auth
- **Real-time sync** — data persisted in Firestore, synced across tabs/devices instantly
- **Mobile-responsive** — slide-in sidebar drawer, horizontally-scrollable tables, touch-friendly targets

---

## Tech stack

| Layer | Technology |
|---|---|
| UI framework | React 19 |
| Build tool | Vite 8 |
| Auth & database | Firebase 12 (Auth + Firestore) |
| Spreadsheet export | SheetJS (`xlsx`) |
| Hosting | Firebase Hosting |

---

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your Firebase project values (find them in **Firebase Console → Project Settings → Your apps → SDK setup and configuration**):

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
```

### 3. Start the dev server

```bash
npm run dev
# → http://localhost:3000
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with hot reload |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build locally |
| `node server.cjs` | Run the standalone vanilla JS app on port 3000 |

---

## Deployment (Firebase Hosting)

### Prerequisites

```bash
npm install -g firebase-tools
firebase login
```

### Deploy

```bash
# 1. Push Firestore security rules
firebase deploy --only firestore:rules

# 2. Build and deploy the React app
npm run build
firebase deploy --only hosting
```

Your app will be live at `https://<project-id>.web.app`.

### Authorise the production domain

Firebase Console → **Authentication → Settings → Authorized domains** → add your `.web.app` URL or any custom domain.

---

## Project structure

```
project-manager/
├── src/
│   ├── App.jsx                          # Root — auth state, routing, all CRUD handlers
│   ├── main.jsx                         # Vite entry point
│   ├── utils.js                         # Shared helpers: genId, fmt, PAY_TYPES, payLabel
│   ├── firebase.js                      # Firebase app + auth + Firestore initialisation
│   ├── App.css                          # Global stylesheet
│   ├── Components/
│   │   ├── EditableText/                # Click-to-edit text field
│   │   ├── EditableNumber/              # Click-to-edit numeric field
│   │   ├── Picker/                      # Base modal overlay shell
│   │   ├── ExpensePicker/               # Pick saved expense or create custom
│   │   ├── GroupPicker/                 # Pick saved group or create custom
│   │   ├── EmployeeRow/                 # Single row in the employees table
│   │   └── ProjectEmployeesSection/     # Employee assignment panel on project view
│   ├── Pages/
│   │   ├── Login/                       # Sign-in / sign-up screen
│   │   ├── Employees/                   # Employee management page
│   │   ├── SavedExpenses/               # Saved expense templates page
│   │   ├── SavedGroups/                 # Saved group templates page
│   │   └── ProjectDetail/
│   │       ├── ProjectDetail.jsx        # Full project view
│   │       └── GroupSection/            # Individual expense group card
│   └── Functions/
│       └── ExportProject/               # Excel export logic (SheetJS)
├── firebase.json                        # Firebase Hosting + Firestore rules config
├── firestore.rules                      # Firestore security rules
├── .firebaserc                          # Firebase project alias
├── .env.example                         # Environment variable template (safe to commit)
├── vite.config.js                       # Vite config
├── vanilla.html                         # Standalone vanilla JS version (local only)
└── server.cjs                           # Node.js server for the vanilla app
```

---

## Data model

All data is stored in a single Firestore document at `users/{uid}`:

```jsonc
{
  "projects": [
    {
      "id": "string",
      "name": "string",
      "employees": ["employeeId"],
      "groups": [
        {
          "id": "string",
          "name": "string",
          "multiplier": 1.0,
          "includeProjectEmployees": false,
          "expenses": [
            {
              "id": "string",
              "empId": "string",
              "desc": "string",
              "count": 0,
              "cost": 0.0,
              "multiplier": 1.0
            }
          ]
        }
      ]
    }
  ],
  "employees":     [{ "id", "name", "title", "payRate", "payType", "inactive" }],
  "savedExpenses": [{ "id", "desc", "cost", "multiplier" }],
  "savedGroups":   [{ "id", "name", "multiplier", "includeProjectEmployees", "expenses" }]
}
```

**Line total formula:** `count × cost × itemMultiplier × groupMultiplier`

---

## Security

- `firestore.rules` restricts every user to their own document — cross-user data access is impossible.
- Firebase Auth gates all Firestore access — unauthenticated requests are rejected.
- `.env` is excluded from version control via `.gitignore`; use `.env.example` as the safe-to-commit template.
