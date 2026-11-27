import { SITE } from "@/content/site";

// Messages are delivered by Formspree (https://formspree.io), which emails them to the
// address set up on the form. Set NEXT_PUBLIC_FORMSPREE_ID to the form's id (the part after
// /f/ in its endpoint). It is read at build time, so on Vercel set it before deploying.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export const FORMSPREE_ENDPOINT = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : null;

/** Posts the form to Formspree. Resolves true only if Formspree accepted it. */
export async function sendToFormspree(data: FormData): Promise<boolean> {
  if (!FORMSPREE_ENDPOINT) return false;
  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Fallback used only while no Formspree id is configured: opens the visitor's email app. */
export function openMailApp(subject: string, body: string) {
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
