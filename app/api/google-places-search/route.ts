import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("query")
  const location = searchParams.get("location")
  const radius = searchParams.get("radius") || "50000"

  const apiKey = process.env.GOOGLE_MAPS_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      { error: "Google Maps API key not configured. Please set GOOGLE_MAPS_API_KEY environment variable." },
      { status: 500 },
    )
  }

  if (!query) {
    return NextResponse.json({ error: "Query parameter is required" }, { status: 400 })
  }

  try {
    const url = new URL("https://maps.googleapis.com/maps/api/place/textsearch/json")
    url.searchParams.append("query", query)
    if (location) {
      url.searchParams.append("location", location)
      url.searchParams.append("radius", radius)
    }
    url.searchParams.append("key", apiKey)
    url.searchParams.append("language", "ja")

    console.log("[v0] Calling Google Places API")

    const response = await fetch(url.toString())
    const data = await response.json()

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      console.error("[v0] Google Places API error:", data)
      return NextResponse.json({ error: `Google Places API error: ${data.status}` }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Error calling Google Places API:", error)
    return NextResponse.json({ error: "Failed to fetch places" }, { status: 500 })
  }
}
