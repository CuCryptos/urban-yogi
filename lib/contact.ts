import 'server-only'

import { sendResendContactEmail, hasResendContactConfig } from '@/lib/resend'

type ContactInput = {
  name: string
  email: string
  message: string
}

export async function saveContactInquiry(input: ContactInput) {
  if (hasResendContactConfig()) {
    return sendResendContactEmail(input)
  }

  // No backend configured — log and accept (form still gives confirmation UX).
  // Wire Klaviyo or Resend in production via env vars.
  console.log('[contact] inquiry received but no backend configured:', input.email)
  return { ok: true as const, fallback: true as const }
}
