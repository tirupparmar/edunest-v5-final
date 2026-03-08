# EduNest — Deployment Guide (Vercel)

## Backend Deployment (Render.com — FREE)

Vercel doesn't support Express backends well. Use Render for the backend.

### Deploy Backend to Render:
1. Go to render.com → New → Web Service
2. Connect your GitHub repo (push edunest-final/server to GitHub first)
3. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add all environment variables from `server/.env`
5. Change `FRONTEND_URL` to your Vercel frontend URL
6. Deploy → copy your Render URL (e.g. `https://edunest-api.onrender.com`)

### Deploy Frontend to Vercel:
1. Push the full project to GitHub
2. Go to vercel.com → New Project → Import your repo
3. Settings:
   - **Root Directory:** `.` (root)
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
4. Add Environment Variables:
   - `REACT_APP_BASE_URL` = `https://your-render-url.onrender.com/api/v1`
   - `REACT_APP_RAZORPAY_KEY` = your Razorpay key
5. Deploy!

### After both are deployed:
- Update `FRONTEND_URL` in Render backend env to your Vercel URL
- Update CORS in `server/index.js` to include your Vercel URL (already done!)
- Re-deploy backend

---

## Quick Vercel Config (already included in project)
The `vercel.json` handles React Router redirects automatically.
