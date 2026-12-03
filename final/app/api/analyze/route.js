// app/api/analyze/route.js
// POST /api/analyze  { resume, role }  ->  AI feedback JSON (and saves it to Postgres)
import { analyzeResume } from "@/lib/ai";
import { sql } from "@/lib/db";

export async function POST(request) {
  try {
    const { resume, role } = await request.json();

    // 1. Validate input (never trust the client)
    if (!resume || resume.trim().length < 50) {
      return Response.json({ error: "Please paste a resume (at least 50 characters)." }, { status: 400 });
    }
    const targetRole = (role || "Software Developer").slice(0, 100);

    // 2. Ask the AI
    const result = await analyzeResume(resume.slice(0, 15000), targetRole);

    // 3. Save to the database (parameterised query = safe from SQL injection)
    const rows = await sql`
      INSERT INTO analyses (target_role, score, result)
      VALUES (${targetRole}, ${result.score}, ${JSON.stringify(result)})
      RETURNING id, created_at
    `;

    // 4. Send it back to the browser
    return Response.json({ ...result, id: rows[0].id });
  } catch (err) {
    console.error(err);
    return Response.json({ error: err.message || "Something went wrong" }, { status: 500 });
  }
}
