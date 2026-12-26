import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aryan Shandilya | Video Editor & Graphic Designer",
  description:
    "A creative portfolio showcasing video editing, cinematic storytelling, reels, promotional edits and graphic design by Aryan Shandilya.",
  keywords: ["Video Editor", "Graphic Designer", "Aryan Shandilya", "Portfolio"],
  openGraph: {
    title: "Aryan Shandilya | Creative Portfolio",
    description: "Crafting visual stories. Designing digital experiences.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
