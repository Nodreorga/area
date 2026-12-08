import { Routes, Route } from "react-router";

import Login from "./pages/login.tsx"
import Home from "./pages/page.tsx"

export default function App() {
  return (
    <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/login" element={<Login />}/>
    </Routes>
  );
}
