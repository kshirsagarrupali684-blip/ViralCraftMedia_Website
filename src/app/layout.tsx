import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Viral Craft | #1 UGC & Influencer Agency",
  description:
    "Launch your brand into virality with UGC & Influencer Ads. Top 1% creators, high-performing hooks, and turnkey solutions.",
  keywords: [
    "UGC agency",
    "influencer marketing",
    "viral video ads",
    "creator marketing",
    "Viral Craft",
  ],
  openGraph: {
    title: "Viral Craft | #1 UGC & Influencer Agency",
    description:
      "Launch your brand into virality with UGC & Influencer Ads. Top 1% creators, high-performing hooks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
                  if (mq.matches) {
                    document.documentElement.classList.add('reduce-motion');
                  }
                  mq.addEventListener('change', function(e) {
                    document.documentElement.classList.toggle('reduce-motion', e.matches);
                  });
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <div className="gradient-mesh">
          <div className="gradient-blob-2" />
        </div>
        <div className="noise-overlay" />
        <div className="relative z-10">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
