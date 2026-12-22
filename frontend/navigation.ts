export interface NavItem {
  label: string;
  href: string;
  icon: string;
  shortcut?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', icon: 'home', shortcut: 'G H' },
  { label: 'Roadmap', href: '/roadmap', icon: 'map', shortcut: 'G R' },
  { label: 'Lessons', href: '/lessons', icon: 'book', shortcut: 'G L' },
  { label: 'Simulations', href: '/simulations', icon: 'cpu', shortcut: 'G S' },
  { label: 'Playground', href: '/playground', icon: 'terminal', shortcut: 'G P' },
  { label: 'Projects', href: '/projects', icon: 'rocket', shortcut: 'G B' },
  { label: 'Flashcards', href: '/flashcards', icon: 'layers', shortcut: 'G F' },
  { label: 'Dashboard', href: '/dashboard', icon: 'award', shortcut: 'G D' },
];

export const SHORTCUT_HELP = [
  { keys: 'Ctrl / ⌘ + K', action: 'Open instant search across all lessons & projects' },
  { keys: 'T', action: 'Toggle AI Tutor assistant' },
  { keys: 'D', action: 'Toggle Dark / Light theme' },
  { keys: '?', action: 'Open keyboard shortcuts dialog' },
  { keys: 'Esc', action: 'Close active modal or drawer' },
];
