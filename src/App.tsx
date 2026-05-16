import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { AcceptPage } from "@/pages/AcceptPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/accept/:id" element={<AcceptPage />} />
      </Routes>
    </Router>
  );
}
