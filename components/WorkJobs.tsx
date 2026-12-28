import { earlierRoles, jobs, type Job } from "@/content/jobs";
import { JobArt } from "@/components/JobArt";
import { SitePicture } from "@/components/SitePicture";

const TINT: Record<Job["tint"], string> = {
  glass: "linear-gradient(#FFFBF4 62%, #F1F6F5 78%, #D6EAF1 100%)",
  pink: "linear-gradient(#FFFBF4 62%, #FFF1F2 78%, #FFDCE8 100%)",
  mint: "linear-gradient(#FFFBF4 62%, #F2F7EF 78%, #D8EEDC 100%)",
};

function JobRow({ job, reverse }: { job: Job; reverse: boolean }) {
  return (
    <article
      className={`work-row flex flex-wrap items-center gap-x-16 gap-y-8 ${
        reverse ? "work-row-reverse" : ""
      }`}
    >
      <div
        className={`min-w-0 flex-[1_1_460px] rounded-[24px] px-3.5 pt-3.5 shadow-card ${
          job.screenshots?.length ? "pb-3.5" : "pb-10"
        }`}
        style={{ backgroundImage: TINT[job.tint] }}
      >
        {job.screenshots?.length ? (
          <div
            className={`grid gap-2 ${
              job.screenshots.length > 1 ? "grid-cols-2" : "grid-cols-1"
            }`}
          >
            {job.screenshots.map((shot) => (
              <SitePicture
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                className={`block w-full rounded-[14px] ${
                  job.screenshots && job.screenshots.length > 1
                    ? "aspect-[3/4] object-cover"
                    : "h-auto"
                }`}
                sizes="(max-width: 900px) 100vw, 460px"
                loading="eager"
              />
            ))}
          </div>
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[14px] bg-[#F3EEE5]">
            <JobArt art={job.art} className="mx-auto w-[72%]" />
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
        <h2
          className={`m-0 flex flex-wrap items-baseline gap-x-2 font-medium tracking-[-0.02em] ${
            job.note
              ? "text-[32px] leading-[1.1]"
              : "text-[40px] leading-[1.05]"
          }`}
        >
          {job.company}
          {job.note ? (
            <span className="text-[19px] leading-[1.2] font-normal tracking-normal">
              {job.note}
            </span>
          ) : null}
        </h2>
        <p className="m-0">
          <span className={`role-highlight role-highlight-${job.tint}`}>{job.title}</span>,{" "}
          <span className="italic">{job.years}</span>
          <br />
          {job.tags.join(", ")}
        </p>
        {job.summary ? (
          <p className="m-0 text-[25px] leading-[1.36] text-pretty">{job.summary}</p>
        ) : null}
        {job.brands ? (
          <div className="mt-1 flex flex-col gap-3 text-[17px] leading-[1.35]">
            {job.brands.map((brand) => (
              <div key={brand.name}>
                <p className="m-0 font-medium">{brand.name}:</p>
                <ul className="m-0 mt-0.5 flex list-disc flex-col gap-0.5 pl-5">
                  {brand.did.map((item) => (
                    <li key={item} className="list-item py-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : job.did ? (
          <ul className="m-0 mt-1 flex list-disc flex-col gap-0.5 pl-5 text-[17px] leading-[1.35]">
            {job.did.map((item) => (
              <li key={item} className="list-item py-0">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        {job.result ? <p className="m-0">Result: {job.result}</p> : null}
      </div>
    </article>
  );
}

export function WorkJobs() {
  return (
    <>
      <section className="pt-6 pb-6 md:pt-16 md:pb-[72px]">
        <h1 className="sr-only md:not-sr-only md:m-0 md:text-[clamp(48px,6vw,80px)] md:leading-none md:font-medium md:tracking-[-0.03em]">
          work
        </h1>
      </section>
      <section aria-label="Jobs" className="flex flex-col gap-[104px] pb-28">
        {jobs.map((job, index) => (
          <JobRow key={job.slug} job={job} reverse={index % 2 === 1} />
        ))}
      </section>
      <section className="pb-28">
        <h2 className="mt-0 mb-6 text-[34px] leading-[1.1] font-medium tracking-[-0.02em]">
          before and between
        </h2>
        <ul className="m-0 list-none p-0">
          {earlierRoles.map((role) => (
            <li
              key={role.company}
              className="flex flex-wrap gap-x-8 gap-y-0.5 border-t-4 border-dotted border-glass py-4"
            >
              <strong className="min-w-0 flex-[1_1_220px] text-[24px] leading-[1.25] font-medium">
                {role.company}
              </strong>
              <span className="min-w-0 flex-[1_1_260px]">{role.title}</span>
              <span className="min-w-0 flex-[2_1_320px]">{role.detail}</span>
              <span className="w-[84px] shrink-0 whitespace-nowrap">{role.years}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
