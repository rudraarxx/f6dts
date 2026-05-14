# Phase 6 Plan: Engineering Services Hub

## Objective
Build out the comprehensive professional services directory and individual technical detail pages for B2B engineering clients.

## Proposed Changes

### [NEW] [layout.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(services)/layout.tsx)
- Create a specific layout for the `(services)` route group.
- Implement a sticky left-hand sidebar displaying a navigation list of all services, allowing users to easily jump between technical offerings without returning to the index.

### [MODIFY] [services/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(services)/services/page.tsx)
- Transform the placeholder into a rich index directory.
- Display detailed cards for each service, listing sub-categories (e.g., BIM -> Clash Detection, 4D Scheduling) and direct links to the detail pages.

### [NEW] [services/bim/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(services)/services/bim/page.tsx)
- Detail page for BIM Implementation. Include methodologies, LOD specifications, and software stack.

### [NEW] [services/engineering/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(services)/services/engineering/page.tsx)
- Detail page for Engineering Design.

### [NEW] [services/audit/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(services)/services/audit/page.tsx)
- Detail page for Structural Audit.

### [NEW] [services/pm/page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(services)/services/pm/page.tsx)
- Detail page for Project Management.

## Execution Steps
1. Create the `(services)/layout.tsx` with the sidebar.
2. Build the detailed `/services` index page.
3. Scaffold the 4 detail pages with premium technical typography and layouts.
4. Verify routing between the sidebar and the pages.

## Verification Plan
### Automated Tests
- Build verification via `npm run build`.
### Manual Verification
- Navigate to `/services` and check the index grid.
- Click into `/services/bim` and verify the sticky sidebar remains visible and functional on desktop screens.
