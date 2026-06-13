import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
const SESSION_COOKIE = "nextgen_admin_session";
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000;

function getSecret() {
  return process.env.ADMIN_SESSION_SECRET || "dev-secret-change-me";
}

function signToken(payload: string) {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export async function verifyAdminPassword(password: string) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) return false;
  return password === adminPassword;
}

export async function createAdminSession() {
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  const payload = `admin:${expiresAt}`;
  const signature = signToken(payload);
  const token = Buffer.from(`${payload}:${signature}`).toString("base64");

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_MS / 1000,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return false;

  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const [role, expiresAtStr, signature] = decoded.split(":");
    if (role !== "admin" || !expiresAtStr || !signature) return false;

    const payload = `${role}:${expiresAtStr}`;
    const expected = signToken(payload);
    const sigBuffer = Buffer.from(signature, "hex");
    const expectedBuffer = Buffer.from(expected, "hex");
    if (
      sigBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(sigBuffer, expectedBuffer)
    ) {
      return false;
    }

    return Date.now() < Number(expiresAtStr);
  } catch {
    return false;
  }
}
