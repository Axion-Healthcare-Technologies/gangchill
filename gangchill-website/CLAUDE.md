# Gangchill corporate website: project brief (read first)

Astro 5 + Tailwind v4 + TypeScript. Run: `npm install`, `npm run dev`, `npm run build` (always build after edits). Deployed from GitHub to Vercel.

## Golden rule: content
Copy comes from a 31-page "Website Content & Creative Direction" PDF (not included). **Do not change, add or remove wording unless the owner asks.** Design and motion can change freely.
- Page copy: `src/data/site.ts` (all inner pages, rendered by `src/pages/[slug].astro`), homepage copy in `src/pages/index.astro`, form in `src/pages/contact.astro`.
- Claims must stay cautious: trade finance = "developing capability"; training = "to be confirmed"; sustainability = focus areas, not certified outcomes; partnership points are propositions, not verified outcomes. Organizational Profile table is intentionally NOT shown (needs management approval).
- Contact details live in `site.contact` (empty = hidden). Never imply activities Gangchill hasn't done (no stock photos as proof).

## Design system
Butterscotch on deep blue, matching the logo (`public/logo.png`, white on transparent).
Tokens in `src/styles/global.css`: brand #113a8d, deep #081d46, gold (butterscotch) #E2A24A, paper #FBF4E4, ink #263238. Fonts: Manrope (headings), Inter (body).
Motion lives in `src/scripts/fx.ts` (Lenis smooth scroll, GSAP ScrollTrigger). Hooks: `.rv` reveal, `data-split` headline, `data-words` scroll text, `data-parallax`, `data-timeline`, `.spot` card glow, `data-acc` expanding panels, `#flow` hero canvas, `#journey` pinned story, `data-magnetic` buttons.

## Rules for edits
- Mobile first: test narrow screens; use `svh` not `vh`; touch targets 44px+; keep the small "Menu" dropdown (owner prefers it).
- Respect `prefers-reduced-motion`; keep performance light on phones.
- Make targeted edits; don't rewrite whole files unnecessarily.

## Open items
Contact form has no backend (TODO in `contact.astro`); real photos and official contact details pending; content will be verified section by section against the PDF.
