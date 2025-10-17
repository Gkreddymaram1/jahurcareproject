# Jarurat Care — Patient Records Dashboard

A simple Next.js App Router app demonstrating:
- React hooks for state management
- SWR for data fetching and caching
- Accessible UI with responsive card grid
- Patients details dialog and local-only "Add New Patient" form
- Loading and error states

## Pages
- `/` Home
- `/patients` Patients list, search, details, add form (local state only)
- `/about` About the app
- `/api/patients` Mock API returning sample patients

## Notes
- This app uses shadcn/ui components already present in the project.
- No external database; "Add New Patient" mutates local client cache only.
- Deploy on Vercel for best results.
