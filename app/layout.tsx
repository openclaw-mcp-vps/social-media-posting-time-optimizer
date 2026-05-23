import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PostTime — Find Optimal Social Media Posting Times",
  description: "Analyze audience engagement patterns to discover the best posting times for maximum reach on every social platform."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="46b02c97-f54d-47d6-8cab-8272a310c039"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
