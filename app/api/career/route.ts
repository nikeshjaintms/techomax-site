import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, email, phone, position, linkedinUrl } = body;

    if (!fullName || !email || !position) {
      return NextResponse.json(
        {
          success: false,
          message: "Full name, email, and position are required.",
        },
        { status: 400 }
      );
    }

    console.log("Enterprise Career Application:", {
      fullName,
      email,
      phone: phone || "N/A",
      position,
      linkedinUrl: linkedinUrl || "N/A",
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Your application has been received by our Talent Acquisition team. We will contact you within 5 business days.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in /api/career:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error while processing job application.",
      },
      { status: 500 }
    );
  }
}
