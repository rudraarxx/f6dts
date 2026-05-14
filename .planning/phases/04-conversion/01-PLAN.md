# Phase 4 Plan: Conversion & Lead Generation

## Objective
Implement the Contact/Inquiry section to capture leads for both Engineering Services and the Training Academy.

## Proposed Changes

### [NEW] [Contact.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/components/sections/Contact.tsx)
- Create a `Contact` section component.
- Implement a two-column layout:
  - Left column: Contact information (Email, Phone, Location) styled with technical icons.
  - Right column: A unified inquiry form using Shadcn UI inputs (`Input`, `Textarea`, `Button`).
- Include a visual dropdown/select or radio toggle for users to specify their interest: "Engineering Consultation" vs. "Course Enrollment".

### [MODIFY] [page.tsx](file:///Users/rupesh_sontakke/personal_dev_code/f6/src/app/(marketing)/page.tsx)
- Import and render the `Contact` component at the bottom of the marketing page, just above the footer.

## Execution Steps
1. **Component Scaffolding**: Build `Contact.tsx`.
2. **Form UI**: Implement the inputs with the technical dark theme focus states (`focus-visible:ring-tech-blue`).
3. **Integration**: Add it to `page.tsx`.
4. **Validation**: Test responsive layout and form aesthetics.

## Verification Plan
### Automated Tests
- Build test: `npm run build` to ensure no component errors.
### Manual Verification
- Verify form inputs have the correct styling on focus.
- Verify the section looks good on both desktop (split columns) and mobile (stacked).
