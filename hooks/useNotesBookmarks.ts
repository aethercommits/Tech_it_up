import { useProgress } from './useProgress';

export function useNotesBookmarks(slug: string) {
  const { progress, toggleBookmark, saveNote } = useProgress();
  const isBookmarked = progress.bookmarks.includes(slug);
  const note = progress.notes[slug] || '';
  return {
    isBookmarked,
    note,
    toggleBookmark: () => toggleBookmark(slug),
    saveNote: (val: string) => saveNote(slug, val),
  };
}
