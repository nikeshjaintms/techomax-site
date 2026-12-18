import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email address is required.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    console.log("Enterprise Newsletter Subscription:", {
      email,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Successfully subscribed to Techomax Enterprise Insights.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in /api/newsletter:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error while subscribing.",
      },
      { status: 500 }
    );
  }
}
