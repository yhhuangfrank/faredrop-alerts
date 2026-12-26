<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Architecture decisions

- The database backend is for authentication only (`auth.users`): no custom tables, RPCs or `supabase.from()` calls. Why: app data will live in DynamoDB on AWS behind Lambdas, and a second store would diverge.
- Only the publishable key may appear in browser code; never a service-role key. Why: it bypasses all access rules.
- Read auth only through the single client in `src/integrations/supabase/client.ts`, configured by `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Why: the backend is the user's own Supabase project, not one Lovable provisions, so do not regenerate or repoint it.
- The app is a static Vite SPA with no server code: React Router routes are registered in `src/router.ts`, and `vercel.json` sends every path to `index.html`.
- Signed-in pages live under `src/routes/_authenticated/`, whose layout is the single auth gate; sign-in is `/auth`.
- React component files are `PascalCase.tsx` (generated `components/ui` and route files excepted); hooks and utilities are camelCase. Why: the user's naming convention.
- Never commit real emails, names or addresses; use `user@example.com`. Why: git history is permanent and the repo may be public.
