# Phase 7 Research: Project Portfolio

## B2B Portfolio Architecture
When a corporate client reviews an AEC firm, they look for specific proof points:
1. **Scale**: What size of projects can the firm handle?
2. **Complexity**: Can they manage multi-disciplinary coordination (BIM)?
3. **Outcomes**: Did they deliver on time and solve structural challenges?

## Technical Implementation (Next.js)
- **Index (`/projects`)**: A masonry grid or a staggered list view. A "Bento Box" UI style fits the technical aesthetic well, allowing images of different aspect ratios to tessellate cleanly.
- **Filtering**: We need a way to filter projects by category (BIM, Structural, PM). We can do this client-side using simple React state since the initial project count will likely be low.
- **Detail Template (`/projects/[slug]`)**: 
  - Hero image of the completed project/BIM model.
  - Project Data Sidebar: Client, Location, Scale, Services Provided, Software Used.
  - Content Area: The challenge, the solution (methodology), and the results.

## Visual Design
- The portfolio should be highly visual. Even if we don't have final images yet, we can use elegant placeholders with architectural wireframes or gradients.
- Hover states on the index grid should reveal the project name and a brief summary, perhaps sliding up from the bottom of the card.
