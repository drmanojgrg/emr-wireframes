# Physician advisor app (original UR/PA version)

This folder is the original UR/PA physician advisor app, copied unchanged from
`drmanojgrg/kent-hospital-urpa` at commit `c2fa05f` (November 11, 2025), the last
version before the site changed to "Open EHR Workflows". The UR/PA dashboard is at `/app`.

## Run it on your computer

1. Copy your `.env.local` (the Firebase keys) from the kent-hospital-urpa folder into this folder.
2. In this folder run:

   ```
   npm install
   npm run dev
   ```

3. Open http://localhost:3000/app

Without the Firebase keys, `npm run build` stops with `auth/invalid-api-key`, because
`src/lib/firebase.ts` connects to Firebase as soon as any page loads. `npm run dev`
shows the same error on pages that use Firebase.

## Before this repository is made public

This copy still carries the original's branding and details. Review and remove:

- "Kent Hospital" names, logo text and the `kentHospitalMockData` file name
- Screen styling named after a commercial EHR (`epic-*` CSS classes in `src/app/globals.css`)
- Named physicians in the mock data
- The blog, marketing and article pages, which are not part of the physician advisor workflow
