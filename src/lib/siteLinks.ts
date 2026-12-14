// Ahsan Afzal's public profiles. Only add a URL that has been confirmed.
export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/dev-ahsanafzal' },
  { id: 'x', label: 'X', href: 'https://x.com/devahsanafzal' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/devahsanafzal' },
  { id: 'devto', label: 'dev.to', href: 'https://dev.to/imahsan71' },
  { id: 'hashnode', label: 'Hashnode', href: 'https://ahsanafzal.hashnode.dev' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/iahsan71' },
  { id: 'medium', label: 'Medium', href: 'https://medium.com/@devahsanafzal' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597375863636' },
] as const;

export const SOCIAL_URLS: string[] = SOCIAL_LINKS.map((l) => l.href);
