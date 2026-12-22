export function exportCurrentPageToPDF(title?: string): void {
  if (typeof window === 'undefined') return;
  const prevTitle = document.title;
  if (title) document.title = `${title} — AI Engineer Academy`;
  window.print();
  setTimeout(() => {
    document.title = prevTitle;
  }, 500);
}
