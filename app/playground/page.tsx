import type { Metadata } from "next";
import { PlayBoard } from "@/components/PlayBoard";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Playground · Sangyu Chen",
  description:
    "Games, sites and objects I made to see what would happen. Hung out to dry, newest first.",
  path: "/playground/",
  image: "/og/play.png",
});

export default function PlayPage() {
  return (
    <div className="mx-auto w-full max-w-content px-[clamp(20px,4.4vw,60px)]">
      <PlayBoard />
    </div>
  );
}
