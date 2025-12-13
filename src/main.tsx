import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import App from "./App.tsx";
import ScriptGenerationPage from "./pages/ScriptGenerationPage.tsx";
import ChatPage from "./pages/ChatPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<App />} />
        <Route path="script" element={<ScriptGenerationPage />} />
        <Route path="chat" element={<ChatPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
