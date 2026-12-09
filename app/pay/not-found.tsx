export default function PayLinkNotFound() {
  return (
    <main style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px", textAlign: "center" }}>
      <div style={{ maxWidth: 480 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#17352e", marginBottom: 12 }}>Payment link not available</h1>
        <p style={{ color: "#334155", lineHeight: 1.6 }}>
          This link is not valid or is no longer active. Please contact your GoVietStay manager for a new payment link.
        </p>
      </div>
    </main>
  );
}
