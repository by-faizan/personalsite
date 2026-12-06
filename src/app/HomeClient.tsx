"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  CTA_ORANGE,
  DEFAULT_HERO,
  DEFAULT_WHO_I_HELP,
  DEFAULT_WORK,
  AD_MAILTO,
  type HeroCopy,
  type WhoIHelp,
  type WorkItem,
} from "./shared";

export default function HomeClient({
  hero = DEFAULT_HERO,
  whoIHelp = DEFAULT_WHO_I_HELP,
  work = DEFAULT_WORK,
}: {
  hero?: HeroCopy;
  whoIHelp?: WhoIHelp;
  work?: WorkItem[];
}) {
  return (
    <div className="flex min-h-screen w-full flex-col items-start bg-[#e5e5e5] lg:h-screen lg:flex-row lg:overflow-hidden">
      <div className="flex w-full shrink-0 flex-col overflow-hidden lg:h-full lg:w-[420px] lg:border-r lg:border-[#d3d3d3]">
        <div className="flex w-full flex-1 flex-col justify-between px-4 pb-6 pt-9 lg:px-9">
          <div className="flex flex-col items-start justify-center gap-6">
            <div className="flex w-full flex-col items-start gap-4">
              <div className="relative size-[35px] shrink-0 overflow-hidden rounded-lg bg-[#c9ced6]">
                <Image
                  src="/profile.png"
                  alt="Faizan"
                  fill
                  sizes="35px"
                  className="object-cover"
                />
              </div>

              <div className="flex w-full flex-col items-start justify-center gap-4">
                <h1 className="w-full text-[24px] font-medium leading-[1.1] tracking-[-0.96px] text-[#171717]">
                  {hero.headline}
                </h1>
                <p className="w-full text-sm font-medium leading-[1.5] tracking-[-0.14px] text-[#9098a2]">
                  {hero.subheadline}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <a
                href={AD_MAILTO}
                className={`${CTA_ORANGE} rounded-[18px] px-4 py-2 text-sm leading-5 tracking-[-0.28px]`}
              >
                {hero.cta}
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start justify-end pt-6 lg:pt-4">
            <div className="flex w-full flex-col items-start gap-2 text-xs tracking-[-0.24px]">
              <div className="flex w-full flex-col items-start gap-2 pt-4">
                <h2 className="font-semibold leading-[1.5] text-[#a8a8a8]">
                  {whoIHelp.heading}
                </h2>
                <p className="font-medium leading-[1.5] text-[#171717]">
                  {whoIHelp.audience}
                  {whoIHelp.description && (
                    <>
                      {" "}
                      <span className="text-[#9098a2]">
                        {whoIHelp.description}
                      </span>
                    </>
                  )}
                </p>
              </div>
              <div className="flex w-full flex-col items-start gap-2 pt-4">
                <h2 className="font-semibold leading-[1.5] text-[#868686]">
                  How it works:
                </h2>
                <ol className="list-outside list-decimal pl-[18px] font-medium leading-[1.5] text-[#171717]">
                  {hero.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>

        <SiteFooter className="hidden lg:flex" />
      </div>

      <div className="relative min-h-[560px] w-full flex-1 overflow-y-auto bg-[#e0e0e0] lg:h-full">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 24 }}
        >
          <WorkSection work={work} />
        </motion.div>
      </div>

      <SiteFooter className="flex lg:hidden" />
    </div>
  );
}

function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer
      className={`w-full items-center justify-center border-t border-[#d3d3d3] bg-[#ededed] px-4 py-4 lg:px-9 ${className}`}
    >
      <div className="flex w-full max-w-[1400px] items-center justify-between">
        <p className="text-xs leading-[16.8px] text-[#171717]">
          Copyright @project-faizan
        </p>
        <a
          href="https://x.com/projectfaizan"
          target="_blank"
          rel="noopener noreferrer"
          className="relative h-[18.5px] w-[37px] shrink-0"
        >
          <Image src="/x-logo.svg" alt="X" fill className="object-contain" />
        </a>
      </div>
    </footer>
  );
}

/* ------------------------------------ Work ------------------------------------ */

/* Work video: nothing plays by itself. The cover paints instantly and the
   file is buffered as the card nears the viewport, so a tap/click starts it
   with no delay. Play/pause button + progress bar; only one plays at a time. */
function WorkVideo({ item }: { item: WorkItem }) {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.preload = "auto";
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="group relative size-full">
      <video
        ref={ref}
        src={item.video}
        poster={item.poster}
        loop
        playsInline
        preload="metadata"
        aria-label={item.title}
        onClick={toggle}
        onPlay={(e) => {
          setPlaying(true);
          document.querySelectorAll("video").forEach((other) => {
            if (other !== e.currentTarget) other.pause();
          });
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (bar.current && v.duration)
            bar.current.style.width = `${(v.currentTime / v.duration) * 100}%`;
        }}
        className="size-full cursor-pointer object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${item.title}` : `Play ${item.title}`}
        className={`absolute flex cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-[opacity,transform,background-color] duration-200 hover:scale-105 hover:bg-black/80 active:scale-95 ${
          playing
            ? "bottom-4 left-4 size-10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
            : "left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2"
        }`}
      >
        {playing ? (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden
          >
            <rect x="3" y="2" width="3.5" height="12" rx="1" />
            <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
          </svg>
        ) : (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        )}
      </button>
      <button
        type="button"
        onClick={() => {
          const video = ref.current;
          if (!video) return;
          video.muted = !video.muted;
          setMuted(video.muted);
        }}
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        className={`absolute bottom-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-[opacity,transform,background-color] duration-200 hover:scale-105 hover:bg-black/80 active:scale-95 ${
          playing
            ? "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
          {muted ? (
            <path d="m17 9 5 6m0-6-5 6" />
          ) : (
            <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
          )}
        </svg>
      </button>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
        <div ref={bar} className="h-full w-0 bg-[#ff6323]" />
      </div>
    </div>
  );
}

function WorkSection({ work }: { work: WorkItem[] }) {
  return (
    <section className="px-4 py-8 lg:px-12 lg:py-8">
      <div className="mx-auto flex w-full max-w-[896px] flex-col gap-4">
        <p className="w-fit bg-[#ededed] px-2 py-1 text-[10px] font-medium uppercase leading-[1.5] tracking-[-0.2px] text-[#171717]">
          /Work
        </p>
        <div className="flex flex-col gap-6">
          {work.map((item) => {
            const [name, ...rest] = item.title.split(":");
            return (
              <article key={item.id} className="flex w-full flex-col gap-4">
                <div className="flex flex-wrap items-end gap-4">
                  <h2 className="text-[18px] font-medium leading-[1.1] tracking-[-0.72px] text-[#171717]">
                    {rest.length ? (
                      <>
                        <span className="font-semibold">{name}</span>:
                        {rest.join(":")}
                      </>
                    ) : (
                      item.title
                    )}
                  </h2>
                  {item.tag && (
                    <p className="w-fit whitespace-nowrap bg-[#ededed] px-2 py-1 text-[9px] font-medium leading-3 tracking-[-0.09px] text-[#171717]">
                      {item.tag}
                    </p>
                  )}
                </div>
                <div className="aspect-video w-full overflow-hidden bg-[#ccc]">
                  <WorkVideo item={item} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
