// Site-wide identity: the site's names and colour, and the person it belongs to.
// Lists shown on pages (skills, experience, credits…) live in src/content/ instead.

export const site = {
  name: "Paulo Bento's Lair",
  /** Used where space is short, e.g. under a home-screen icon. */
  shortName: "PB's Lair",
  /** Browser UI colour and app splash background (matches --color-sea-deep in global.css). */
  themeColor: '#14122b',
};

/** The site's owner: homepage banner, footer, review byline, RSS feed, social icons. */
export const profile = {
  name: 'Paulo Bento',
  role: 'Senior DevOps Engineer',
  location: 'Portugal',
  social: {
    linkedin: 'https://www.linkedin.com/in/pjbento',
    github: 'https://github.com/Paulo-B',
  },
  /** Also the default meta description of every page. */
  bio: 'Senior DevOps Engineer focused on cloud infrastructure, Kubernetes, and open-source. Currently at Synvert Xgeeks.',
};
