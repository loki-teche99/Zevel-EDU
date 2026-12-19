# MAHARSHI — Netlify Deployment Guide

## 1. Requirements

- Node.js 22.13+ (the Netlify build is pinned to 22.16.0).
- npm 10+.
- A GitHub account and a Netlify account.
- Firebase project `small-e3d69` with Cloud Firestore enabled.

## 2. Install and validate locally (PowerShell)

Run these commands from the folder containing `package.json`:

```powershell
npm install
npm audit
npm run validate
```

`npm install` creates `package-lock.json`. Keep that file in Git so Netlify installs the same dependency tree. This project pins ESLint to the v9 line because the Next.js ESLint plugins in this dependency set declare peer support through ESLint 9. If `npm audit` reports an issue, inspect the full report and update the affected dependency deliberately. Do not use `npm audit fix --force` without reviewing breaking changes.

## 3. Configure Firestore

The browser form writes enquiries to `school_enquiries`. Public access is create-only; public reads, listing, updates and deletes are denied by `firestore.rules`. Deploy the rules before accepting enquiries:

```powershell
npm install --global firebase-tools
firebase login
firebase use small-e3d69
firebase deploy --only firestore:rules
```

In Firebase Console, confirm Cloud Firestore is enabled for project `small-e3d69`. After deployment, submit a test enquiry and confirm one document appears in `school_enquiries`. Do not loosen the rules to make public reads work. Staff should review submissions using authorized Firebase Console access.

## 4. Push to GitHub

Create a private repository named `maharshi-business-website`, then from this project folder run (replace `YOUR_GITHUB_USERNAME`):

```powershell
git init
git add .
git commit -m "Prepare MAHARSHI for Netlify deployment"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/maharshi-business-website.git
git push -u origin main
```

If the repository already has a remote, use `git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/maharshi-business-website.git` instead of `git remote add origin`. Never commit `.env.local`, service-account JSON files, private keys or `node_modules`.

## 5. Deploy on Netlify

1. Open https://app.netlify.com/start and sign in with GitHub.
2. Choose **Import an existing project** and select `maharshi-business-website`.
3. Select branch `main`.
4. Netlify reads `netlify.toml` and detects the Next.js framework.
5. Keep the build command as `npm run build`. Do not set a static publish directory such as `out`; this is a Next.js application.
6. Start the deployment and inspect the deploy log.

Netlify's maintained Next.js adapter is automatically applied. Do not manually pin an old `@netlify/plugin-nextjs` version.

## 6. Set the production URL

After the first successful deploy, copy the primary Netlify URL (for example, `https://your-site-name.netlify.app`). In **Site configuration → Environment variables**, add:

- `NEXT_PUBLIC_SITE_URL` = the exact primary production URL (or your verified custom domain later).
- `NEXT_PUBLIC_CONTACT_EMAIL` = `nedunurilokesh77@gmail.com` (optional override; this is already the default).
- `NEXT_PUBLIC_CONTACT_PHONE` = `+91 92814 19921` (optional override; this is already the default).

Save the variables and trigger a new production deploy so canonical metadata and the sitemap use the correct public domain. Netlify's own `URL` is used as the fallback before this variable is set.

## 7. Final launch checks

- Visit every page and test navigation on desktop and mobile.
- Open `/platform` and check all five photo reveal directions.
- Submit a test enquiry and verify the Firestore document.
- Confirm unauthenticated visitors cannot read or list `school_enquiries`.
- Verify phone and email links.
- Confirm the canonical URL and `/sitemap.xml` use the production domain.
- Configure Firebase App Check and HTTP-referrer restrictions for the Firebase web API key after the production domain is known. The Firebase web config is public by design; Firestore Rules and App Check are the security controls.

## Important limitations

- The enquiry form stores records in Firestore and shows success after the write succeeds. It does not send an automatic email or WhatsApp alert yet.
- The form is public create-only. It does not include a private admin panel. Review enquiries in Firebase Console with an authorized account.
- Dashboard numbers and generated school photography are illustrative, not real customer metrics or endorsements.
