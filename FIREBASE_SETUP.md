# Firebase setup for MAHARSHI enquiries

## What the form does

A school owner submits the form. The browser validates the fields and writes a new document to the Firestore collection `school_enquiries`. Only after Firestore confirms the write does the page show:

> Thank you! Our team will contact you.

A short submission reference is displayed. Failed writes show an error instead of a false success message.

## 1. Enable Firestore

1. Open Firebase Console and select project `small-e3d69`.
2. Open **Build → Firestore Database**.
3. Create the database if it does not already exist.
4. Choose the database region carefully; data location should match your business and legal requirements.

## 2. Deploy the included rules

From the project folder:

```bash
npm install --global firebase-tools
firebase login
firebase use small-e3d69
firebase deploy --only firestore:rules
```

The rules allow public `create` only for valid documents in `school_enquiries`. They deny public reads, queries, updates and deletes, as well as access to every other collection.

## 3. Test one enquiry

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, go to the demo form, enter a test school enquiry and submit. In Firebase Console, open **Firestore Database → Data → school_enquiries** and confirm that the document appears.

The visitor receives a success panel only after Firestore confirms the document write. The success panel says the MAHARSHI team will contact the school; it does not promise a specific response time.

## 4. Important security steps

- Enable Firebase App Check for the web app and enforce it for Cloud Firestore once the production domain is registered and tested.
- Restrict the Firebase web API key by HTTP referrer to your local development origin and the real production domain. Restrict API usage to the Firebase APIs required by this app.
- Do not share Firebase service-account JSON, private keys, or Admin SDK credentials. They are not needed by this client-side enquiry form.
- Give staff access to Firestore through Firebase IAM/project permissions; never add public read rules to make an admin dashboard work.
- Set a retention/deletion process for enquiries and update the privacy notice accordingly.

## What is not configured

The form stores enquiries in Firestore and confirms receipt to the visitor. It does not currently send an email or WhatsApp alert to the MAHARSHI team. Staff should review the `school_enquiries` collection in Firebase Console until a trusted notification workflow is configured server-side.


## Public contact details

The website's public contact details are configured as `+91 92814 19921` and `nedunurilokesh77@gmail.com`. They appear on the Contact page, homepage demo section and footer. Override them with `NEXT_PUBLIC_CONTACT_PHONE` and `NEXT_PUBLIC_CONTACT_EMAIL` if the public contact details change.
