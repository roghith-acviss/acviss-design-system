/** Prefix for files in /public so images work on GitHub Pages sub-paths. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p: string) => `${BASE}${p}`;
/** Where the docs are published. Used in the files made for AI tools. */
export const SITE_URL = 'https://roghith-acviss.github.io/acviss-design-system';
export const GITHUB = 'https://github.com/roghith-acviss/acviss-design-system';
/** Designer's portfolio. The footer shows the name without a link when this is empty. */
export const PORTFOLIO = '';
/** Paste the Acviss Figma Community link between the quotes to switch the Figma buttons on. */
export const FIGMA_COMMUNITY_URL = '';
