import { FORMSPARK_ID } from './config';

export interface RecallRequest {
  firstName: string;
  company: string;
  phone: string;
  wilaya: string;
  priority: string;
  privacyConsent: true;
  source: 'homepage_recall_form';
}

/**
 * Submission transport is kept in one place. If n8n is added later, route this
 * through a same-origin server endpoint; keep the n8n URL and credentials on
 * the server and never expose them in browser code or VITE_ environment vars.
 */
export async function submitRecallRequest(payload: RecallRequest): Promise<void> {
  const response = await fetch(`https://submit-form.com/${FORMSPARK_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      _subject: `Demande de rappel — ${payload.company}`,
    }),
  });

  if (!response.ok) {
    throw new Error(`Lead endpoint returned ${response.status}`);
  }
}
