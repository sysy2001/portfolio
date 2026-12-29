import type { Metadata } from "next";
import { PlayBoard } from "@/components/PlayBoard";
import { DEFAULT_DESCRIPTION, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Playground · Sangyu Chen",
  description: DEFAULT_DESCRIPTION,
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
