# Full-Stack AI App Workshop: AI Resume Analyzer

Build and deploy a full-stack AI app in 2 hours.
Stack: Next.js (React + API routes), Google Gemini API, Neon Postgres, Vercel.

## Folders
- `starter/` : what students clone. The UI works with mock data; we add AI and the database live.
- `final/`   : the finished app (instructor reference and backup if someone falls behind).
- `shared/`  : sample resume plus copy-paste snippets for lib/ai.js and lib/db.js.

## Run locally
```bash
cd starter          # or final
npm install
cp .env.example .env.local   # fill in GEMINI_API_KEY and DATABASE_URL
npm run dev                  # open http://localhost:3000
```

## No good laptop? Use GitHub Codespaces
On the repo page: Code -> Codespaces -> Create codespace. It installs everything in the browser.
Add the secrets under Settings -> Secrets -> Codespaces, or create .env.local inside the codespace.

## Database setup (once)
Run `final/db/schema.sql` in the Neon SQL Editor.

## Deploy
Push to GitHub -> vercel.com -> Add New Project -> import repo ->
add GEMINI_API_KEY and DATABASE_URL under Environment Variables -> Deploy.
