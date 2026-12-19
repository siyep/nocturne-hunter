import { memo, useEffect, useRef } from "react";

const devices = [
  "M22 9 12 26h20ZM22 15v17M12 22l-4-6M32 22l4-6",
  "M13 27l9-16 9 16-9 5zM13 18l9 8 9-8M22 11v21",
  "M22 31V12M12 12v7l10 7 10-7v-7M16 10l6 7 6-7M17 30h10",
  "M24 10a10 10 0 1 0 8 16A12 12 0 0 1 24 10ZM30 10v9m-4-5h8",
  "M12 28h20l-2-15-5 6-3-10-3 10-5-6ZM17 24h10",
  "M11 22q11-15 22 0-11 15-22 0ZM22 10v4m0 16v4M22 19l3 3-3 3-3-3Z",
];
export function Crest({ code }: { code: string | null }) {
  const index = [
    "CN HK MO TW",
    "JP KR",
    "US CA MX",
    "DE NL FR GB UK IT ES CH",
    "SG AU IN TH ID MY",
  ].findIndex((g) => g.split(" ").includes(code?.toUpperCase() || ""));
  return (
    <svg
      aria-hidden
      className="crest"
      viewBox="0 0 44 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <path d="M3 6 22 2 41 6v15q0 13-19 24Q3 34 3 21Z" fill="var(--wash)" />
      <path d="M6 9v12q0 11 16 20 16-9 16-20V9" opacity=".45" />
      <path d={devices[index < 0 ? 5 : index]} />
    </svg>
  );
}
export function Hat() {
  return (
    <svg
      width="52"
      height="48"
      viewBox="0 0 64 56"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.6"
    >
      <path d="M15 26 23 6l16-3 9 17M17 20l28-5M2 30q25-16 60-10Q38 31 2 30ZM20 31l6 7-13 9 19-4 18 5-12-11 7-11M26 32l6 7 7-10" />
      <path d="m32 40 4 6-4 8-4-8z" fill="var(--blue)" />
    </svg>
  );
}
export function Pulse() {
  return (
    <svg
      className="pulse"
      viewBox="0 0 156 38"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M20 35C15 34 4 24 3 18q1-3 4 0l5 5-3-15q1-4 3 0l4 11-2-15q1-4 3 0l3 15V5q2-3 3 0l1 14 2-10q3-2 3 2l-1 15-4 9Z" />
      <path d="M12 25q7-9 15 0-8 8-15 0Z" />
      <circle cx="19.5" cy="25" r="2.2" fill="currentColor" />
      <path
        className="beat"
        d="M34 22h20l5-5 5 5h9l5-17 7 28 5-16 6 5h12l4-5 4 5h36"
      />
    </svg>
  );
}
export function Rampart() {
  return (
    <svg
      className="rampart"
      aria-hidden
      preserveAspectRatio="none"
      viewBox="0 0 1400 184"
    >
      <defs>
        <path id="tower" d="M0 158V53h-5L10 8V0v8l15 45h-5v105Z" />
      </defs>
      {[30, 83, 121, 182, 230, 1130, 1190, 1218, 1260, 1320, 1368].map(
        (x, i) => (
          <use
            key={x}
            href="#tower"
            transform={"translate(" + x + " " + (10 + ((i * 47) % 88)) + ")"}
          />
        ),
      )}
      <path d="M0 90 122 115 155 77 178 119 279 134 450 160 820 170 1130 127 1150 88 1170 133 1250 102 1280 62 1330 107 1400 93v91H0Z" />
    </svg>
  );
}
export const Dust = memo(function Dust({ night }: { night: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      visible = false;
    const draw = (t: number) => {
      if (t - last >= 1000 / 30) {
        last = t;
        ctx.clearRect(0, 0, el.width, el.height);
        ctx.fillStyle = night ? "#efd295" : "#7c5426";
        for (let i = 0; i < 24; i++) {
          ctx.globalAlpha = 0.26 + 0.19 * Math.sin(t / 1700 + i);
          ctx.beginPath();
          ctx.arc(
            ((i * 0.618) % 1) * el.width + 9 * Math.cos(i + t / 3200),
            el.height * (1 - ((i * 0.437 + t / (52000 + i * 2300)) % 1)),
            (i % 3) * 0.42 + 0.72,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(draw);
    };
    function sync() {
      cancelAnimationFrame(frame);
      if (
        visible &&
        !document.hidden &&
        !mq.matches &&
        !document.documentElement.hasAttribute("data-rest")
      )
        frame = requestAnimationFrame(draw);
    }
    const ro = new ResizeObserver(() => {
      el.width = el.clientWidth;
      el.height = el.clientHeight;
      sync();
    });
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      sync();
    });
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-rest"],
    });
    io.observe(el);
    ro.observe(el);
    document.addEventListener("visibilitychange", sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      mq.removeEventListener("change", sync);
    };
  }, [night]);
  return <canvas className="dust" ref={ref} aria-hidden />;
});
type Network = { saveData?: boolean; effectiveType?: string };
export function Panorama({
  night,
  quality,
}: {
  night: boolean;
  quality: unknown;
}) {
  const connection = (navigator as Navigator & { connection?: Network })
    .connection;
  const weak =
    connection?.saveData ||
    connection?.effectiveType?.includes("2g") ||
    quality === "preview";
  const file = (size: string) =>
    new URL(
      "../art/" + (night ? "night" : "day") + "-" + size + ".avif",
      import.meta.url,
    ).href;
  const figure = (size: string) =>
    new URL("../art/watch-" + size + ".avif", import.meta.url).href;
  return (
    <>
      <div className="art" aria-hidden>
        <img className="mist" alt="" src={file("mini")} />
        {!weak && (
          <img
            key={String(night)}
            alt=""
            fetchPriority="high"
            src={file("sm")}
            srcSet={
              quality === "small" || connection?.effectiveType === "3g"
                ? undefined
                : file("sm") + " 768w, " + file("lg") + " 1728w"
            }
            sizes="(max-width:720px) 100vw, 81vw"
            onError={(e) => (e.currentTarget.hidden = true)}
          />
        )}
      </div>
      <img
        className="hunter"
        aria-hidden
        alt=""
        src={figure(weak ? "mini" : "sm")}
        srcSet={
          weak || quality === "small" || connection?.effectiveType === "3g"
            ? undefined
            : figure("sm") + " 360w, " + figure("lg") + " 920w"
        }
        sizes="(max-width:720px) 210px, 430px"
        onError={(e) => (e.currentTarget.hidden = true)}
      />
    </>
  );
}
