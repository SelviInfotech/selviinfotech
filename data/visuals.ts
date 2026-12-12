/**
 * Service page banners. Original illustrations drawn for this site (see public/images/services).
 */
export const workImages = {
  "software-development": {
    src: "/images/services/software-development.svg",
    alt: "Illustration of a web app, a mobile app and notifications connected through a central platform to a database, reports and cloud services",
  },
  "mobile-app-development": {
    src: "/images/services/mobile-app-development.svg",
    alt: "Illustration of two phone screens, a home feed and a map, beside a notification, a growth chart and a location card",
  },
  "web-development": {
    src: "/images/services/web-development.svg",
    alt: "Illustration of a website in a browser window, with tablet and phone versions of the same page beside it",
  },
  "web-maintenance": {
    src: "/images/services/web-maintenance.svg",
    alt: "Illustration of a shield with a check mark, a site health dashboard with updates and uptime, a gear and a maintenance calendar",
  },
  training: {
    src: "/images/work/training.webp",
    alt: "A classroom session with people seated and listening",
  },
  "it-consulting": {
    src: "/images/services/it-consulting.svg",
    alt: "Illustration of a tangled set of systems becoming a clean layered architecture, with a four-step roadmap",
  },
} as const;

export type WorkImageKey = keyof typeof workImages;

export function workImage(slug: string) {
  if (slug in workImages) return workImages[slug as WorkImageKey];
  return workImages["software-development"];
}
