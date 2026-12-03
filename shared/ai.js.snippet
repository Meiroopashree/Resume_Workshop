// lib/ai.js
// Talks to the LLM. Two providers, picked with AI_PROVIDER in .env.local:
//   AI_PROVIDER=gemini  -> Google Gemini (free key: https://aistudio.google.com/apikey)
//   AI_PROVIDER=mistral -> Mistral AI   (key: https://console.mistral.ai/api-keys)
// Plain fetch, no SDK, so students can see exactly what goes over the wire.

const PROVIDER = (process.env.AI_PROVIDER || "gemini").toLowerCase();

function buildPrompt(resumeText, targetRole) {
  return `
You are a senior tech recruiter. Review this resume for the role: "${targetRole}".

Return ONLY valid JSON in exactly this shape:
{
  "score": <number 0-100>,
  "summary": "<2 sentence overall verdict>",
  "strengths": ["<strength>", "<strength>", "<strength>"],
  "gaps": ["<missing skill or weakness>", "<...>", "<...>"],
  "suggestions": ["<specific, actionable fix>", "<...>", "<...>"]
}

Resume:
"""
${resumeText}
"""`;
}

async function callGemini(prompt) {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.4 },
    }),
  });
  if (!res.ok) throw new Error(`Gemini request failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text;
}

async function callMistral(prompt) {
  const model = process.env.MISTRAL_MODEL || "mistral-small-latest";
  const res = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.4,
    }),
  });
  if (!res.ok) throw new Error(`Mistral request failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content;
}

export async function analyzeResume(resumeText, targetRole) {
  const prompt = buildPrompt(resumeText, targetRole);
  const text = PROVIDER === "mistral" ? await callMistral(prompt) : await callGemini(prompt);
  if (!text) throw new Error("AI returned an empty response");
  return JSON.parse(text);
}
