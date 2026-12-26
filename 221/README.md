# CodeBilow — full-stack starter

A React + Tailwind + Supabase starter for a Somali/English beginner coding academy.

## Run locally
1. Install Node.js LTS.
2. Extract this ZIP.
3. Open the project folder in a terminal.
4. Run `npm install`.
5. Copy `.env.example` to `.env` and fill in your Supabase Project URL and anon key.
6. Run `npm run dev`.

Without Supabase credentials, public demo pages and the practice playground can be explored, but login and cloud saving will not work.

## Connect Supabase
Follow `supabase/README.md`, then run `supabase/schema.sql` in the Supabase SQL Editor.

## Current implementation status
Implemented in this starter:
- Responsive homepage and navigation.
- Somali/English language switcher.
- Four course overview pages and 8 starter lesson outlines per course.
- Individual lesson pages.
- Separate HTML, CSS, Tailwind and JavaScript practice modes.
- Sandboxed iframe preview.
- Supabase Auth sign-up/login/password reset wiring.
- Student dashboard and profile.
- Initial admin-only course creation.
- PostgreSQL schema and initial RLS policies.

Still required before production launch:
- Real lesson video content and complete reviewed lesson curriculum.
- Full admin CRUD for lessons, exercises, questions, users and certificates.
- Complete quiz-taking and grading UI.
- PDF certificate generation and verification page.
- AI tutor server-side Edge Function and provider API configuration.
- Storage bucket policies and upload UI.
- End-to-end security review, accessibility testing and deployment configuration.

This is a working foundation, not a claim that every production feature is finished. Do not launch publicly until the remaining items and security review are complete.
