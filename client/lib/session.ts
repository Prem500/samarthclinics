import crypto from "node:crypto";
import { cookies } from "next/headers";
import { connectDB } from "./mongodb";
import { Session } from "./models/Session";
import type { UserRole } from "./models/User";

export const SESSION_COOKIE_NAME = "sc_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionPayload {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function createSession(payload: SessionPayload): Promise<string> {
  await connectDB();

  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);

  await Session.create({
    tokenHash,
    userId: payload.userId,
    name: payload.name,
    email: payload.email,
    role: payload.role,
    expiresAt,
  });

  return rawToken;
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken || rawToken.length !== 64) return null;

  await connectDB();

  const session = await Session.findOne({
    tokenHash: hashToken(rawToken),
    expiresAt: { $gt: new Date() },
  }).lean();

  if (!session) return null;

  return {
    userId: session.userId,
    name: session.name,
    email: session.email,
    role: session.role,
  };
}

export async function destroySession(rawToken?: string): Promise<void> {
  const token = rawToken ?? (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  if (!token) return;

  await connectDB();
  await Session.deleteOne({ tokenHash: hashToken(token) });
}
