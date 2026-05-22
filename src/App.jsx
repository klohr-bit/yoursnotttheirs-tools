import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import WritingDefaults from "./pages/WritingDefaults.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/writing-defaults" element={<WritingDefaults />} />
    </Routes>
  );
}
