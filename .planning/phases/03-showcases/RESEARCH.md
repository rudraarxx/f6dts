# Phase 3 Research: Service & Course Showcases

## Component Architecture for AEC Showcases

### Services Grid
In engineering and AEC websites, services need to communicate trust and technical capability. 
- **Pattern**: A grid of "Feature Cards" or "Service Cards".
- **Visuals**: Use lucide-react icons (e.g., `Building`, `Layers`, `Hammer`, `DraftingCompass`) or subtle technical background patterns in the cards.
- **Interactions**: Hover effects that reveal a "Learn More" link or highlight the card with a technical border glow (using the `--tech-blue` or `--tech-cyan` variables).

### Courses / Training Hub
The training section needs to look like a professional academy rather than a generic e-commerce store.
- **Pattern**: Horizontal scroll or a tight grid for courses.
- **Data points**: Software name (Revit, Civil 3D), Level (Beginner, Advanced), and a small badge for "Certification".
- **Visuals**: Dark, muted background with the software logo or a technical wireframe icon.

### Social Proof (Logo Strip)
A critical element for B2B engineering services to establish credibility.
- **Pattern**: Infinite scrolling marquee of client/partner logos.
- **Visuals**: Grayscale or muted logos that invert/color on hover, keeping the dark mode aesthetic clean.

## Technical Implementation Notes
- **Framer Motion**: Use `staggerChildren` for the service cards to animate them in sequentially as they enter the viewport (`whileInView`).
- **Tailwind**: Utilize group-hover utilities to handle complex interactions within the cards.
- **Marquee**: We can build a simple CSS keyframe animation for the logo strip to avoid heavy JS dependencies for a simple infinite scroll.
