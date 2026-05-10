import 'server-only'

import { addKlaviyoNewsletterSubscriber, hasKlaviyoNewsletterConfig } from '@/lib/klaviyo'

export async function addNewsletterSubscriber(email: string) {
  if (hasKlaviyoNewsletterConfig()) {
    return addKlaviyoNewsletterSubscriber(email)
  }

  // No Klaviyo configured — log and accept (form still confirms).
  // Wire NEXT_PUBLIC_KLAVIYO_LIST_ID + KLAVIYO_PRIVATE_KEY in production.
  console.log('[newsletter] subscriber accepted but no backend configured:', email)
  return { ok: true as const, fallback: true as const }
}
