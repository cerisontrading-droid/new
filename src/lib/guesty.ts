import axios from "axios";

const GUESTY_BASE_URL = "https://api.guesty.com";
const GUESTY_API_KEY = process.env.GUESTY_API_KEY || "";

export const guestyClient = axios.create({
  baseURL: GUESTY_BASE_URL,
  headers: {
    Authorization: `Bearer ${GUESTY_API_KEY}`,
    "Content-Type": "application/json",
  },
});

export async function getListings() {
  try {
    const response = await guestyClient.get("/api/v1/listings");
    return response.data;
  } catch (error) {
    console.error("[Guesty] Error fetching listings:", error);
    throw error;
  }
}

export async function getReservations(
  listingId: string,
  filters?: Record<string, string>
) {
  try {
    const response = await guestyClient.get(
      `/api/v1/reservations?listingId=${listingId}`,
      { params: filters }
    );
    return response.data;
  } catch (error) {
    console.error("[Guesty] Error fetching reservations:", error);
    throw error;
  }
}

export async function getAvailability(listingId: string) {
  try {
    const response = await guestyClient.get(`/api/v1/listings/${listingId}`);
    return response.data;
  } catch (error) {
    console.error("[Guesty] Error fetching availability:", error);
    throw error;
  }
}
