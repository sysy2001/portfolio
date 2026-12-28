import { WorkCards } from "@/components/WorkCard";

export function HomeWork() {
  return (
    <section
      id="work"
      className="flex scroll-mt-10 flex-col gap-11 pt-[88px] pb-32"
    >
      <h2 className="m-0 text-[clamp(32px,4.2vw,56px)] leading-none font-medium tracking-[-0.02em]">
        selected work
      </h2>
      <WorkCards />
    </section>
  );
}
