import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media",
  description: "Videos from Dr. Aruna Bakhru and the Center for Energy Medicine.",
};

const CHANNEL = "https://www.youtube.com/channel/UC9OnQE4hBMLAas76JddbmiA";

// Each item links straight to its own YouTube video or playlist (not just the channel).
type MediaItem = {
  title: string;
  desc: string;
  kind: "video" | "playlist";
  id: string; // YouTube video id, or playlist id for kind "playlist"
  thumb: string; // saved locally in /public/images/media
  alt: string;
};

const youtubeUrl = (m: MediaItem) =>
  m.kind === "video"
    ? `https://www.youtube.com/watch?v=${m.id}`
    : `https://www.youtube.com/playlist?list=${m.id}`;

const SECTIONS: MediaItem[] = [
  {
    title: "Dr. Bakhru's Acceptance Speech",
    desc: "Sacred Fire of Liberty Gala acceptance speech.",
    kind: "video",
    id: "WoM31bjahUo",
    thumb: "/images/media/acceptance.jpg",
    alt: "Dr. Aruna Bakhru's acceptance speech",
  },
  {
    title: "Thorne Product Videos",
    desc: "Learn about professional-grade nutritional supplements.",
    kind: "video",
    id: "540DKR0oRa8",
    thumb: "/images/media/thorne.jpg",
    alt: "Thorne Multi-Vitamin Elite supplement",
  },
  {
    title: "Shaklee Product Videos",
    desc: "Wellness products and the science behind them.",
    kind: "playlist",
    id: "PL5A595CAFA1EE3084",
    thumb: "/images/media/shaklee-videos.jpg",
    alt: "Shaklee products playlist",
  },
  {
    title: "Young Living Product Videos",
    desc: "Essential oils and natural wellness.",
    kind: "playlist",
    id: "PLrZMYeyFzVEo7byjhkDW3qS6GhzPxodmK",
    thumb: "/images/media/yl-videos.jpg",
    alt: "Young Living essential oils product education playlist",
  },
  {
    title: "Shaklee Science",
    desc: "Dr. Bruce Daggy on the research behind Shaklee vitamins.",
    kind: "video",
    id: "mDP8JEctLOY",
    thumb: "/images/media/shaklee-science.jpg",
    alt: "Dr. Bruce Daggy speaks about Shaklee vitamins",
  },
  {
    title: "Young Living Essential Edibles",
    desc: "Cooking and nutrition with essential oils.",
    kind: "playlist",
    id: "PLrZMYeyFzVEpwR8ZPiIM18Cxo4QB5V3nR",
    thumb: "/images/media/yl-edibles.jpg",
    alt: "Cooking with Young Living Vitality essential oils playlist",
  },
];

export default function MediaPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold tracking-[0.2em] text-teal uppercase">Watch</p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-ink sm:text-5xl">Media</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Talks and product videos from Dr. Bakhru and the Center for Energy Medicine.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map((m) => (
          <a
            key={m.id}
            href={youtubeUrl(m)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col overflow-hidden rounded-2xl border border-teal-soft bg-cream transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-video overflow-hidden bg-teal-deep">
              <img
                src={m.thumb}
                alt={m.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/25">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-teal-deep shadow-md transition-transform group-hover:scale-110">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="absolute right-2 bottom-2 rounded bg-black/70 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
                {m.kind === "playlist" ? "Playlist" : "Video"}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="font-display text-base leading-snug font-semibold text-ink group-hover:text-teal">
                {m.title}
              </p>
              <p className="mt-1 flex-1 text-sm text-ink-soft">{m.desc}</p>
              <p className="mt-3 text-sm font-semibold text-teal">
                {m.kind === "playlist" ? "Watch the playlist →" : "Watch on YouTube →"}
              </p>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-10 rounded-3xl bg-teal-deep p-8 text-center text-cream">
        <p className="font-display text-xl font-semibold">Subscribe for new videos</p>
        <p className="mt-2 text-cream/80">
          Find all of Dr. Bakhru's videos on the Center for Energy Medicine YouTube channel.
        </p>
        <a
          href={CHANNEL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink"
        >
          Visit YouTube Channel
        </a>
      </div>
    </div>
  );
}
