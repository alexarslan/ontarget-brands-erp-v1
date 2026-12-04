import { encode } from "next-auth/jwt";
import type { JWT } from "next-auth/jwt";

export async function signJWT(payload: JWT) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    // The previous `|| "default_salt"` salt produced tokens that no verifier
    // holding the real secret could decode, and masked a missing AUTH_SECRET.
    throw new Error(
      "AUTH_SECRET is not set. Refusing to sign a session token with a fallback salt.",
    );
  }

  return await encode({
    secret,
    token: payload,
    maxAge: 60 * 60 * 24 * 7, // match your JWT session config
    salt: secret,
  });
}
