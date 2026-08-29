"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ModeContext = createContext({ mode: "engineer", setMode: () => {} });

export function ModeProvider({ children }) {
  const [mode, setMode] = useState("engineer");

  useEffect(() => {
    const saved = window.sessionStorage.getItem("ys-mode");
    if (saved === "recruiter" || saved === "engineer") setMode(saved);
  }, []);

  useEffect(() => {
    window.sessionStorage.setItem("ys-mode", mode);
  }, [mode]);

  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
}

export function useMode() {
  return useContext(ModeContext);
}
