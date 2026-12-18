# BEYOND BELIEFS

**One Humanity. Equal Dignity. One Truth.**  
*Think. Question. Understand. Choose What Is Right.*

BEYOND BELIEFS is a multilingual (English, Telugu, Hindi) social awareness platform built with React, TypeScript, Tailwind CSS, and Firebase (Authentication + Firestore).

## Features
- **Multilingual Experience**: Full UI and content localization across **English**, **Telugu (తెలుగు)**, and **Hindi (हिन्दी)**.
- **Myth vs Fact Archive**: Searchable, category-filtered evidence cards covering Anti-Dowry, Superstitions, Equality, and Health & Dignity.
- **Foundational Awareness Pillars**: Deep dossiers on Human Equality, Anti-Dowry & Law (including an interactive Dowry Debt Explorer and verified national helplines), and Scientific Temper.
- **Anonymous Stories**: Verified users can submit anonymous stories for moderation, manage their pending drafts, and record solidarity support atomically.
- **Campaigns & Pledges**: Active social campaigns with real-time pledge tracking and personal commitment notes.
- **Interactive Quizzes**: Topic-based awareness quizzes with instant explanations and saved user quiz history.
- **Admin Moderation & Content Studio**: Role-based admin console to approve/reject stories, publish multilingual campaigns and Myth vs Fact cards, and manage delegated admin roles.

## Local Development

```bash
npm install
npm run dev
```

The application serves on port `3000`.

## Firebase Setup & Rules

1. Ensure `firebase-applet-config.json` contains your Firebase Web App credentials and `firestoreDatabaseId`.
2. Deploy security rules:
   ```bash
   firebase deploy --only firestore:rules
   ```
3. Lint Firestore security rules:
   ```bash
   npx eslint firestore.rules
   ```

## Production Build & Deployment

```bash
npm run lint
npm run build
```

Static production output is emitted to `dist/`, ready for Firebase Hosting (`firebase deploy`), Vercel, or Netlify.
