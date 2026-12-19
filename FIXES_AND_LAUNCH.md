# MAHARSHI — Firebase enquiry implementation and launch notes

## Implemented

- Connected the public demo/enquiry form to the supplied Firebase project `small-e3d69` using the Firebase modular web SDK.
- Submissions create documents in Firestore collection `school_enquiries`.
- Stores school/contact details, optional student count and demo date, optional message, source, status, privacy consent and server timestamps.
- Added duplicate-submit protection, client-side validation, a honeypot no-op and a useful error state.
- Replaced the generic success state with a premium animated confirmation: “Thank you — our team will contact you.”
- Displays a short reference derived from the Firestore document ID after a successful write.
- Added `firestore.rules`: public create-only access with field allowlisting, field-size/type checks, mandatory consent and server timestamps; public read/update/delete are denied.
- Added `firebase.json`, `.firebaserc`, `FIREBASE_SETUP.md` and Firebase-specific setup documentation.
- Removed the obsolete PostgreSQL/Drizzle enquiry path so the form has one clear system of record: Firestore.
- Kept `/api/health` as a simple website health endpoint; it no longer implies a PostgreSQL connection.

## Required before real submissions

1. Enable Cloud Firestore in Firebase project `small-e3d69`.
2. Deploy the included rules: `firebase deploy --only firestore:rules`.
3. Run a real test form submission and verify the document in `school_enquiries`.
4. Configure Firebase App Check and enforce it for Firestore after validating the production domain.
5. Restrict the web API key by HTTP referrer and the required APIs.
6. Confirm the Privacy Policy, data retention period, business contact details and who in the team is authorized to review enquiry records.

## Important behaviour

The visitor sees success only after Firestore confirms the write. The public website cannot read or list enquiry documents. Authorized staff review submissions in Firebase Console. There is currently no automatic email/WhatsApp notification; the team must check the Firestore collection or commission a trusted server-side notification workflow.

## Validation status

A full npm installation and production build were not run in this environment. Run `npm install`, `npm run typecheck`, `npm run lint` and `npm run build` locally. Then complete the Firestore rules deployment and end-to-end write/read-denial tests before public launch.


## Latest requested refinements

- Platform module photographs use alternating directional reveal animations: bottom-to-top, top-to-bottom, left-to-right, right-to-left, then bottom-to-top.
- Platform photographs are visible on mobile as well as desktop.
- Confirmed public contact details are configured: `+91 92814 19921` and `nedunurilokesh77@gmail.com`.
- A direct `/platform/academic` URL redirects to the Academic Management section on `/platform`.


## Netlify preparation update (December 20, 2026)

- Fixed the duplicate SVG `fill` prop in `src/app/page.tsx` that stopped TypeScript validation.
- Updated Next.js to the patched 16.5.3 release and matched `eslint-config-next` to 16.5.3. Netlify's December 15, 2026 advisory says Next.js 16.5.2 or later is required for the listed December vulnerabilities; its adapter is automatically updated when not manually pinned.
- Updated ESLint to 10.17.0 and Firebase JS SDK to 13.5.1.
- Added `netlify.toml` and `.nvmrc` for Node 22.16.0.
- Moved server-only site URL configuration out of shared client-imported content. Netlify's built-in `URL` is the fallback; `NEXT_PUBLIC_SITE_URL` can set a verified custom domain.
- Prevented Netlify deploy previews from being indexed.
- Added a permanent redirect from `/platform/academic` to `/platform#academic`.
- Added `NETLIFY_DEPLOYMENT.md` with PowerShell commands and Firebase setup.

The npm registry was unreachable from the packaging environment, so a fresh dependency installation, full typecheck, lint and production build could not be executed here. Run the listed local validation commands after extracting the ZIP; `npm install` will create the lockfile to commit to GitHub.
