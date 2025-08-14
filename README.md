# FinDom Fines Web App

This is a fast, lightweight, secure web application for financial dominatrixes (DOMs) to conduct one-on-one live video sessions with submissives (subs), issue fines, and process payments.

## Project Structure

This project is a monorepo containing a frontend and a backend application, located under the `webapp/` directory.

```
fin-dom-fines/
├── webapp/
│   ├── frontend/    # SvelteKit, Tailwind CSS
│   ├── backend/     # Node.js, Fastify, Prisma
│   ├── package.json # Monorepo workspaces configuration
│   ├── package-lock.json
│   ├── tsconfig.json # Base TypeScript configuration
│   ├── .eslintrc.cjs # Shared ESLint configuration
│   └── .prettierrc.cjs # Shared Prettier configuration
├── .gitignore
└── README.md
```

## Tech Stack

*   **Frontend:** Svelte / SvelteKit, Tailwind CSS
*   **Backend:** Node.js + Fastify
*   **Database:** Neon (PostgreSQL-compatible) via Prisma, SQLite for local development
*   **Video:** LiveKit (WebRTC, end-to-end encrypted)
*   **Payments:** Paxum
*   **Hosting:** Frontend → Vercel, Backend → Render
*   **End-to-End Encryption:** For video streams and payments (HTTPS for payments)

## Getting Started

### Prerequisites

*   Node.js (LTS version recommended)
*   npm (comes with Node.js)
*   Git

### Local Development Setup

1.  **Clone the repository:**

    ```bash
    git clone <your-repo-url>
    cd fin-dom-fines
    ```

2.  **Install dependencies (from `fin-dom-fines/webapp/` directory):**

    ```bash
    cd webapp
    npm install
    ```

3.  **Backend Setup:**

    Navigate to the `backend` directory:

    ```bash
    cd backend
    ```

    Create a `.env` file for local database configuration:

    ```
    DATABASE_PROVIDER="sqlite"
    DATABASE_URL="file:./dev.db"
    ```

    Run Prisma migrations to set up your local database:

    ```bash
    npx prisma migrate dev --name init
    ```

    Start the backend server:

    ```bash
    npm start
    ```

4.  **Frontend Setup:**

    Navigate back to the `webapp` directory and then into `frontend`:

    ```bash
    cd ../frontend
    ```

    Start the frontend development server:

    ```bash
    npm run dev
    ```

    The frontend application should now be running, typically at `http://localhost:5173/`.

## Linting and Formatting

This project uses ESLint for linting and Prettier for code formatting. Configurations are set up at the monorepo root (`webapp/`).

To run linting:

```bash
npm run lint # (if added to package.json scripts)
```

To format code:

```bash
npm run format # (if added to package.json scripts)
```

## Testing

*   **Frontend Unit/Integration Tests:** Vitest
*   **Frontend E2E Tests:** Playwright
*   **Backend Unit/Integration Tests:** Vitest

(Further instructions on running tests will be added here.)

## Deployment

(Instructions for deploying to Vercel and Render will be added here.)

## Additional Features / Future Work

*   Multilingual support
*   Optional push notifications
*   Scalability for multiple DOMs, group sessions, additional currencies
*   Option for DOM to archive or auto-delete old session data
