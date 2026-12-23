import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "form & field | Furniture for everyday living", description: "Thoughtfully made furniture for a life well lived." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
