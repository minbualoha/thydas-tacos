import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thyda’s Tacos | Honolulu, Hawaiʻi",
  description:
    "L.A. street tacos, burritos, and Taco Tuesday specials from Thyda’s Tacos — the little trailer on Queen Street in Kakaʻako, Honolulu.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
