import type { Metadata } from "next";
import { Studio } from "@/components/studio/studio";

export const metadata: Metadata = { title: "Your book" };

export default function CreatePage() {
  return <Studio />;
}
