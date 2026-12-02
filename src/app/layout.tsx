import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { ShaderBackground } from "@/components/ui/shader-background";
import { color } from "@/design/tokens";
import "lenis/dist/lenis.css";
import "./globals.css";

const ui = Plus_Jakarta_Sans({ variable: "--font-ui", subsets: ["latin"], display: "swap" });
const book = Newsreader({
  variable: "--font-book",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: { default: "Bindery: bring an idea, leave with a book", template: "%s · Bindery" },
  description:
    "Answer a few questions and Bindery writes your book, designs the cover and hands you a PDF and a link to share. No writing or design skills needed.",
  robots: { index: false, follow: false },
  // A shared link (to the app or to a finished book) shows a proper preview card in messengers and email.
  metadataBase: new URL("https://bindery-flax.vercel.app"),
  openGraph: {
    type: "website",
    siteName: "Bindery",
    title: "Bindery: bring an idea, leave with a book",
    description:
      "Answer a few questions and Bindery writes your book, designs the cover and hands you a PDF and a link to share.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Bindery: bring an idea, leave with a book" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: color.bgCanvas };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${ui.variable} ${book.variable}`}>
      <body className="min-h-dvh">
        <ShaderBackground className="pointer-events-none fixed inset-0 -z-10 size-full" />
        {children}
      </body>
    </html>
  );
}
