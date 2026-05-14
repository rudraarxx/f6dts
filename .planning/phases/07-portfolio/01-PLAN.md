# Phase 7 Plan: Project Portfolio

## Objective
Replace the `/projects` placeholder with a dynamic, filterable case study directory and implement a rich detail page template.

## Proposed Changes

### [MODIFY] [projects/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(projects)/projects/page.tsx)
- Transform into a dynamic grid layout.
- Implement client-side state (`useState`) to filter projects by category: `All`, `BIM`, `Structural`, `Management`.
- Cards will feature dark image placeholders, project title, category tag, and an animated hover overlay revealing a "View Case Study" button.

### [NEW] [projects/high-rise-bim/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(projects)/projects/high-rise-bim/page.tsx)
- Detail page for a sample BIM project (e.g., "Commercial High-Rise BIM Coordination").
- **Layout**: 
  - Hero section with project title and technical background.
  - Side panel containing metadata (Client, Scale, Services: LOD 400).
  - Main body detailing the Challenge, Solution, and Results.

### [NEW] [projects/industrial-audit/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(projects)/projects/industrial-audit/page.tsx)
- Detail page for a sample Structural Audit project (e.g., "Heavy Industrial Plant Assessment").

## Execution Steps
1. Build the filterable grid in `/projects/page.tsx`.
2. Create the detailed sample case study for the BIM project.
3. Create the detailed sample case study for the Industrial Audit project.
4. Verify animations and filtering logic.

## Verification Plan
### Automated Tests
- Build verification via `npm run build`.
### Manual Verification
- Click category filters on the `/projects` page and ensure the grid updates smoothly without a page refresh.
- Click a project card to verify it navigates to the detailed case study page.
- Ensure the detail page layout is responsive.
