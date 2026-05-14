# Phase 4 Research: Conversion & Lead Generation

## Best Practices for B2B AEC Conversion
- **Clear Intent**: B2B clients (construction firms, aspiring BIM professionals) don't "buy now"; they "request a consultation" or "get a quote".
- **Frictionless Forms**: Keep forms simple. Name, Email, Service/Course Interest, and a short message.
- **Visual Trust**: Forms should look secure and professional. Inputs should have clear focus states that match the technical aesthetic (e.g., a glowing blue border).
- **Dual CTA**: We have two distinct audiences (B2B Engineering Services vs. B2C Training). The conversion section must route them appropriately.

## Design Implementation Strategy
- **Layout**: A split-screen or two-column layout. One side for Engineering inquiries, the other for Training inquiries, or a unified form with a prominent "Interest" dropdown.
- **Component Stack**: Utilize `shadcn/ui` components for the form: `Input`, `Textarea`, `Select`, `Button`.
- **Aesthetic**: Dark mode cards with 1px borders. Focus states should use `ring-tech-blue` or `ring-tech-cyan` to maintain the blueprint vibe.

## Technical Requirements
- **Next.js Form Actions**: For now, the form can be a visual stub or use a simple `mailto:` or console log, as backend integration is usually handled in a later infrastructure phase.
- **Validation**: Use HTML5 validation or simple React state for immediate visual feedback.
