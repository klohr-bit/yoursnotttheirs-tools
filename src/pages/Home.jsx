import { Link } from "react-router-dom";
import Nav from "../components/Nav.jsx";
import { PURPLE, BG, BORDER, TEXT, MUTED } from "../constants.js";

export default function Home() {
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", backgroundColor: BG, minHeight: "100vh", color: TEXT }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } ::selection { background: #EDE9FE; } .hover-dim:hover { opacity: 0.82; }`}</style>
      <Nav />
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "88px 32px 40px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 7, backgroundColor: "#EDE9FE", color: PURPLE, fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", padding: "4px 12px 4px 10px", borderRadius: 100, marginBottom: 28 }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: PURPLE, flexShrink: 0 }} />
          Yours, Not Theirs — Free Tools
        </div>
        <h1 style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.038em", marginBottom: 20, color: "#080808" }}>
          Write in your voice.{" "}<span style={{ color: PURPLE }}>Not theirs.</span>
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: "#505050", marginBottom: 40, maxWidth: 500 }}>
          AI tools default to a generic voice — performed intimacy, pseudo-depth, hedge phrases, manufactured enthusiasm. Most of it is invisible until someone shows you. Start with the free diagnostic.
        </p>
        <Link to="/writing-defaults" className="hover-dim" style={{ display: "inline-block", backgroundColor: PURPLE, color: "#FFF", padding: "14px 28px", borderRadius: 10, fontSize: 14, fontWeight: 700, textDecoration: "none", letterSpacing: "-0.015em" }}>
          Find My AI Writing Defaults →
        </Link>
      </div>
      <footer style={{ borderTop: `1px solid ${BORDER}`, padding: "24px 32px", textAlign: "center", marginTop: 80 }}>
        <p style={{ fontSize: 13, color: "#C0BEB8" }}>A <strong style={{ color: MUTED, fontWeight: 600 }}>Yours, Not Theirs</strong> project. <span style={{ color: "#D0CEC8" }}>yoursnottheirs.com</span></p>
      </footer>
    </div>
  );
}
