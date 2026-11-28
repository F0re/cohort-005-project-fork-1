import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraft = {
  length: number;
  maxLength: number;
  tooLong: boolean;
  unsaved: boolean;
  canSave: boolean;
};

export function describeDraft(draft: string, savedBody: string): NoteDraft {
  // The server trims a note before it checks and stores it, so the length,
  // the limit and the saved comparison all apply to the trimmed text.
  const trimmed = draft.trim();
  const tooLong = trimmed.length > MAX_NOTE_LENGTH;
  const unsaved = trimmed !== savedBody;
  // The save action rejects a blank note, so there is no point offering it.
  const blank = trimmed.length === 0;

  return {
    length: trimmed.length,
    maxLength: MAX_NOTE_LENGTH,
    tooLong,
    unsaved,
    canSave: unsaved && !tooLong && !blank,
  };
}
