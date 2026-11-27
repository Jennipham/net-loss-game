import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    const correctPassword = process.env.ANAS_PASSWORD;

    if (!correctPassword || password !== correctPassword) {
      return NextResponse.json(
        { error: "Incorrect password. Try again." },
        { status: 401 }
      );
    }

    const secret = process.env.ANAS_SESSION_SECRET;

    if (!secret) {
      throw new Error("Session secret is not configured");
    }

    const expiresAt = Date.now() + 60 * 60 * 1000;

    const payload = String(expiresAt);

    const signature = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    const token = `${payload}.${signature}`;

    const response = NextResponse.json({
      success: true,
    });

    response.cookies.set("anas-session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to unlock message." },
      { status: 500 }
    );
  }
}