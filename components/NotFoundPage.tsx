/** Shown inside the site shell when a page calls notFound(). Unmatched URLs use app/global-not-found.tsx. */
export default function NotFoundPage() {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeContent: "center", textAlign: "center", padding: 24, gap: 12 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>404: This page could not be found.</h1>
      <p><a href="/" style={{ color: "#315c51", fontWeight: 700, textDecoration: "underline" }}>GoVietStay home</a></p>
    </main>
  );
}
