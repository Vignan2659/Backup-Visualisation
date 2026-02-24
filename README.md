# ResticVault — Web-Based Backup & Disaster Recovery Dashboard

A modern, full-stack web application that provides an intuitive graphical interface for managing [Restic](https://restic.net/) backup operations. ResticVault simplifies backup management by offering a visual dashboard to create backups, browse snapshots, monitor job statuses, and visualize storage trends — eliminating the need to interact with Restic purely through the command line.

![Dashboard Screenshot](Screenshot%202025-10-14%20at%203.12.36%20PM.png)

---

## Features

- **Interactive Dashboard** — Overview of repositories, recent jobs, health status, and total storage at a glance
- **Backup Wizard** — Step-by-step guided workflow to select files, configure options, and run backups
- **Snapshot Browser** — Browse, filter, and restore from existing backup snapshots
- **Job Monitoring** — Track active, queued, completed, and failed backup jobs with real-time progress
- **Visual Analytics** — Line charts for backup trends, pie charts for storage distribution, and success rate tracking (powered by Recharts)
- **Repository Management** — Add, view, and manage backup repository configurations
- **Notification Preferences** — Configure alert channels for backup status updates
- **Settings Panel** — Retention policies, compression levels, auto-backup toggles, and concurrency limits
- **Dark / Light Theme** — Fully themed UI with toggle support
- **Responsive Layout** — Collapsible sidebar, mobile-friendly design

---

## Tech Stack

| Layer        | Technology                                                    |
|--------------|---------------------------------------------------------------|
| Frontend     | React 18, TypeScript, Vite                                    |
| UI Library   | shadcn/ui (Radix UI primitives), Tailwind CSS, Lucide Icons   |
| Charts       | Recharts                                                      |
| Routing      | Wouter                                                        |
| State/Data   | TanStack React Query, React Hook Form, Zod                    |
| Animation    | Framer Motion                                                 |
| Backend      | Node.js, Express.js, TypeScript                               |
| Backup Engine| Restic (CLI integration via `child_process`)                  |
| Database     | PostgreSQL (Neon Serverless), Drizzle ORM                     |
| Build Tools  | Vite, esbuild, tsx                                            |

---

## Project Architecture

```
+-----------------------------------------------------------+
|                     React Frontend                         |
|  Dashboard | Repositories | Snapshots | Jobs | Settings   |
|         (shadcn/ui + Tailwind + Recharts)                  |
+----------------------------+------------------------------+
                             |  REST API (/api/backup/*)
+----------------------------v------------------------------+
|                   Express.js Backend                       |
|         routes/backup.ts -> services/restic.ts             |
|              (command execution layer)                      |
+----------------------------+------------------------------+
                             |  CLI calls
+----------------------------v------------------------------+
|                   Restic Binary                            |
|     init | backup | snapshots | restore | forget           |
+-----------------------------------------------------------+
```

**Flow:** User interacts with the React UI -> API requests hit the Express backend -> Backend invokes the Restic CLI with appropriate flags -> Results are parsed and returned as JSON to the frontend.

---

## Repository Structure

```
├── client/                  # Frontend application
│   ├── index.html           # Entry HTML file
│   └── src/
│       ├── App.tsx           # Root component with routing
│       ├── components/       # Reusable UI components
│       │   ├── AppSidebar.tsx        # Navigation sidebar
│       │   ├── BackupCharts.tsx      # Dashboard analytics charts
│       │   ├── BackupJobCard.tsx     # Job status card component
│       │   ├── BackupWizard.tsx      # Multi-step backup creation wizard
│       │   ├── DashboardStats.tsx    # Summary stat cards
│       │   ├── FileTreePicker.tsx    # File/folder selection tree
│       │   ├── SnapshotBrowser.tsx   # Snapshot list & restore UI
│       │   └── ui/                   # shadcn/ui base components
│       ├── hooks/            # Custom React hooks
│       ├── lib/              # Utility functions & query client
│       ├── pages/            # Route-level page components
│       └── services/
│           └── backupService.ts  # API client for backup operations
├── server/                  # Backend application
│   ├── index.ts             # Express server entry point
│   ├── config.ts            # Environment variable loader
│   ├── routes/backup.ts     # Backup REST API endpoints
│   └── services/restic.ts   # Restic CLI wrapper service
├── shared/
│   └── schema.ts            # Shared Drizzle ORM schemas & Zod types
├── .env.example             # Environment variable template
├── drizzle.config.ts        # Drizzle ORM configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── vite.config.ts           # Vite build configuration
└── package.json             # Dependencies & scripts
```

---

## Installation & Setup

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Restic** installed and available in PATH ([Install Restic](https://restic.readthedocs.io/en/latest/020_installation.html))

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Vignan2659/Backup-Visualisation.git
   cd Backup-Visualisation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   ```env
   PORT=3002
   NODE_ENV=development
   RESTIC_REPOSITORY=/path/to/your/restic/repo
   RESTIC_PASSWORD=your_secure_password
   RESTIC_BINARY_PATH=restic
   ```

4. **Initialize the database** *(optional, if using PostgreSQL)*
   ```bash
   npm run db:push
   ```

---

## How to Run

### Development Mode
```bash
npm run dev
```
This starts both the Express backend and Vite dev server. Open [http://localhost:5174](http://localhost:5174) in your browser.

### Production Build
```bash
npm run build
npm start
```

---

## Sample Output

The dashboard displays:
- **Stat Cards** — Repository count, last backup time, health percentage, total storage used
- **Active Jobs** — Real-time progress bars showing files processed and data transferred
- **Backup Trend Charts** — Weekly line charts for backup frequency and data size
- **Storage Distribution** — Pie chart showing allocation across repositories
- **Success Rate Graph** — 7-day success rate trend line
- **Job History Table** — Tabular view with status badges (Running / Completed / Failed / Queued)

---

## Contributors

| Name                  | Role        |
|-----------------------|-------------|
| **Vignan Karthikeya** | Developer   |
| **Contributor 2**     | Developer   |

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Suggestions for Improvement

- Connect charts to live data from the Restic backend instead of static mock data
- Add user authentication (JWT or session-based) for multi-user deployments
- Implement WebSocket-based real-time job progress updates
- Add unit and integration tests (Vitest for frontend, Jest/Supertest for backend)
- Containerize with Docker for easier setup and deployment