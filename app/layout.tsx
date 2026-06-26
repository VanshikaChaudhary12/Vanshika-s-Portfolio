import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vanshika | Full Stack Developer",
  description: "Full Stack Developer specializing in building secure, scalable web applications. Expert in React, Node.js, and modern web technologies.",
  keywords: ["Full Stack Developer", "React Developer", "Node.js", "Web Developer", "Vanshika", "Software Engineer"],
  authors: [{ name: "Vanshika" }],
  openGraph: {
    title: "Vanshika | Full Stack Developer",
    description: "Full Stack Developer specializing in building secure, scalable web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
