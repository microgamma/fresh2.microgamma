import { Head } from "fresh/runtime";
import Kicker from "../components/Kicker.tsx";
import { define } from "../utils.ts";
import { getScreenshots, type Media } from "../utils/screenshots.ts";

function Clip(
  { m, alt, class: cls }: { m: Media; alt: string; class: string },
) {
  return m.video
    ? (
      <video
        src={m.video}
        poster={m.poster}
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        aria-label={alt}
        class={cls}
      />
    )
    : <img src={m.poster} alt={alt} loading="lazy" class={cls} />;
}

export default define.page(async function ScreenshotsPage() {
  const views = await getScreenshots();

  return (
    <>
      <Head>
        <title>Screenshots — Microgamma</title>
        <meta
          name="description"
          content="See Microgamma before you install it: the library, an album and a station, on the desktop and on a phone."
        />
      </Head>

      <section class="relative text-white overflow-hidden vaporwave-bg">
        <div class="absolute inset-0 bg-black/50"></div>
        <div class="relative z-10 container mx-auto px-4 py-20">
          <div class="text-center mb-16">
            <Kicker class="justify-center mb-5" label="// SCREENSHOTS" />
            <h1 class="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              See it <span class="gradient-text">running</span>
            </h1>
            <p class="text-lg text-accent-300 max-w-2xl mx-auto">
              Captured automatically from every new release, so what you see
              here is the app you download.
            </p>
          </div>

          {views.length === 0 && (
            <p class="text-center text-accent-300">
              Screenshots are on their way with the next release.
            </p>
          )}

          <div class="max-w-6xl mx-auto space-y-24">
            {views.map((v, i) => (
              <div
                key={v.name}
                class="grid md:grid-cols-5 gap-10 md:gap-14 items-center"
              >
                <div
                  class={`relative md:col-span-3 pb-10 ${
                    i % 2 ? "md:order-2" : ""
                  }`}
                >
                  {v.desktop && (
                    <Clip
                      m={v.desktop}
                      alt={`${v.alt} on the desktop app`}
                      class="block w-full h-auto rounded-xl border border-white/10 shadow-[0_0_32px_rgba(5,217,232,0.18)]"
                    />
                  )}
                  {v.phone && (
                    <Clip
                      m={v.phone}
                      alt={`${v.alt} on a phone`}
                      class={v.desktop
                        ? `absolute bottom-0 ${
                          i % 2 ? "-left-4" : "-right-4"
                        } w-[24%] h-auto rounded-xl border border-white/20 shadow-[0_0_24px_rgba(8,3,15,0.9)]`
                        : "block mx-auto w-full max-w-[300px] h-auto rounded-2xl border border-white/10"}
                    />
                  )}
                </div>
                <div class="md:col-span-2">
                  <h2 class="text-2xl md:text-3xl font-semibold text-primary-300 mb-4">
                    {v.title}
                  </h2>
                  <p class="text-gray-300 leading-relaxed">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
});
