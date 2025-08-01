"use client";
import "./globals.css";
import { ThemeProvider } from "@/context/themeContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
