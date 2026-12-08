# WolfHR Interview Fieldbook V3
Open index.html directly or deploy this folder to Vercel (framework preset Other, no build command). The site has 15 modules, first-person answers, five recall anchors per module, full module editing, search, theme, progress, print and JSON backup.

## Saving notes
Edit → Save changes stores notes in localStorage for the current browser and site origin. Backup → Export JSON / Import JSON transfers notes and progress manually. Edits do not modify the deployed HTML source.

## Optional cross-device cloud sync
1. Deploy the entire folder (including api/notes.js) to Vercel from a GitHub repository.
2. Create an Upstash Redis database and copy its REST URL and token.
3. In Vercel project Settings → Environment Variables, set UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, and STUDY_SYNC_PASSWORD (a long random password unique to this app). Redeploy.
4. Open Backup, enter the password and choose Save to cloud. On another device choose Load from cloud. Sync is explicit and replaces the entire saved copy, not a merge. Keep JSON backups. Do not share your password or put it in the HTML.

The sync API protects cloud backups with a password but does not make the static study content private. Use deployment access protection or remove employer-confidential content before publishing. noindex is not access control. The optional API has not been live-tested against your Vercel/Upstash account. No account or service is provisioned automatically.
