# Phase 3 Plan: Service & Course Showcases

## Objective
Implement the Services, Courses, and Logo Strip sections on the marketing landing page to communicate f6's core offerings.

## Proposed Changes

### [NEW] [Services.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/components/sections/Services.tsx)
- Create a `Services` section component.
- Implement a 2x2 or 4-column CSS grid of service cards (Engineering Design, BIM Implementation, Structural Audit, Project Management).
- Use `framer-motion` for staggered entrance animations (`whileInView`).
- Cards will feature a dark glassmorphic look with glowing tech accents on hover.

### [NEW] [Courses.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/components/sections/Courses.tsx)
- Create a `Courses` highlights section.
- Design course cards highlighting software (Revit, Civil 3D, Navisworks) with technical badges.
- Include a "View All Courses" CTA.

### [NEW] [LogoStrip.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/components/sections/LogoStrip.tsx)
- Create an infinite marquee component to display partner/client logos or supported technologies (Autodesk, Bentley, etc.).
- Add Tailwind keyframes for the marquee animation in `tailwind.config.ts`.

### [MODIFY] [page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(marketing)/page.tsx)
- Import and render `LogoStrip`, `Services`, and `Courses` below the `Hero` component.

### [MODIFY] [tailwind.config.ts](file:///Users/rupesh_sontakke/personal_dev_code/f6/tailwind.config.ts)
- Add keyframes and animation definition for `marquee`.

## Execution Steps
1. **Logo Strip**: Add animation config, build `LogoStrip.tsx`.
2. **Services**: Build `Services.tsx` with animated cards.
3. **Courses**: Build `Courses.tsx` with training highlight cards.
4. **Integration**: Wire them all up in the `page.tsx` marketing route.

## Verification Plan
### Automated Tests
- Check `npm run dev` for compilation.
### Manual Verification
- Scroll down the page to ensure `whileInView` animations trigger correctly.
- Verify the logo marquee loops infinitely without breaking.
- Ensure all cards look premium and adhere to the dark mode palette.
