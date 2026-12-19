import { invitation } from "../data";

export type SheetPayload =
  | { type: "rsvp"; name: string; attending: boolean; guests: number; invitedAs?: string }
  | { type: "wish"; name: string; message: string; invitedAs?: string };

/**
 * Sends a row to the Google Apps Script web app (see google-apps-script/Code.gs).
 * "text/plain" keeps this a simple request: Apps Script cannot answer a CORS preflight,
 * but its JSON reply is readable, so we only report success once the row was really saved.
 */
export async function sendToSheet(payload: SheetPayload) {
  const url = invitation.googleScriptUrl;
  if (!url) throw new Error("Google Sheets is not connected yet (googleScriptUrl is empty in app/data.ts).");
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...payload, page: window.location.href }),
  });
  const reply: { ok?: boolean; error?: string } = await res.json();
  if (!reply.ok) throw new Error(reply.error || "The sheet did not accept the entry.");
}
