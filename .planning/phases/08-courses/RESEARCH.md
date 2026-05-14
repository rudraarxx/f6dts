# Phase 8 Research: Training Academy Hub

## B2C Education Architecture
Unlike the B2B services, the training academy targets individuals (students, aspiring engineers). The content needs to be highly structured, focusing on:
1. **Software/Tool**: What are they learning? (Revit, Civil 3D)
2. **Duration & Level**: How long does it take, and who is it for?
3. **Outcomes & Certification**: Will they get a certificate? What practical skills will they gain?

## Technical Implementation (Next.js)
- **Shared Layout**: Similar to `/services`, `/courses` will benefit from a dedicated `layout.tsx` with a sticky sidebar to easily jump between syllabi.
- **Index (`/courses`)**: A grid displaying course cards with clear metadata (Level, Duration, Certification).
- **Detail Template (`/courses/[slug]`)**: 
  - A structured syllabus breakdown (e.g., Week 1, Week 2, or Module 1, Module 2).
  - Use `shadcn/ui` Accordion or a simple list for the syllabus modules to keep it clean.
  - A prominent "Enroll Now" CTA that either links to the contact form with a pre-filled parameter or jumps to a dedicated enrollment section.

## Visual Design
- Maintain the dark "Blueprint" aesthetic but perhaps use slightly more vibrant, energetic accents (like amber or primary green) to denote learning and progression.
