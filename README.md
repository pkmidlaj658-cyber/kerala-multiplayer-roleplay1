# KERALA MULTIPLAYER ROLEPLAY (KMRP)

## Run locally
1. Install Node.js.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Render test deployment
Create a **Web Service** from this GitHub repository and choose the Free instance if it is offered. Build command: `npm install`. Start command: `npm start`.

Set these environment variables in the service settings:
- `ADMIN_USER`: choose a private admin username.
- `ADMIN_PASSWORD`: use a strong, unique password and do not share it.

Admin page: `/admin` (browser will ask for the credentials).

## Important storage note
This demo stores submissions in `applications.json` on the service filesystem. Free hosting filesystems may be temporary and can reset during redeploy/restart. Do not use this version for important or permanent applications. A persistent database or paid persistent storage is needed for reliable long-term records.

Do not collect applicants' real names, exact birth dates, home addresses, passwords, or other unnecessary personal details.
