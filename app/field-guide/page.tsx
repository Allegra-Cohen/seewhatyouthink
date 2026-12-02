// The field guide's list of remarks lived here until 2026-12-01, when the guide moved to
// its own site. Old links and search results land here and are forwarded there.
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
