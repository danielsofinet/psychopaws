export const SITE_NAME = "Psychopaws";
export const SITE_DESCRIPTION =
  "Replays de webinaires en psychologie animale";

export const NAV_ITEMS = [
  { label: "Accueil", href: "/" },
  { label: "Replays", href: "/replays" },
  { label: "À propos", href: "/a-propos" },
] as const;

export const FOOTER_LINKS = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "CGV", href: "/cgv" },
  { label: "Confidentialité", href: "/confidentialite" },
] as const;

export const ADMIN_NAV = [
  { label: "Tableau de bord", href: "/admin" },
  { label: "Webinaires", href: "/admin/webinaires" },
  { label: "Commandes", href: "/admin/commandes" },
  { label: "Contenu", href: "/admin/contenu" },
] as const;
