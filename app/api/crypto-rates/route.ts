import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const ids = searchParams.get("ids") || "bitcoin,ethereum";

    // Using CoinGecko API (free, no key needed)
    const response = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd,eur,gbp,ngn,jpy,cad,aud&include_24hr_change=true`,
      {
        next: { revalidate: 60 }, // Cache for 1 minute
      },
    );

    if (!response.ok) {
      throw new Error("Failed to fetch crypto rates");
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Crypto API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch crypto rates" },
      { status: 500 },
    );
  }
}
