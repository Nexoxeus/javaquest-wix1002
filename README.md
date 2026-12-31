# JavaQuest — Zero to Viva 3 Academy (WIX1002)

A visual, gamified, hands-on Java learning app backed by **real OpenJDK (`javac` / `java`)** execution, mapped to WIX1002 lectures, Tutorials 1–6, [FSKTM Coders WIX1002](https://fsktmcoders.github.io/wix1002), and all 6 Boss Challenges from Viva 3 Set C.

## Run Locally
Double-click `start_academy.bat`, or run:
```bash
node server.js
```
Then open **http://localhost:3456**.

## Deploy Anywhere (GitHub → Render / Railway)
Because JavaQuest runs real `javac` and `java`, GitHub Pages alone cannot execute the backend — deploy the Docker container from GitHub instead:

1. **Push this folder to a new GitHub repo** (e.g. `javaquest-wix1002`):
   ```bash
   git remote add origin https://github.com/<your-username>/javaquest-wix1002.git
   git push -u origin main
   ```
2. **Deploy free on Render** (easiest):
   - Go to https://render.com and sign in with GitHub.
   - Click **New → Blueprint** (reads `render.yaml` automatically) or **New → Web Service** (select **Docker**).
   - Pick your `javaquest-wix1002` repo and click **Apply / Deploy**.
   - You'll get a live public HTTPS link (e.g. `https://javaquest-wix1002.onrender.com`) that works on phone, tablet, and any laptop!
   - *(On Render's free tier, the server sleeps after ~15 min of inactivity and wakes up in ~20–30 seconds on the first visit.)*
3. **Or deploy on Railway**:
   - Go to https://railway.com → **New Project → Deploy from GitHub Repo** → select `javaquest-wix1002`. Railway automatically detects the `Dockerfile` and exposes your URL.
