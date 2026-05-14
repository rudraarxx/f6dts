# Phase 1 Research: AEC/BIM Technical Identity

## Design Direction: "The Blueprint"
The portal should feel like a high-precision engineering tool. This is achieved through specific color strategies, typography, and architectural UI elements.

### Color Palette (Technical Dark Mode)
- **Primary Background**: Deep Navy (`#0C1120`) or Slate (`#0f172a`). Provides a premium, professional base.
- **Secondary Background (Cards/Panels)**: Slightly lighter slate (`#1e293b`) to show elevation.
- **Accents (AEC Themed)**:
  - **Electric Blue** (`#3b82f6`): Primary action color, represents technical clarity.
  - **Cyan/Neon** (`#06b6d4`): Secondary accent for "drawing lines" and highlights.
  - **Amber/Gold** (`#eab308`): For alerts or technical warnings (BIM audit style).
- **Text**:
  - Headings: Pure White (`#ffffff`) for maximum clarity.
  - Body: Muted Gray (`#94a3b8`) to reduce eye strain.

### UI Components & Motifs
- **Grid Backgrounds**: Subtle SVG patterns mimicking drafting paper or architectural grids.
- **Technical Borders**: 1px borders with subtle glows or dashed patterns.
- **Typography**: Clean sans-serif (Inter/Geist) with monospace accents (JetBrains Mono) for technical data.
- **Animations**: "Drawing line" effects for borders and loaders.

### Best Practices for Engineering Portals
- **Information Density**: Professional users expect data-rich but organized layouts.
- **Performance**: High Lighthouse scores are non-negotiable for "high-performance" branding.
- **Navigation**: Clear, multi-level navigation for complex services (Route Groups).

## Technical Implementation
- **Next.js 14**: Leveraging Server Components for speed.
- **Tailwind CSS**: Using CSS variables for the color palette.
- **Framer Motion**: Subtle, technical micro-animations.
