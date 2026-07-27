# WORK

## Project

Accessible React Components Playground

## Technologies Used

- React
- TypeScript
- Vite

## Components Built

### 1. Modal Dialog
- Built from scratch without component libraries.
- Added ARIA attributes (`role="dialog"`, `aria-modal="true"`).
- Supports keyboard interaction.
- Escape key closes the dialog.
- Focus moves into the modal when opened.
- Focus returns to the trigger button when closed.
- Includes a simple focus trap.

### 2. Tabs
- Built from scratch.
- Uses `role="tablist"`, `role="tab"`, and `role="tabpanel"`.
- Supports keyboard navigation:
  - Left Arrow
  - Right Arrow
  - Home
  - End
  - Enter
  - Space

### 3. Disclosure
- Built from scratch.
- Uses `aria-expanded` and `aria-controls`.
- Keyboard accessible using native button behavior.

## Accessibility

The components were implemented following the WAI-ARIA Authoring Practices with a focus on keyboard accessibility and focus management.

## shadcn/ui

I configured the project for shadcn/ui. During initialization, the CLI encountered a Windows `EPERM` permission error after successfully validating Vite, Tailwind CSS v4, and the import alias. I reviewed the official shadcn/ui implementation and documented the comparison in `NOTES.md`.

## Status

Project completed successfully.