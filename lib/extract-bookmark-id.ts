export function extractBookmarkId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const idFromQuery = trimmed.match(/[?&]id=([^&]+)/);
  if (idFromQuery) return idFromQuery[1];

  const idFromPath = trimmed.match(/\/bookmark\/([^/?#]+)/);
  if (idFromPath) return idFromPath[1];

  if (/^[a-zA-Z0-9-]+$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}
