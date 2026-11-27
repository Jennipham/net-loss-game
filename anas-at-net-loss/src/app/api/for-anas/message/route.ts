import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("anas-session")?.value;

  if (!token) {
    return NextResponse.json(
      { error: "Unauthorised" },
      { status: 401 }
    );
  }

  const [payload, signature] = token.split(".");

  if (!payload || !signature) {
    return NextResponse.json(
      { error: "Invalid session" },
      { status: 401 }
    );
  }

  const secret = process.env.ANAS_SESSION_SECRET;

  if (!secret) {
    return NextResponse.json(
      { error: "Session secret is not configured" },
      { status: 500 }
    );
  }

  // Recreate the expected signature
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  // Compare signatures safely
  const signatureBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expectedSignature, "hex");

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return NextResponse.json(
      { error: "Invalid session" },
      { status: 401 }
    );
  }

  // Your payload is a timestamp string, not JSON
  const expiresAt = Number(payload);

  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
    return NextResponse.json(
      { error: "Session expired" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    message: process.env.ANAS_MESSAGE,
  });
}