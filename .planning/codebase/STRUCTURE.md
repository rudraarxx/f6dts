# Codebase Structure

## Directory Map
- `src/app/`: App Router root
  - `(marketing)/`: Route group for public landing pages
  - `(courses)/`: Route group for training content
  - `(services)/`: Route group for engineering services
  - `(projects)/`: Route group for portfolio/case studies
- `src/components/`: Shared components
  - `ui/`: Shadcn UI components
  - `layout/`: Layout components (Navbar, Footer)
  - `sections/`: Page-specific sections (Hero, Features)
- `src/lib/`: Utility functions and shared logic

## Key Files
- `src/app/globals.css`: Global styles with oklch variables
- `tailwind.config.ts`: Tailwind configuration with custom animations
- `components.json`: Shadcn UI configuration
