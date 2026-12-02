// The guide's FIRST address (until 2026-09-16; then /field-guide on this blog; since
// 2026-12-01 its own site). Forwards straight to the new site, so an old link never
// takes two redirects in a row.
// GitHub Pages can't send a real 301, so this is an instant <meta refresh> (which Google
// treats as a permanent redirect) plus a canonical link, both in the static HTML.
export const metadata = {
  alternates: { canonical: "https://fieldguidetothinking.com/" },
};

export default function Moved() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=https://fieldguidetothinking.com/" />
      <a href="https://fieldguidetothinking.com/">https://fieldguidetothinking.com/</a>
    </>
  );
}
