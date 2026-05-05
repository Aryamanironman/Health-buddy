import type { Metadata } from "next";
import { inter, orbitron } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "DinoFit — AI Fitness Companion",
  description:
    "Raise and evolve your AI dinosaur companion by staying active. A futuristic fitness platform that turns your workouts into an epic adventure.",
  keywords: ["fitness", "AI", "dinosaur", "pet", "workout", "gamification"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${orbitron.variable} antialiased`}
    >
      <body className="min-h-screen bg-surface-900 text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
