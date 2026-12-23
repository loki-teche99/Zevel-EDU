# MAHARSHI Business Website

#try it here :- https://zevel-edu.netlify.app/

The public-facing business website for the MAHARSHI school-management platform. Built with Next.js App Router, React, TypeScript, Tailwind CSS 4 and Framer Motion. School demo enquiries are stored in Firebase Cloud Firestore.

The bundled school imagery is AI-generated illustrative artwork. It does not depict an actual customer school or real students.

## Visual direction

The homepage follows the supplied MAHARSHI reference direction: a bright white/lavender/blue visual system, split photographic hero, prominent demo actions, a dashboard preview, six capability cards, five stakeholder photo cards, a careful security-and-trust section, onboarding steps and a dark branded footer. Local optimized WebP assets are used for consistent loading. Inner pages retain the same typography, colour tokens and navigation system.

The dashboard preview uses sample UI and illustrative figures; it is not live school data. The photographs are illustrative and do not depict actual MAHARSHI customers, staff or students. Replace them with licensed or school-approved photography before production use. The Platform page uses distinct image reveal directions (bottom-to-top, top-to-bottom, left-to-right and right-to-left) and keeps module photography visible on mobile.

## Requirements

- Node.js 22.13 or later (Node 24 is also supported)
- npm 10 or later
- A Firebase project with Cloud Firestore enabled

## Local setup

1. Install packages:

   ```bash
   npm install
   ```

2. The Firebase web configuration supplied for the MAHARSHI project is initialized in `src/lib/firebase.ts`. Firebase web configuration, including the web API key, is designed to be present in browser code. The Firestore security rules—not secrecy of the web config—protect enquiry records.

3. In Firebase Console, open project `small-e3d69`, create/enable a Cloud Firestore database, and choose the region appropriate for the business and its data-residency requirements.

4. Deploy the included security rules from the project root:

   ```bash
   npm install --global firebase-tools
   firebase login
   firebase use small-e3d69
   firebase deploy --only firestore:rules
   ```

   The `firestore.rules`, `firebase.json` and `.firebaserc` files are included.

5. Start the website:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:3000`.

## Public contact details

The website displays the confirmed contact details below on the Contact page, homepage demo section and footer:

- Phone: `+91 92814 19921`
- Email: `nedunurilokesh77@gmail.com`

To change them for a deployment, set `NEXT_PUBLIC_CONTACT_PHONE` and `NEXT_PUBLIC_CONTACT_EMAIL` in the deployment environment. The same values are included in `.env.example` for local setup.

## Enquiry form behaviour

The homepage and Contact page use the same Firestore-backed form. A valid submission creates one document in the `school_enquiries` collection containing:

- School name, contact name and designation
- Email, phone number and city
- Optional approximate student count and preferred demo date
- Optional message
- Source, `new` status and privacy-consent timestamps
- Server-generated creation timestamp

After Firestore confirms the write, the visitor sees a confirmation that the enquiry was received and that the MAHARSHI team will contact them using the submitted details. A short reference ID is displayed.

The public website can create validated enquiry documents only. Client-side reads, listing, updates and deletes are denied by `firestore.rules`. The team can review incoming documents in Firebase Console → Firestore Database → `school_enquiries`, using an authorized Firebase project account. Do not create a public admin/listing endpoint for this collection.

## Security before launch

- Deploy `firestore.rules` before accepting real enquiries. The rules require the expected fields, bounded field sizes, explicit consent and server timestamps; all public reads and modifications are denied.
- Enable Firebase App Check for the web app (reCAPTCHA Enterprise or another supported provider) and enforce it for Cloud Firestore after testing the production domain. This helps reduce automated abuse of the public create-only form.
- Restrict the Firebase API key by HTTP referrer to the approved production domain(s) and required APIs. Include localhost only for development; remove it from production restrictions if not needed.
- Keep service-account keys and other private credentials out of browser code, Git and this ZIP. The web Firebase config is public; an Admin SDK credential is not.
- Review the privacy notice, retention period, legal entity and contact details before publishing. Store only the information needed to respond to school enquiries.
- Use an authorized Firebase Console account and multi-factor authentication for staff who access enquiry records.

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

Submit a test enquiry and confirm that one new document appears in Firestore under `school_enquiries`. Also verify that unauthenticated reads and edits are denied by the deployed rules.


## Netlify deployment

See [NETLIFY_DEPLOYMENT.md](./NETLIFY_DEPLOYMENT.md) for the full deployment checklist. The project includes `netlify.toml`; Netlify automatically detects Next.js and applies its maintained Next.js adapter. Do not upload a static `out` folder.

Before pushing to GitHub, run `npm install` to create `package-lock.json`, then commit both `package.json` and `package-lock.json`. Run `npm run validate` before deployment.


## Local validation

Use Node.js 22.13 or later and npm 10 or later. From the project root run:

```powershell
npm install
npm audit
npm run validate
```

`npm run validate` runs TypeScript checking, ESLint, and the Next.js production build. Commit the generated `package-lock.json` to GitHub so Netlify uses the same dependency tree.
