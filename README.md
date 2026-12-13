# Relay

Organize a release in three stages. Add tasks, advance or return them and remove finished work.

![Application preview](preview.png)

## Local setup

Use Node.js 24+ and npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000. For production builds run `npm run build` followed by `npm start`.

## How it works

Next.js App Router renders the React UI. GET and PUT /api/state use a random HTTP-only session cookie and parameterized SQLite statements. Changes stay in this browser session across reloads for up to 30 days. The local relay.sqlite file needs a persistent writable disk. Delete the file with the server stopped to clear all sessions.

This is a single-instance demo with sample data and a 500-item limit. Separate tabs use last-write-wins. Add account authentication, request limits and expired-session cleanup before opening it to public signups.
