import { Link } from "react-router-dom";
import { PURPLE, BORDER } from "../constants.js";

export default function Nav() {
  return (
    <nav style={{ padding: "0 40px", height: 58, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, backgroundColor: "rgba(250,250,248,0.94)", backdropFilter: "blur(10px)" }}>
      <Link to="/" style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.02em", color: "inherit", textDecoration: "none" }}>Yours, Not Theirs</Link>
      <a href="#" style={{ fontSize: 13, fontWeight: 600, color: PURPLE, textDecoration: "none", letterSpacing: "-0.01em" }}>Build your Voice Signature →</a>
    </nav>
  );
}
