import type { JobArt as JobArtName } from "@/content/jobs";

const stroke = {
  fill: "none",
  stroke: "#2A1712",
  strokeWidth: 7.5,
  strokeLinecap: "round" as const,
  strokeDasharray: "0 11.5",
};

export function JobArt({
  art,
  className = "mx-auto my-7 w-[86%]",
}: {
  art: JobArtName;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 300 200" aria-hidden="true" className={className}>
      {art === "browser" ? (
        <g {...stroke}>
          <path d="M46 20H254Q274 20 274 40V160Q274 180 254 180H46Q26 180 26 160V40Q26 20 46 20Z" />
          <path d="M26 56H274" />
          <path d="M60 92H150M60 116H130" />
          <path d="M60 148H116" />
          <path d="M184 92H240V150H184Z" />
        </g>
      ) : null}
      {art === "controller" ? (
        <g {...stroke}>
          <path d="M88 44Q150 34 212 44Q258 48 276 116Q290 172 256 178Q230 180 206 144Q150 136 94 144Q70 180 44 178Q10 172 24 116Q42 48 88 44Z" />
          <path d="M92 74V112M73 93H111" />
          <circle cx="204" cy="78" r="8" />
          <circle cx="228" cy="102" r="8" />
        </g>
      ) : null}
      {art === "phone" ? (
        <g {...stroke}>
          <path d="M112 8H188Q208 8 208 28V172Q208 192 188 192H112Q92 192 92 172V28Q92 8 112 8Z" />
          <path d="M138 28H162" />
          <path d="M116 60H184V104H116Z" />
          <path d="M116 130H184M116 154H160" />
        </g>
      ) : null}
    </svg>
  );
}
