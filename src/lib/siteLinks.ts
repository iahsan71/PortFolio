// Ahsan Afzal's public profiles. Only add a URL that has been confirmed.
export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/dev-ahsanafzal' },
  { id: 'x', label: 'X', href: 'https://x.com/devahsanafzal' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/devahsanafzal' },
  { id: 'devto', label: 'dev.to', href: 'https://dev.to/imahsan71' },
  { id: 'hashnode', label: 'Hashnode', href: 'https://ahsanafzal.hashnode.dev' },
] as const;

export const SOCIAL_URLS: string[] = SOCIAL_LINKS.map((l) => l.href);
