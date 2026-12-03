"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [resume, setResume] = useState("");
  const [role, setRole] = useState("Full Stack Developer");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  async function loadHistory() {
    const res = await fetch("/api/history");
    if (res.ok) setHistory(await res.json());
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function handleAnalyze(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
      loadHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const scoreColor = (s) => (s >= 75 ? "#16a34a" : s >= 50 ? "#d97706" : "#dc2626");

  return (
    <main className="container">
      <header>
        <h1>AI Resume Analyzer</h1>
        <p className="muted">Paste your resume, pick a role, get recruiter-style feedback in seconds.</p>
      </header>

      <form onSubmit={handleAnalyze} className="card">
        <label>
          Target role
          <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Frontend Developer" />
        </label>
        <label>
          Resume text
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            rows={10}
            placeholder="Paste your resume here..."
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Analyzing..." : "Analyze resume"}
        </button>
        {error && <p className="error">{error}</p>}
      </form>

      {result && (
        <section className="card">
          <div className="score" style={{ color: scoreColor(result.score) }}>
            {result.score}
            <span>/100</span>
          </div>
          <p>{result.summary}</p>
          <div className="grid">
            <List title="Strengths" items={result.strengths} />
            <List title="Gaps" items={result.gaps} />
            <List title="Suggestions" items={result.suggestions} />
          </div>
        </section>
      )}

      {history.length > 0 && (
        <section className="card">
          <h2>Recent analyses</h2>
          <ul className="history">
            {history.map((h) => (
              <li key={h.id}>
                <span>{h.target_role}</span>
                <strong style={{ color: scoreColor(h.score) }}>{h.score}</strong>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="muted">Built live at the Full-Stack AI App Workshop</footer>
    </main>
  );
}

function List({ title, items = [] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
