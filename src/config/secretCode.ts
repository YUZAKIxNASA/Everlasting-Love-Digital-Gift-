/**
 * ============================================================================
 * SERVER-ONLY SECRET PASSCODE CONFIGURATION
 * ============================================================================
 * This file is imported ONLY by `server.ts` so the secret passcode is NEVER
 * bundled into client-side JavaScript or exposed in the visible interface.
 *
 * HOW TO CHANGE YOUR SECRET CODE:
 * 1. Recommended: Set `SECRET_PASSCODE` in your environment / `.env` file
 *    (e.g., `SECRET_PASSCODE="1402"` — 4 to 8 numeric digits).
 * 2. Or edit `DEFAULT_SECRET_PASSCODE` below if running locally.
 *
 * SECURITY NOTE:
 * Passcode verification is handled server-side via `POST /api/verify-code`
 * using constant-time comparison (`crypto.timingSafeEqual`) and attempt rate
 * limiting. A frontend-only password check does not provide real access
 * protection; keep verification on the server whenever privacy matters.
 */
export const DEFAULT_SECRET_PASSCODE = '1402';

export function getConfiguredPasscode(): string {
  const envCode = process.env.SECRET_PASSCODE?.trim();
  if (envCode && /^\d{4,8}$/.test(envCode)) {
    return envCode;
  }
  return DEFAULT_SECRET_PASSCODE;
}
