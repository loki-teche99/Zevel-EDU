export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    ok: true,
    service: "maharshi-website",
    enquiries: "firebase-client-firestore",
  });
}
