import "server-only";

function getSiteUrl() {
  // Netlify exposes URL during builds. NEXT_PUBLIC_SITE_URL can override it
  // when a verified custom domain is connected.
  const fallback = process.env.URL?.trim() || "http://localhost:3000";
  const candidate = process.env.NEXT_PUBLIC_SITE_URL?.trim() || fallback;

  try {
    const parsed = new URL(candidate);
    return parsed.origin;
  } catch {
    return fallback;
  }
}

export const SITE = {
  name: "MAHARSHI",
  tagline: "Bringing Every Part of School Management Together.",
  supporting:
    "Empowering schools with smarter management, seamless communication and a better-connected educational experience.",
  url: getSiteUrl(),
  // These are the confirmed public business contact details; deployments can override them.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "nedunurilokesh77@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+91 92814 19921",
};

