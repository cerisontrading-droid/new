import { getListings } from "@/lib/guesty";

export async function GET() {
  try {
    const listings = await getListings();
    return Response.json({
      success: true,
      data: listings,
    });
  } catch (error) {
    console.error("[API] Guesty error:", error);
    return Response.json(
      { success: false, error: "Failed to fetch listings" },
      { status: 500 }
    );
  }
}
