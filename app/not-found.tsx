import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#041a21", color: "#f3f4f6", fontFamily: "system-ui, sans-serif", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: 48, fontWeight: 700, color: "#0085a3", margin: 0 }}>404</h1>
          <p style={{ color: "rgba(255,255,255,0.55)", marginTop: 8 }}>Page not found</p>
          <Link href="/" style={{ color: "#00a887", textDecoration: "none", marginTop: 16, display: "inline-block" }}>
            ← Go home
          </Link>
        </div>
      </body>
    </html>
  );
}
