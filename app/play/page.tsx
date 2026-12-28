import type { Metadata } from "next";
import { LegacyRedirect } from "@/components/LegacyRedirect";

export const metadata: Metadata = {
  title: "Playground · Sangyu Chen",
  alternates: { canonical: "/playground/" },
  robots: { index: false, follow: true },
};

export default function PlayMovedPage() {
  return <LegacyRedirect to="/playground/" label="playground" />;
}
