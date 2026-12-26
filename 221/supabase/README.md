# Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run `schema.sql`.
3. In Project Settings > API, copy Project URL and anon/public key.
4. Create `.env` in the project root based on `.env.example`.
5. Never use the `service_role` key in browser code.
6. Register your own account in CodeBilow.
7. In Supabase Authentication > Users, copy your user UUID.
8. Run this SQL, replacing the UUID:
   `update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';`

Create a Storage bucket named `lesson-videos`. Set policies so only admins can upload/manage files and published lesson videos can be read by visitors. For a real public launch, review storage policies and RLS with a security-minded developer.

The included SQL establishes the core schema and row-level policies. The current starter frontend still needs the remaining admin CRUD forms, quiz interface, certificate PDF generation, and AI tutor Edge Function before it can be called fully production-ready.
