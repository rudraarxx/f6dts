# Phase 2 Plan: High-Performance Hero & Identity

## Objective
Create a high-impact, technical hero section that establishes the "AEC/BIM Portal" identity using professional animations.

## Proposed Changes

### [NEW] [Hero.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/components/sections/Hero.tsx)
- Large, precise typography using `Inter` and `JetBrains Mono`.
- SVG "Blueprint" animation using Framer Motion's `pathLength`.
- Interactive grid background with parallax effects.
- Clear primary CTA (Consultation/Training).

### [MODIFY] [page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(marketing)/page.tsx)
- Replace the default Next.js boilerplate with the new `Hero` component.
- Add a subtle background grid to the main container.

## Execution Steps
1. **Component Scaffolding**: Create `Hero.tsx` with basic layout.
2. **Animation Implementation**: Add Framer Motion effects (SVG drawing lines, staggered text entrance).
3. **Parallax Effects**: Implement mouse-tracking or scroll-based grid movement.
4. **Integration**: Update the marketing home page to showcase the Hero.

## Verification Plan

### Automated Tests
- Visual audit of animation performance (smooth 60fps).
- Check responsiveness on mobile vs desktop.

### Manual Verification
- Verify the "drawing line" effect triggers on load.
- Ensure CTA buttons are functional and accessible.
