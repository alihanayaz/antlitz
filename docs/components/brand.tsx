import { cn, Link } from "antlitz";
import { Logo } from "@/components/logo";

const pair =
  "not-typeset my-6 grid grid-cols-[repeat(auto-fit,minmax(min(20rem,100%),1fr))] gap-4";

export function Downloads({
  name,
  alt,
  className,
}: {
  name: string;
  alt: string;
  className: string;
}) {
  const files = [
    { file: `${name}.svg`, ground: "bg-neutral-50" },
    { file: `${name}-dark.svg`, ground: "bg-neutral-950" },
  ];

  return (
    <div className={pair}>
      {files.map(({ file, ground }) => (
        <figure key={file} className="flex flex-col gap-2">
          <div
            className={cn(
              "flex h-48 items-center justify-center border border-border",
              ground,
            )}
          >
            <img src={`/${file}`} alt={alt} className={className} />
          </div>
          <figcaption className="text-sm">
            <Link href={`/${file}`} download={`antlitz-${file}`}>
              {file}
            </Link>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const lines = Array.from({ length: 17 }, (_, i) => `M${i} 0V16M0 ${i}H16`);

export function Grid() {
  return (
    <div className={pair}>
      <div
        role="img"
        aria-label="The letter on a grid of 16 by 16 units. Its rows are 3, 4, 3, 2 and 4 units high, its columns 4, 8 and 4 units wide."
        className="grid grid-cols-[minmax(0,18rem)_auto] justify-center gap-4 border border-border p-4 font-mono text-xs"
      >
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="w-full">
          <Letter width={16} height={16} />
          <path
            d={lines.join("")}
            stroke="#808080"
            strokeOpacity={0.5}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="grid grid-rows-[3fr_4fr_3fr_2fr_4fr]">
          {[3, 4, 3, 2, 4].map((size, index) => (
            <span
              key={index}
              className="my-1 flex items-center border-s border-current ps-2"
            >
              {size}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-[4fr_8fr_4fr] text-center">
          {[4, 8, 4].map((size, index) => (
            <span key={index} className="mx-1 border-t border-current pt-1">
              {size}
            </span>
          ))}
        </div>
      </div>
      <div className="flex min-h-48 items-center justify-center border border-border">
        <div
          role="img"
          aria-label="The logo with 4 units free on every side."
          className="grid grid-cols-[1rem_minmax(0,17rem)_1rem] grid-rows-[1rem_auto_1rem] place-items-center bg-muted font-mono text-xs"
        >
          <span className="col-start-2">4</span>
          <span className="row-start-2">4</span>
          <Logo className="row-start-2 w-full bg-background" />
        </div>
      </div>
    </div>
  );
}

const formats = [
  { name: "Icon", width: 16, height: 16 },
  { name: "Share image", width: 40, height: 21 },
  { name: "Page", width: 22, height: 40 },
];

export function Formats() {
  return (
    <div className="not-typeset my-6 grid grid-cols-[16fr_40fr_22fr] items-end gap-4 md:gap-16">
      {formats.map(({ name, width, height }) => (
        <figure key={name} className="flex flex-col gap-2">
          <svg viewBox={`0 0 ${width} ${height}`} aria-hidden>
            <Letter width={width} height={height} />
          </svg>
          <figcaption className="text-sm text-foreground-subtle">
            {name}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Letter({ width, height }: { width: number; height: number }) {
  const stem = width - 4;

  return (
    <path
      d={`M0 0H${width}V${height}H0V7H${stem}V3H0ZM4 10V${height - 4}H${stem}V10ZM3 4H5V6H3ZM8 4H10V6H8Z`}
      fill="currentColor"
    />
  );
}
