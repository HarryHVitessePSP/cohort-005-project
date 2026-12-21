import { describeDraft, type NoteDraftStatus } from "./lib/draft";

export type { NoteDraftStatus };

/**
 * What the Note editor shows for a draft: the character count against the
 * limit, whether it differs from the saved Note, and whether Save is allowed.
 * Mirrors the rules the save-note action enforces, so the Student finds out
 * before posting rather than after.
 */
export function noteDraftStatus(
  draft: string,
  savedBody: string | null
): NoteDraftStatus {
  return describeDraft(draft, savedBody);
}
