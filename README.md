# JobTrack

JobTrack is a responsive job application tracker for organizing a job search in one place. Keep company and role details, track each application through the hiring process, and get a quick overview of your progress.

## What you can do

- **Track applications:** Add, edit, and delete entries with a company, role, location, application date, salary, job type, status, and notes.
- **Monitor your pipeline:** See total applications and counts for Applied, Interview, Selected, and Rejected on the dashboard.
- **Find applications quickly:** Search by company or role and combine the search with a status filter.
- **Sort by date:** View the oldest or newest applications first.
- **Focus on interviews:** Open a dedicated view of applications currently at the Interview stage.
- **Keep your data between visits:** Applications are saved in browser LocalStorage and restored after a refresh.
- **Use it on any screen:** The layout adapts to desktop, tablet, and mobile.

The application form requires a company, role, and application date. Job type can be Full-time or Internship; status can be Applied, Interview, Selected, or Rejected. A confirmation is shown before deleting an application.

## Tech stack

- React 18 with functional components and Hooks
- JavaScript (ES modules)
- Vite for development and production builds
- CSS for layout and responsive styling
- Lucide React for icons
- Browser LocalStorage for persistence

There is no backend or account system. Saved applications are local to the browser and device where they were entered; they do not sync across browsers or users. On first launch, JobTrack loads sample applications for demonstration. Clearing the browser's site data removes saved entries, and the sample set is loaded again on the next launch.

## Getting started

### Requirements

- Node.js and npm
- Git (optional, for cloning the repository)

### Install and run

Clone the repository and install dependencies:

```bash
git clone https://github.com/uday251210/JobTrack.git
cd JobTrack
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal (typically `http://localhost:5173`). In VS Code, run these commands from **Terminal → New Terminal** in the project folder.

### Production build

Build the static site:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project structure

```text
JobTrack/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── ApplicationCard.jsx
    │   ├── ApplicationForm.jsx
    │   ├── ApplicationList.jsx
    │   ├── FilterDropdown.jsx
    │   ├── SearchBar.jsx
    │   ├── Sidebar.jsx
    │   └── StatCard.jsx
    └── data/
        └── sampleApplications.js
```

`App.jsx` owns application state, persistence, dashboard statistics, and navigation. Reusable UI is split into components, while the initial demonstration entries live in `src/data/sampleApplications.js`.

## Available npm scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
