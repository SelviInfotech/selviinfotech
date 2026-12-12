/**
 * People shown on the About page and the homepage.
 * Add a member by adding an object here. Put the photo in public/images/team/
 * and set `photo`; without one, a monogram tile is shown.
 * Only list people who have agreed to be named on the public site.
 */
export type TeamMember = {
  name: string;
  role: string;
  note: string;
  /** Longer text, shown on the About page. Falls back to note. */
  bio?: string;
  photo: string | null;
  photoAlt?: string;
};

export const team: TeamMember[] = [
  {
    name: "Kumaran",
    role: "Founder & Managing Director",
    note: "Leads the studio’s project work and its training programs.",
    bio: "Kumaran founded Selvi Infotech to close the gap between the software companies need and the people who can build and look after it. He leads the studio’s project work and its training programs.",
    // Add a professional portrait later: save it as public/images/team/kumaran.webp and set photo to that path.
    photo: null,
    photoAlt: "Kumaran, Founder and Managing Director of Selvi Infotech",
  },
];

export const teamExperience = "13+";
