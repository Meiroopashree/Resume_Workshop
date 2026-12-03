// app/api/analyze/route.js  — STARTER VERSION
// Right now this returns FAKE data so the UI works immediately.
// In the workshop we will:
//   STEP 2 -> replace the fake data with a real AI call   (lib/ai.js)
//   STEP 3 -> save every result to Postgres on Neon       (lib/db.js)

export async function POST(request) {
  const { resume, role } = await request.json();

  if (!resume || resume.trim().length < 50) {
    return Response.json({ error: "Please paste a resume (at least 50 characters)." }, { status: 400 });
  }

  // TODO (Step 2): const result = await analyzeResume(resume, role);
  const result = {
    score: 72,
    summary: `This is MOCK feedback for the "${role}" role. Real AI feedback comes in Step 2!`,
    strengths: ["Clear project section", "Relevant tech stack", "Good education details"],
    gaps: ["No deployed project links", "No measurable impact", "Missing GitHub profile"],
    suggestions: ["Add live URLs to projects", "Quantify results (e.g. 'reduced load time 40%')", "Add a 2-line summary at the top"],
  };

  // TODO (Step 3): save to the database with sql`INSERT ...`

  return Response.json(result);
}
