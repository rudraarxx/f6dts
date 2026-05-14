# Phase 1 Plan: Brand Foundation & Core Layout

## Objective
Implement the technical "Blueprint" identity and core layout structure.

## Proposed Changes

### [MODIFY] [globals.css](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/globals.css)
- Define the technical dark theme using CSS variables (`--background`, `--foreground`, `--primary`, `--accent`, etc.).
- Add a subtle grid background utility.

### [MODIFY] [tailwind.config.ts](file:///Users/rupesh_sontakke/personal_dev_code/f6/tailwind.config.ts)
- Map the new color variables to Tailwind tokens.
- Add "Geist" and "JetBrains Mono" fonts.

### [NEW] [Navbar.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/components/layout/Navbar.tsx)
- Professional navigation bar with links to Courses, Services, and Projects.
- Technical aesthetic with thin borders and subtle animations.

### [NEW] [Footer.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/components/layout/Footer.tsx)
- Information-dense footer with engineering contact details and SEO links.

### [MODIFY] [layout.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/layout.tsx)
- Integrate Navbar and Footer.
- Set default background and font classes.

## Execution Steps
1. **Update Styles**: Refine `globals.css` and `tailwind.config.ts` for the "Blueprint" theme.
2. **Component Creation**: Build `Navbar` and `Footer` in `src/components/layout`.
3. **Layout Integration**: Update root `layout.tsx` to include the new components.
4. **Visual Audit**: Verify the basic technical look.

## Verification Plan

### Automated Tests
- `npm run dev` to check for compilation errors.
- Visual check of Navbar responsiveness.

### Manual Verification
- Ensure dark mode is active by default.
- Verify navigation links are correctly mapped to route groups.
