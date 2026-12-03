// app/api/history/route.js
// GET /api/history  ->  last 10 analyses
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await sql`
      SELECT id, target_role, score, created_at
      FROM analyses
      ORDER BY created_at DESC
      LIMIT 10
    `;
    return Response.json(rows);
  } catch (err) {
    console.error(err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
