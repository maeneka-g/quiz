# Team Quiz - Setup Guide

## Schema migration (if upgrading from the old version)

If you already have a `quiz_responses` table from a previous version, run this SQL
to align it with the new MBTI + Enneagram scoring model:

```sql
ALTER TABLE quiz_responses ADD COLUMN mbti_type TEXT;
ALTER TABLE quiz_responses ADD COLUMN enneagram_type TEXT;
ALTER TABLE quiz_responses ADD COLUMN IF NOT EXISTS feedback_style TEXT;
ALTER TABLE quiz_responses DROP COLUMN IF EXISTS disc_type;
ALTER TABLE quiz_responses DROP COLUMN IF EXISTS combo_key;
ALTER TABLE quiz_responses DROP COLUMN IF EXISTS combo_title;
```

## 1. Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. In the SQL Editor, run this to create the table:

```sql
CREATE TABLE quiz_responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  love_language TEXT NOT NULL,
  mbti_type TEXT NOT NULL,
  enneagram_type TEXT NOT NULL,
  feedback_style TEXT NOT NULL,
  answers JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

3. Enable Realtime on the table:
   - Go to **Database > Replication** in the Supabase dashboard
   - Under "Tables", enable replication for `quiz_responses`
   - Or: go to **Table Editor**, select `quiz_responses`, and enable Realtime in the table settings

4. Copy your credentials from **Project Settings > API**:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` secret key → `SUPABASE_SERVICE_ROLE_KEY`

## 2. Notion

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations) and create a new integration
2. Give it a name (e.g. "Team Quiz"), select your workspace, and submit
3. Copy the **Internal Integration Token** → `NOTION_TOKEN`
4. Create a new Notion database with these exact properties:
   - `Name` (title - already exists by default)
   - `Love Language` (Select)
   - `MBTI` (Select)
   - `Enneagram Type` (Select)
   - `How to Work With Me` (Text)
   - `MBTI Description` (Text)
   - `Enneagram Description` (Text)
5. Open the database page, click **...** (menu) > **Add connections** > select your integration
6. Copy the database ID from the URL: `notion.so/YOUR_WORKSPACE/{DATABASE_ID}?v=...` → `NOTION_DATABASE_ID`

## 3. Environment Variables

```bash
cp .env.local.example .env.local
```

Fill in `.env.local` with your values from steps 1 and 2.

## 4. Run Locally

```bash
npm install
npm run dev
```

- Participant flow: `http://localhost:3000`
- Host dashboard: `http://localhost:3000/host`

## 5. Deploy to Vercel

Option A: CLI
```bash
npx vercel deploy
```

Option B: Push to GitHub and connect via [vercel.com](https://vercel.com). Add all 5 env vars in the Vercel project settings under **Settings > Environment Variables**.

## Usage in a Meeting

1. Host opens `/host` on a projected screen
2. Share the app URL (or a short link) with the team
3. Teammates go to the URL, enter their name, and take the quiz
4. Results populate live on the host dashboard as people finish
5. At the end, host clicks **Download CSV** to export everything
