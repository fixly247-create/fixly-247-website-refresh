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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site content (nav, services, reasons, client logos, contact, social URLs) lives in `src/lib/site.ts`; pages read from it so details stay consistent everywhere.
- Shared shell (header, footer, floating WhatsApp, page transition) lives in `src/routes/__root.tsx`; each page is its own route file with its own `head()`.
- Reusable visual effects are CSS classes in `src/styles.css` (`btn-fx`, `btn-orb`, `card-fx`, `exp-card`, `social-btn`, `field`…); components compose them instead of ad-hoc styles.
- The logo is rendered only through `src/components/site/Logo.tsx`; `onDark` swaps to the light-lettering file derived from the same original artwork, so no placement ever needs a plate behind it.
- The header is fixed and reads the tone of the section beneath it: full-width navy sections carry `data-header-tone="dark"`, and opening navy bands also use `hero-offset` so they sit under the header. Mark any new navy section the same way.
- Promotional CTAs follow the approved copy: header/mobile menu shows "Get Custom Pricing"; closing CTAs appear only where the approved copy defines them; no free-trial wording.
- The contact form's service options are a fixed list in `src/routes/contact.tsx`, not derived from `SERVICES`, because the approved copy left the form unchanged.
- Home "How it works" has `id="how-it-works"`; other pages link to it via `hash` instead of a separate page.
- Images are bundled files under `src/assets` imported directly (never `.asset.json` pointers or `/__l5e/` URLs) because the site is also deployed to Cloudflare, which cannot serve Lovable-hosted asset URLs; a test in `src/test/site-rules.test.ts` guards this.
- Enquiry validation and the Formspree endpoint/payload live in `src/lib/enquiry.ts`, covered by `src/test/site-rules.test.ts`.
- Entrance motion: opening hero bands use introParent/introChild from Reveal.tsx; scroll reveals pick an `effect` (up/left/right/zoom/image) to vary sections. Why: consistent, non-repetitive motion in one place.
