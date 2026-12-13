import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
const key = "relay_session";
const browserStorage =
  process.env.VERCEL === "1" || process.env.DEMO_STORAGE === "browser";
function db() {
  const conn = new DatabaseSync("relay.sqlite");
  conn.exec(
    "CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, data TEXT)",
  );
  return conn;
}
export async function GET() {
  if (browserStorage)
    return Response.json(null, {
      headers: {
        "Cache-Control": "private, no-store",
        "X-Demo-Storage": "browser",
      },
    });
  const jar = await cookies();
  let id = jar.get(key)?.value;
  if (!id) {
    id = randomUUID();
    jar.set(key, id, {
      httpOnly: true,
      sameSite: "strict",
      path: "/",
      maxAge: 2592000,
    });
  }
  const conn = db();
  try {
    return Response.json(
      JSON.parse(
        conn.prepare("SELECT data FROM sessions WHERE id=?").get(id)?.data ??
          "null",
      ),
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } finally {
    conn.close();
  }
}
export async function PUT(req) {
  const id = (await cookies()).get(key)?.value;
  if (
    (!id && !browserStorage) ||
    req.headers.get("content-type") !== "application/json"
  )
    return new Response(null, { status: 403 });
  const v = await req.json().catch(() => null);
  if (
    !(
      Array.isArray(v) &&
      v.length <= 500 &&
      v.every(
        (t) =>
          t &&
          typeof t.title === "string" &&
          t.title.trim() &&
          t.title.length <= 80 &&
          [0, 1, 2].includes(t.status),
      )
    ) ||
    JSON.stringify(v).length > 100000
  )
    return new Response(null, { status: 400 });
  if (browserStorage) return new Response(null, { status: 204 });
  const conn = db();
  try {
    conn
      .prepare("INSERT OR REPLACE INTO sessions VALUES (?,?)")
      .run(id, JSON.stringify(v));
    return new Response(null, { status: 204 });
  } finally {
    conn.close();
  }
}
