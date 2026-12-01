import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { ShaderBackground } from "@/components/ui/shader-background";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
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
};

export const viewport: Viewport = { themeColor: "#f6f3ef" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${ui.variable} ${book.variable}`}>
      <body className="min-h-dvh">
        <ShaderBackground className="pointer-events-none fixed inset-0 -z-10 size-full" />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
