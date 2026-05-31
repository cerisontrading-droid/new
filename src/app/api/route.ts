export async function GET() {
  return Response.json({
    status: "ok",
    service: "christiano-property-management",
    version: "0.2.0",
    timestamp: new Date().toISOString(),
  });
}
