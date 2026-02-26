import { Navigate, Route, Routes } from "react-router-dom";
import LangPage from "./routes/LangPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/es" replace />} />
      <Route path="/es" element={<LangPage lang="es" />} />
      <Route path="/en" element={<LangPage lang="en" />} />
      <Route path="*" element={<Navigate to="/es" replace />} />
    </Routes>
  );
}
