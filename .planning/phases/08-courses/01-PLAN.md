# Phase 8 Plan: Training Academy Hub

## Objective
Establish the B2C educational pillar of the AEC portal by detailing the BIM software syllabus and training programs.

## Proposed Changes

### [NEW] [layout.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(courses)/layout.tsx)
- Create a specific layout for the `(courses)` route group.
- Implement a sticky left-hand sidebar containing navigation links for all training courses (Revit, Tekla, Civil 3D, Navisworks), mirroring the UX of the services section.

### [MODIFY] [courses/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(courses)/courses/page.tsx)
- Transform the stub into a rich index grid.
- Display course cards highlighting target audience, duration (e.g., 40 Hours), and certification status.

### [NEW] [courses/revit/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(courses)/courses/revit/page.tsx)
- Detail page for Revit Architecture Training.
- Include a structured syllabus breakdown (Module 1, Module 2, etc.) and an "Enroll Now" CTA.

### [NEW] [courses/tekla/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(courses)/courses/tekla/page.tsx)
- Detail page for Tekla Structures Training.

### [NEW] [courses/civil3d/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(courses)/courses/civil3d/page.tsx)
- Detail page for Civil 3D Training.

## Execution Steps
1. Create the `(courses)/layout.tsx` with the sticky sidebar.
2. Build the detailed `/courses` index grid.
3. Scaffold the detail pages with syllabus modules and enrollment CTAs.
4. Verify routing and responsive layout.

## Verification Plan
### Automated Tests
- Build verification via `npm run build`.
### Manual Verification
- Navigate to `/courses` and verify the index grid.
- Click into `/courses/revit` and ensure the sidebar functions correctly.
- Verify the syllabus modules are clearly legible and the "Enroll Now" buttons stand out.
