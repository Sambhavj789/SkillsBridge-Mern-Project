const STORAGE_KEY = "skillsbridge_bookmarks";

export function getBookmarks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function toggleBookmark(id) {
  const current = getBookmarks();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors (e.g. private mode quota issues)
  }

  return next;
}
