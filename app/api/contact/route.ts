import { getDb } from "../../../db";
import { contactRequests } from "../../../db/schema";

const PACKAGE_KEYS = new Set(["standard", "premium", "print"]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toRouteErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "Unexpected error";
  const detail =
    error instanceof Error && error.cause instanceof Error ? error.cause.message : "";
  const combined = `${message}\n${detail}`;

  if (combined.includes("no such table") || combined.includes('from "contact_requests"')) {
    return "The contact_requests table is unavailable. Generate the migration locally with `npm run db:generate`, then deploy so the platform can apply the generated SQL to the real D1 database.";
  }

  return message;
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const locale = payload.locale === "en" ? "en" : "ro";
  const packageKey = typeof payload.packageKey === "string" ? payload.packageKey : "";
  const firstName = typeof payload.firstName === "string" ? payload.firstName.trim() : "";
  const lastName = typeof payload.lastName === "string" ? payload.lastName.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const consent = payload.consent === true;

  const fieldErrors: string[] = [];
  if (!PACKAGE_KEYS.has(packageKey)) fieldErrors.push("packageKey");
  if (!firstName) fieldErrors.push("firstName");
  if (!lastName) fieldErrors.push("lastName");
  if (!EMAIL_PATTERN.test(email)) fieldErrors.push("email");
  if (!phone) fieldErrors.push("phone");
  if (!consent) fieldErrors.push("consent");

  if (fieldErrors.length > 0) {
    return Response.json({ error: "invalid_fields", fields: fieldErrors }, { status: 400 });
  }

  try {
    const db = getDb();
    await db.insert(contactRequests).values({
      locale,
      packageKey,
      firstName,
      lastName,
      email,
      phone,
      message,
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
