import { NextRequest, NextResponse } from "next/server";

const CAL_API_KEY = process.env.CAL_API_KEY!;
const EVENT_TYPE_ID = 5586858; // Business Audit on Cal.com

export async function POST(req: NextRequest) {
  let body: { name?: string; email?: string; start?: string; timezone?: string };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { name, email, start, timezone } = body;

  if (!name || !email || !start || !timezone) {
    return NextResponse.json(
      { error: "Missing required fields: name, email, start, timezone" },
      { status: 400 }
    );
  }

  const calRes = await fetch("https://api.cal.com/v2/bookings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${CAL_API_KEY}`,
      "cal-api-version": "2024-08-13",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      eventTypeId: EVENT_TYPE_ID,
      start,
      attendee: { name, email, timeZone: timezone },
      metadata: {},
    }),
  });

  if (!calRes.ok) {
    const err = await calRes.text();
    console.error("Cal.com booking error:", err);
    return NextResponse.json(
      { error: "Failed to create booking", detail: err },
      { status: calRes.status }
    );
  }

  const data = await calRes.json();
  return NextResponse.json({ success: true, booking: data });
}
