# Feature 5: Contribution Flow

## Overview
Implemented the **"/submit"** page to allow users to add or update hospital data. This feature uses a form-based interface with client-side validation.

## Components Implemented

### 1. SubmitPage (`app/submit/page.tsx`)
- **Route**: `/submit`
- **Form Library**: `react-hook-form` + `zod` for validation.
- **UI Components**: Shadcn `Form`, `Input`, `Textarea`, `Checkbox`, `RadioGroup` (custom styled), `Card`.
- **Fields**:
  - **Hospital Name**: Text (min 2 chars).
  - **Type**: Federal / State / Private / Teaching.
  - **Address**: Text Area (min 5 chars).
  - **Equipment**: Checkbox Grid (Must select at least one).
  - **Contributor Info**: Name/Handle (Optional).
  - **Notes**: Text Area (Optional).

### 2. User Feedback
- **Validation**: Inline error messages for missing or invalid fields.
- **Success State**: Uses `sonner` toast notification to confirm submission.
- **Navigation**: Redirects to Home (`/`) after 2 seconds on success.

### 3. Integration
- **Entry Point**: Added a "Contribute Data" button to the `SearchPanel` on the main map view.
- **Layout**: Wrapped in `Toaster` provider in `app/layout.tsx` to support notifications.

## Verification
- **Lint**: Passed.
- **Build**: Passed.
- **Type Safety**: Zod schema ensures strict typing for form values.
