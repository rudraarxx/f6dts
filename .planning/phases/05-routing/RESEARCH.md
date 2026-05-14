# Phase 5 Research: Route Group Stubbing

## Next.js Route Groups
- Route groups in Next.js `(folderName)` allow organizing routes without affecting the URL path.
- We have `(courses)`, `(services)`, and `(projects)` ready from initialization.
- **Pattern**: Inside each group, we need a standard `page.tsx` that exports a simple React component.
- **Header/Footer**: Because these route groups share the same root `layout.tsx`, they automatically inherit the `Navbar` and `Footer` created in Phase 1.

## Aesthetic Requirements for Stubs
- Blank white pages look broken. Even stub pages should look premium.
- Use the `bg-background` and our grid utilities to maintain the dark mode theme.
- A simple centered heading with a "Construction/Drafting" metaphor fits the AEC portal theme perfectly (e.g., "Drafting this section...").

## Internal Linking
- The `Navbar.tsx` we built already points to `/services`, `/courses`, and `/projects`.
- By creating `src/app/(services)/services/page.tsx`, `src/app/(courses)/courses/page.tsx`, and `src/app/(projects)/projects/page.tsx`, the links will resolve correctly.
- Wait, route groups don't add to the URL path. If the folder is `src/app/(services)/page.tsx`, the URL is `/`. This conflicts with the marketing home page at `src/app/(marketing)/page.tsx`.
- **Correction**: Route groups share the root path space. To have a `/services` URL, we need `src/app/(services)/services/page.tsx` or simply `src/app/services/page.tsx`.
- Let's verify the directory structure. If we have `src/app/(services)`, any folder inside becomes the route. So we must create `src/app/(services)/services/page.tsx`.
