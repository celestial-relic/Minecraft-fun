import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Max's Wifey | Minecraft × Anime Portfolio",
  description: "An immersive Minecraft-inspired anime portfolio experience. Explore a cherry blossom biome filled with interactive elements, game mechanics, and stunning visuals.",
  keywords: ["portfolio", "minecraft", "anime", "cherry blossom", "interactive", "web developer"],
  authors: [{ name: "Sahil Vishwakarma" }],
  openGraph: {
    title: "Max's Wifey | Interactive Portfolio",
    description: "Step into a cherry blossom biome — an interactive Minecraft × Anime portfolio experience.",
    type: "website",
    images: ["/images/scene.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Max's Wifey | Interactive Portfolio",
    description: "Step into a cherry blossom biome — an interactive Minecraft × Anime portfolio experience.",
    images: ["/images/scene.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.cursors-4u.net/cursors/animated/cute-ears-doll-girl-9aaba74d-32.css"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
