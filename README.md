# Gooners Attend (Frontend)

Frontend web application for **Gooners Attend** (DCIT 323 — Group G36), built with React 19, TypeScript, Vite, Tailwind CSS v4, and React Router 7.

## Links
- **Live Staging App:** https://gooners-attend-frontend-deploy.vercel.app
- **Backend Repository:** https://github.com/DCIT323-MULTIMEDIA-AND-WEB-DESIGN-26-27/dcit323-project-g36-backend

## Getting started
1. Clone the assignment repository:
   ```bash
   git clone [https://github.com/DCIT323-MULTIMEDIA-AND-WEB-DESIGN-26-27/dcit323-project-g36-frontend.git](https://github.com/DCIT323-MULTIMEDIA-AND-WEB-DESIGN-26-27/dcit323-project-g36-frontend.git)
   cd dcit323-project-g36-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables (optional until backend routes and the Render URL are live):
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts
- `npm run dev` — start the local Vite dev server
- `npm run build` — build the production bundle to `dist/`
- `npm run preview` — preview the production build locally

## Deployment Notes
- All graded PRs and commits stay on `origin` (`dcit323-project-g36-frontend`).
- Production staging builds mirror `main` to a personal repository (`deploy`) for Vercel hosting without requiring org-level app installs.
- Once the backend API routes and Render URL are live, add `VITE_API_URL` in the Vercel project environment variables.

## Screenshots

- Desktop (`1280×720`, guest preview): `docs/screenshots/desktop.png`
- Mobile (`390×844`, guest preview): `docs/screenshots/mobile.png`

![Desktop view](./docs/screenshots/desktop.png)
![Mobile view](./docs/screenshots/mobile.png)