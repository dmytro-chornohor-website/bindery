import type { Metadata } from "next";
import { Reader } from "@/components/reader/reader";

export const metadata: Metadata = { title: "A book made with Bindery" };

/** The book itself is in the URL after #, which is never sent to the server. */
export default function SharedBookPage() {
  return <Reader />;
}
