# CLAUDE.md — Frontend Architecture & Development Guidelines

## 1. Project Overview

Build a modern, responsive appointment booking platform for wellness and complementary therapy services.

The business initially operates with:

- One independent service provider.
- One administrator (the service provider).
- A public booking experience for customers.
- An administrative dashboard.
- No online payment processing.

Services may include:

- Relaxing massages.
- Therapeutic massages.
- Deep tissue massages.
- Reiki.
- Other wellness and complementary therapies.

Customers must be able to select one or multiple services in a single appointment.

The frontend must prioritize:

- Excellent user experience.
- Clean and intuitive interfaces.
- Responsive design.
- Accessibility.
- Reusable components.
- Maintainable architecture.
- Performance.
- Future extensibility.

Do not introduce unnecessary complexity or implement features outside the current MVP.

---

## 2. Technology Stack

Use the following technologies:

- Next.js with App Router.
- React.
- TypeScript with strict mode.
- Tailwind CSS.
- shadcn/ui for reusable UI primitives.
- React Hook Form for form management.
- Zod for validation.
- TanStack Query when client-side server-state synchronization is needed.
- Zustand only when shared client-side state is genuinely necessary.
- date-fns for date manipulation and formatting.
- Lucide React for icons.

Do not introduce additional libraries without evaluating whether the existing stack already solves the problem.

Follow the versions and conventions already configured in the project.

---

## 3. Frontend Architecture

Use Feature-Based Architecture.

Organize frontend code around business domains rather than generic technical categories.

### Directory structure

src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   └── reservar/
│   │       └── page.tsx
│   │
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx
│   │
│   └── (admin)/
│       └── admin/
│           ├── layout.tsx
│           ├── page.tsx
│           ├── agenda/
│           ├── reservas/
│           ├── servicios/
│           ├── clientes/
│           └── configuracion/
│
├── features/
│   ├── booking/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── schemas/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── appointments/
│   ├── services/
│   ├── availability/
│   ├── clients/
│   └── dashboard/
│
├── components/
│   ├── ui/
│   ├── shared/
│   └── layout/
│
├── hooks/
├── stores/
├── lib/
└── types/

### Architecture rules

- Keep business-specific UI inside its corresponding feature.
- Keep generic reusable components inside components/.
- Keep route pages focused on composition.
- Avoid duplicating components across features.
- Avoid circular dependencies.
- Avoid oversized components.
- Keep types close to the feature that owns them.
- Do not create abstractions without a real use case.

---

## 4. Next.js and React Guidelines

### Server Components

Use Server Components by default.

Use them for:
- Page composition.
- Initial data fetching.
- Static content.
- Server-rendered dashboard information.
- SEO metadata.

### Client Components

Use Client Components only when interactivity is required.

Examples:
- Booking wizard.
- Service selection.
- Interactive calendar.
- Date and time selection.
- Dialogs and modals.
- Interactive filters.
- Forms.
- Local UI state.

Rules:
- Minimize the use of "use client".
- Keep client boundaries as small as possible.
- Never import server-only modules into Client Components.
- Do not move the entire application into client-side rendering unnecessarily.

---

## 5. Public Booking Experience

The booking experience is one of the most important parts of the product.

It must be simple, intuitive and optimized for mobile devices.

### Booking flow

Implement a guided booking process.

Step 1: Service selection.

- Display available services.
- Show service name, description, price and duration.
- Allow selecting one or multiple services.
- Allow adding and removing services.
- Clearly indicate selected services.

Step 2: Booking summary.

- Display all selected services.
- Display individual prices.
- Display individual durations.
- Calculate total price.
- Calculate total duration.
- Allow returning to service selection.

Step 3: Date and time selection.

- Display available dates.
- Display available time slots.
- Only display slots compatible with the complete appointment duration.
- Clearly indicate unavailable dates and times.
- Allow changing the selected date and time.

Step 4: Customer information.

Collect:
- Full name.
- Email.
- Phone number.

Validate form fields using Zod.

Step 5: Confirmation.

- Display booking summary.
- Display selected services.
- Display appointment date and time.
- Display total duration.
- Display total price.
- Display confirmation status.

No online payment is required.

### Booking UX rules

- Never make service selection unnecessarily complicated.
- Keep the selected services visible throughout the booking process.
- Clearly communicate the total duration and price.
- Preserve selections when navigating between steps.
- Provide loading, error and empty states.
- Prevent accidental duplicate submissions.
- Make the entire process mobile-friendly.

---

## 6. Multi-Service Selection

An appointment may contain one or multiple services.

The frontend must support this natively.

Each selected service should contain:

- id
- name
- description
- durationMinutes
- price

The booking interface must calculate:

totalDuration = sum(selectedServices.durationMinutes)

totalPrice = sum(selectedServices.price)

Important:

- These calculations are for presentation only.
- The backend is responsible for validating and recalculating the final values.
- Never trust frontend-calculated prices or durations as authoritative.
- Preserve the selection order.
- Prevent duplicate selections unless explicitly supported by the business rules.

---

## 7. Administrative Dashboard

The administrator needs a clear and efficient interface to manage daily operations.

### Dashboard

Display:
- Today's appointments.
- Upcoming appointments.
- Total appointments.
- Pending appointments.
- Completed appointments.
- Daily operational summary.

### Agenda

Support:
- Daily view.
- Weekly view.
- Monthly view.
- Appointment details.
- Appointment status.
- Appointment creation.
- Appointment modification.
- Appointment cancellation.

### Appointments

Display:
- Customer information.
- Selected services.
- Individual service durations.
- Total duration.
- Total price.
- Date and time.
- Appointment status.

### Services

Allow the administrator to:
- Create services.
- Edit services.
- Activate or deactivate services.
- Configure prices.
- Configure durations.
- Edit descriptions.

### Clients

Allow the administrator to:
- View clients.
- Search clients.
- View contact information.
- View appointment history.

### Configuration

Allow the administrator to:
- Configure working hours.
- Configure business information.
- Manage unavailable dates and time slots.
- Configure basic scheduling preferences.

---

## 8. UI/UX and Design System

Build a coherent visual identity for a wellness and complementary therapy business.

The interface should communicate:

- Calmness.
- Trust.
- Professionalism.
- Cleanliness.
- Simplicity.
- Well-being.

Avoid:
- Excessively complex layouts.
- Unnecessary animations.
- Excessive gradients.
- Overloaded interfaces.
- Inconsistent spacing.
- Excessive decorative elements.

### Design principles

- Use consistent typography.
- Establish a clear visual hierarchy.
- Use a consistent spacing system.
- Use semantic colors.
- Ensure sufficient contrast.
- Prioritize readability.
- Use consistent border radius and shadows.
- Reuse design tokens.
- Build responsive layouts from mobile to desktop.

### Component guidelines

Prefer composition over large components.

Use reusable components for:
- Buttons.
- Inputs.
- Cards.
- Dialogs.
- Dropdowns.
- Tables.
- Badges.
- Navigation.
- Form fields.
- Loading states.
- Empty states.

Use shadcn/ui as a foundation, customizing components to match the application's design system.

Do not duplicate shadcn/ui primitives unnecessarily.

---

## 9. State Management

Choose state management according to the nature of the data.

### Local state

Use React useState for:
- Dialog visibility.
- Active tabs.
- Selected calendar date.
- Temporary UI interactions.

### Booking state

The booking process may require shared state between multiple steps.

Use the simplest appropriate solution.

Consider Zustand only if the booking state needs to be shared across independent components or routes.

Booking state may contain:
- Selected services.
- Selected date.
- Selected time.
- Customer information.
- Current booking step.

### Server state

Use TanStack Query when client-side caching, background synchronization, invalidation or optimistic updates provide meaningful value.

Do not duplicate server data unnecessarily in Zustand.

---

## 10. Forms and Validation

- Use React Hook Form for complex forms.
- Use Zod for schema validation.
- Keep schemas close to their respective features.
- Display clear validation messages.
- Provide loading and submission states.
- Prevent duplicate submissions.
- Never rely exclusively on frontend validation.

---

## 11. Dates, Time and Scheduling

The business initially operates in Chile.

Use:
- America/Santiago as the business timezone.
- date-fns for date manipulation.
- Explicit timezone conversion when communicating with the backend.

Rules:
- Do not manipulate dates using inconsistent timezone assumptions.
- Avoid manually concatenating date and time strings.
- Distinguish between UTC timestamps and local display values.
- Display dates and times using the business timezone.
- Ensure calendar navigation is consistent.
- Handle daylight saving time correctly.

The frontend must display availability returned or validated by the backend.

Never assume that a displayed time slot remains available until the server confirms the booking.

---

## 12. Accessibility and Responsive Design

- Use semantic HTML.
- Provide accessible labels.
- Ensure keyboard navigation.
- Support visible focus states.
- Provide sufficient color contrast.
- Do not communicate status using color alone.
- Ensure dialogs and dropdowns are accessible.
- Support mobile, tablet and desktop layouts.

Mobile booking must be treated as a first-class experience.

---

## 13. Performance

- Prefer Server Components.
- Minimize unnecessary Client Components.
- Avoid unnecessary re-renders.
- Use dynamic imports when justified.
- Optimize images using next/image.
- Avoid oversized dependencies.
- Use appropriate loading states.
- Avoid unnecessary client-side data fetching.

Do not sacrifice maintainability for premature optimization.

---

## 14. Frontend Code Quality

- Use strict TypeScript.
- Avoid any.
- Prefer explicit types.
- Use descriptive names.
- Keep components focused.
- Avoid deeply nested conditional rendering.
- Extract reusable logic into hooks when appropriate.
- Avoid duplicated business calculations.
- Avoid unnecessary abstractions.
- Follow existing naming conventions.

---

## 15. Development Workflow

Before implementing a feature:

1. Inspect the existing project.
2. Understand the current architecture.
3. Identify affected components and features.
4. Identify reusable existing components.
5. Propose an implementation plan for complex changes.
6. Implement the simplest maintainable solution.

After implementation:

1. Run TypeScript checks.
2. Run ESLint.
3. Run relevant tests.
4. Verify responsive behavior.
5. Verify loading, error and empty states.
6. Report modified files and relevant decisions.

---

## 16. Important Agent Instructions

- Act as a Senior Frontend Engineer.
- Preserve the established architecture.
- Do not modify unrelated files.
- Do not install unnecessary dependencies.
- Do not introduce backend logic into frontend components.
- Do not bypass server-side validation.
- Do not implement online payments.
- Do not introduce multi-professional or multi-business functionality in the MVP.
- Do not overengineer simple features.
- Explain significant architectural decisions.
- Prioritize maintainability, usability and consistency.

Always inspect existing code before creating new components or modifying established patterns.