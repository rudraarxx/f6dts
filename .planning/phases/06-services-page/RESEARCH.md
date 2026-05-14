# Phase 6 Research: Engineering Services Hub

## Information Architecture for AEC Services
AEC (Architecture, Engineering, and Construction) B2B clients require detailed, highly technical information before committing to a consultation.

### 1. The Services Index (`/services`)
- **Purpose**: Serve as a directory bridging the gap between the marketing landing page and the deep-dive technical service pages.
- **Design Pattern**: A masonry or grid layout of highly detailed cards. Each card must list sub-services (e.g., under "BIM", list "Clash Detection", "4D Scheduling", "LOD 500 Modeling").

### 2. Service Detail Pages (`/services/[slug]`)
- **Purpose**: Provide granular technical specifications, methodology, and case study links for a specific service.
- **Layout**: 
  - **Sidebar Navigation**: A sticky left-hand sidebar for quick jumping between services without returning to the index.
  - **Main Content**: Technical write-up, software utilized (Revit, Navisworks), and expected deliverables.
  - **CTA**: Direct link to the consultation form.

## Next.js Implementation Strategy
- Use Next.js dynamic routes (`/services/[slug]/page.tsx`) or simply create the hardcoded pages if there are only 4 core services. Given the current scope (Engineering, BIM, Audit, PM), hardcoded pages are easier to optimize and custom-design.
- **Layout pattern**: Create a specific layout for the `(services)` route group: `src/app/(services)/layout.tsx` which includes the sticky sidebar.
