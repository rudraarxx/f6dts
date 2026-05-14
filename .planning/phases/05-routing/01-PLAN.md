# Phase 5 Plan: Route Group Stubbing

## Objective
Establish the primary URL routes (`/services`, `/courses`, `/projects`) preventing 404 errors from the global navigation, using premium "drafting" placeholder pages.

## Proposed Changes

### [NEW] [services/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(services)/services/page.tsx)
- Create a Next.js page component.
- Layout: Centered content with the `bg-grid-technical` background.
- Content: "Engineering Services: Drafting in progress."

### [NEW] [courses/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(courses)/courses/page.tsx)
- Create a Next.js page component.
- Layout: Centered content with the `bg-grid-technical` background.
- Content: "Training Academy: Syllabus under review."

### [NEW] [projects/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(projects)/projects/page.tsx)
- Create a Next.js page component.
- Layout: Centered content with the `bg-grid-technical` background.
- Content: "Project Portfolio: Compiling case studies."

## Execution Steps
1. Create `services` directory and `page.tsx` inside `src/app/(services)`.
2. Create `courses` directory and `page.tsx` inside `src/app/(courses)`.
3. Create `projects` directory and `page.tsx` inside `src/app/(projects)`.
4. Verify routing.

## Verification Plan
### Automated Tests
- Build verification via `npm run build`.
### Manual Verification
- Click on Services, Courses, and Projects in the Navbar to ensure they route to the new pages instead of throwing a 404.
