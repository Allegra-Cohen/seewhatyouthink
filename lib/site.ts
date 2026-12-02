/** Site-wide constants shared by the root layout, post metadata and the sitemap. */

export const SITE_URL = "https://www.seewhatuthink.com";
export const SITE_NAME = "See what you think";
export const SITE_DESCRIPTION =
  "Allegra A. Beal Cohen's blog about knowledge curation, new interfaces, and large-scale qualitative data.";

/** The default link-preview thumbnail, used by any page (or post) that doesn't set its own. */
export const SITE_OG_IMAGE = {
  url: "/drawings/social_eye.png",
  width: 1200,
  height: 630,
};

/** The field guide's own site (moved off this blog in the site split, 2026-12-01). Every
 *  "field guide" link on the blog points here. */
export const FIELD_GUIDE_URL = "https://fieldguidetothinking.com/";
