import type { Metadata } from "next";
import { WorkJobs } from "@/components/WorkJobs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work · Sangyu Chen",
  description:
    "Pacagen, MEandMine, and earlier roles in engineering, design, and teaching.",
  path: "/work/",
  image: "/og/work.png",
});

export default function WorkPage() {
  return (
    <div className="mx-auto w-full max-w-content px-[clamp(20px,4.4vw,60px)]">
      <WorkJobs />
    </div>
  );
}
