import { Routes, Route } from "react-router-dom";
import CrakkHome from "./pages/CrakkHome";
import CrakkProfile from "./pages/CrakkProfile";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CrakkHome />} />
      <Route path="/profile" element={<CrakkProfile />} />
    </Routes>
  );
}
