Here’s a cleanly rewritten and properly formatted version in **copy-paste code block** format:

````md
# Smart Bookmark App

A simple bookmark manager built using **Next.js (App Router)** and **Supabase**.

This project allows users to log in with Google, add bookmarks, delete bookmarks, and see real-time updates across multiple tabs.

---

## 🚀 Live Demo

🔗 Vercel URL: (add after deployment)

---

## 📂 GitHub Repository

🔗 Repo URL: (add after pushing to GitHub)

---

## 🧰 Tech Stack

- Next.js (App Router)
- Supabase (Auth, Database, Realtime)
- Tailwind CSS
- TypeScript

---

## ✨ Features

- Google OAuth login (no email/password)
- Add bookmarks (Title + URL)
- Private bookmarks using Supabase RLS
- Real-time updates across multiple tabs
- Delete bookmarks
- Clean, modern UI

---

## 🔐 Database Setup

### Table

```sql
create table bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  url text not null,
  title text not null,
  created_at timestamp default now()
);
````

### Row Level Security (RLS)

```sql
alter table bookmarks enable row level security;
```

### Policies

```sql
create policy "Users can view own bookmarks"
on bookmarks
for select
using (auth.uid() = user_id);

create policy "Users can insert own bookmarks"
on bookmarks
for insert
with check (auth.uid() = user_id);

create policy "Users can delete own bookmarks"
on bookmarks
for delete
using (auth.uid() = user_id);
```

---

## ⚙️ Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

---

## ▶️ Run Locally

```bash
npm install
npm run dev
```

---

## 🧩 Problems Faced & Solutions

1. **Google OAuth redirect mismatch**
   Fixed by adding the correct Supabase callback URL in Google Cloud Console.

2. **Row Level Security insert errors**
   Solved by ensuring authenticated `user_id` is sent while creating bookmarks.

3. **Realtime not updating between tabs**
   Enabled the `bookmarks` table under Supabase Publications (`supabase_realtime`).

4. **Next.js Turbopack fetch errors**
   Moved the project outside the OneDrive folder to avoid filesystem conflicts.

---

## 🚀 Deployment

Deployed using Vercel with environment variables configured.

---

## 👩‍💻 Author

**Kaveri M Metri**

```

If you want, I can also give you a **GitHub-professional README version** (cleaner spacing + badges + screenshots section) — that looks very strong in portfolios.
```
