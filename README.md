# Wedding Invitation — Malithma & Chalith

Next.js 15 + Tailwind CSS v4 + Framer Motion digital wedding invitation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit the content

All names, dates, events, venue, dress code and photos are in `app/data.ts`.
Images live in `public/photos` and `public/eucalyptus-seal`.

## Personalised links

- `/admin`: choose a prefix and guest name to generate a link and WhatsApp message.
- `/{guest name}`: e.g. `/Mr.%20Sanjaya` opens the invitation addressed to that guest.

## RSVP & wishes to Google Sheets

1. Open the spreadsheet, go to Extensions > Apps Script, paste in `google-apps-script/Code.gs` and save.
2. Run `setup` once. It creates the **RSVP** and **Wishes** sheets with headers.
3. Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
4. Put the `/exec` URL in `googleScriptUrl` in `app/data.ts`.

Wishes are saved to the sheet only; they are not shown on the website.
