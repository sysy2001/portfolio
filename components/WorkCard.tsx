import { jobs, type Job } from "@/content/jobs";
import { JobArt } from "@/components/JobArt";
import { SitePicture } from "@/components/SitePicture";

const TINT: Record<Job["tint"], string> = {
  glass: "linear-gradient(#FFFBF4 62%, #F1F6F5 78%, #D6EAF1 100%)",
  pink: "linear-gradient(#FFFBF4 62%, #FFF1F2 78%, #FFDCE8 100%)",
  mint: "linear-gradient(#FFFBF4 62%, #F2F7EF 78%, #D8EEDC 100%)",
};

const DOT: Record<Job["tint"], string> = {
  glass: "#8FC3D8",
  pink: "#F39DBF",
  mint: "#92CAA0",
};

export function WorkCard({ job }: { job: Job }) {
  return (
    <article
      tabIndex={0}
      className="work-card relative flex flex-col rounded-[24px] p-7 shadow-card"
      style={{ backgroundImage: TINT[job.tint] }}
    >
      <span
        aria-hidden="true"
        className="absolute top-[-15px] left-[calc(50%-15px)] h-[30px] w-[30px] rounded-full bg-cream"
      />
      {job.screenshots?.length ? (
        job.screenshots.length > 1 ? (
          <div className="mb-6 grid grid-cols-2 gap-2">
            {job.screenshots.map((shot) => (
              <SitePicture
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                className="block aspect-[3/4] w-full rounded-[14px] object-cover"
                sizes="(max-width: 768px) 50vw, 220px"
              />
            ))}
          </div>
        ) : (
          <div className="relative mb-6">
            <div className="invisible grid grid-cols-2 gap-2" aria-hidden="true">
              <div className="aspect-[3/4]" />
              <div className="aspect-[3/4]" />
            </div>
            <SitePicture
              src={job.screenshots[0].src}
              alt={job.screenshots[0].alt}
              className="absolute inset-0 h-full w-full rounded-[14px] object-contain"
              sizes="(max-width: 768px) 100vw, 420px"
            />
          </div>
        )
      ) : (
        <JobArt art={job.art} />
      )}
      <div
        aria-hidden="true"
        className="relative mb-6 border-t-[5px] border-dotted"
        style={{ borderColor: DOT[job.tint] }}
      >
        <span className="absolute top-[-17px] left-[-43px] h-[30px] w-[30px] rounded-full bg-cream" />
        <span className="absolute top-[-17px] right-[-43px] h-[30px] w-[30px] rounded-full bg-cream" />
      </div>
      <h3
        className="m-0 flex flex-nowrap items-baseline gap-x-2 text-[clamp(26px,2.6vw,34px)] leading-none font-medium tracking-[-0.02em]"
      >
        {job.company}
        {job.note ? (
          <span className="text-[clamp(13px,1.4vw,16px)] leading-[1.2] font-normal tracking-normal">
            {job.note}
          </span>
        ) : null}
      </h3>
      <p className={`mt-1 ${job.summary ? "mb-4" : "mb-6"}`}>
        {job.tags.map((tag) => `(${tag})`).join(" ")}
      </p>
      {job.summary ? (
        <p className="mb-6 min-h-[5.6em] text-[21px] leading-[1.4] text-pretty">
          {job.summary}
        </p>
      ) : null}
      <p className="mt-auto mb-0 text-[17px] leading-[1.6]">
        Role:{" "}
        <span className={`role-highlight role-highlight-${job.tint}`}>
          {job.title}
        </span>
        <br />
        Year: <span className="italic">{job.years}</span>
        {job.result ? (
          <>
            <br />
            Result: {job.result}
          </>
        ) : null}
      </p>
    </article>
  );
}

export function WorkCards() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,310px),1fr))] gap-7">
      {jobs.map((job) => (
        <WorkCard key={job.slug} job={job} />
      ))}
    </div>
  );
}
