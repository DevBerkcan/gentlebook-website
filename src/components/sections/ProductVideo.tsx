import SectionHeading from "@/components/ui/SectionHeading";
import ClickToPlayVideo from "./ClickToPlayVideo";
import type { Dictionary } from "@/lib/dictionaries";

/** Video-Sektion für einen ersten Einblick in die Anwendung. */
const VIDEO_PATH = "/gentlebook-produktvideo.mp4";
const POSTER_PATH = "/videos/produkt-einblick-poster.jpg";

export default function ProductVideo({ dict, index }: { dict: Dictionary; index?: string }) {
  const t = dict.productVideo;

  return (
    <section
      data-nav-theme="dark"
      className="relative mx-2 overflow-hidden rounded-3xl bg-night py-14 text-white sm:mx-4 sm:rounded-[2.75rem] sm:py-20 lg:py-32"
      aria-labelledby="product-video-title"
    >
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet/25 blur-[140px]" />
      <div aria-hidden="true" className="stage-grid pointer-events-none absolute inset-0" />

      <div className="u-container relative">
        <SectionHeading id="product-video-title" index={index} eyebrow={t.eyebrow} title={t.title} text={t.text} tone="dark" align="center" emphasize={2} />

        <div className="mx-auto mt-8 w-full min-w-0 max-w-5xl sm:mt-12 lg:mt-16">
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-ink shadow-glow sm:rounded-2xl lg:rounded-[1.75rem]">
            <ClickToPlayVideo src={VIDEO_PATH} poster={POSTER_PATH} title={t.title} playLabel={t.playLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
