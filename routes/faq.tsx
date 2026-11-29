import { Head } from "fresh/runtime";
import type { ComponentChildren } from "preact";
import Kicker from "../components/Kicker.tsx";
import ConnectionDiagram from "../components/ConnectionDiagram.tsx";

const link = "text-primary-400 hover:text-primary-300 underline";

function Ext(
  { href, children }: { href: string; children: ComponentChildren },
) {
  return (
    <a href={href} target="_blank" rel="noopener" class={link}>
      {children}
    </a>
  );
}

const FAQ: { id: string; q: string; a: ComponentChildren }[] = [
  {
    id: "open-source",
    q: "Is Microgamma open source?",
    a: (
      <>
        <p>
          The app itself is not. Microgamma doesn't invent new technology: it is
          a careful combination of proven pieces, such as WebRTC, libp2p and
          Opus. How we put them together is the only edge we have over the
          players already filling this market, and publishing the code would
          give it away.
        </p>
        <p class="mt-3">
          Its backbone is open, though. Microgamma is built on libraries we
          wrote and publish under open licences, and anyone can use them in
          their own projects.
        </p>
        <ul class="list-disc pl-6 mt-3 space-y-1">
          <li>
            <Ext href="https://github.com/microph1/microphi">microphi</Ext>{" "}
            — the dependency injection container (<code>@microphi/di</code>),
            the RxJS state store (<code>@microphi/store</code>), the{" "}
            <code>flux</code>{" "}
            web-component framework, the styles, list and JSON database
            packages.
          </li>
          <li>
            <code>@microgamma/apigator</code> and{" "}
            <code>@microgamma/datagator</code>{" "}
            — the API and data-access layers, with their DynamoDB and MongoDB
            adapters.
          </li>
        </ul>
        <p class="mt-3">
          At the end of the beta we will open-source the relay server. You will
          be able to run your own relay next to your own{" "}
          <a href="/docs/ice-servers" class={link}>TURN server</a>, and run
          Microgamma entirely on your own hardware, without depending on us or
          paying us anything.
        </p>
      </>
    ),
  },
  {
    id: "why-pay",
    q: "Why would I pay to listen to music I already own?",
    a: (
      <>
        <p>
          You don't have to. The basic features run on your own hardware and
          stay free: playback, your library, every device in the house, and
          reaching it from outside with servers you supply.
        </p>
        <p class="mt-3">
          Premium only buys convenience. AI, release lookups and the relays work
          out of the box, with no keys or servers of your own to set up.
        </p>
      </>
    ),
  },
  {
    id: "compared",
    q: "How does it compare with Plex, Jellyfin, Volumio or Daphile?",
    a: (
      <>
        <p>
          They do different jobs. A <strong>player</strong>{" "}
          (Rhythmbox, foobar2000) plays files through the machine's own sound
          output. A <strong>network streamer</strong>{" "}
          (Volumio, Daphile) is a player you control from another device. A{" "}
          <strong>media server</strong>{" "}
          (Plex, Jellyfin) sends your files to other devices to play there.
          Microgamma is all three in one app.
        </p>
        <div class="overflow-x-auto mt-4">
          <table class="w-full text-sm text-left border-collapse">
            <thead>
              <tr class="text-primary-300 border-b border-primary-400/30">
                <th class="py-2 pr-4"></th>
                <th class="py-2 pr-4">Microgamma</th>
                <th class="py-2 pr-4">Plex / Jellyfin</th>
                <th class="py-2 pr-4">Volumio / Daphile</th>
                <th class="py-2">A desktop player</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Plays to the speakers on the machine it runs on",
                  "✓",
                  "—",
                  "✓",
                  "✓",
                ],
                [
                  "Controlled from your phone",
                  "✓",
                  "—",
                  "✓",
                  "—",
                ],
                [
                  "Streams your music to another device",
                  "✓",
                  "✓",
                  "—",
                  "—",
                ],
                [
                  "Reachable from outside the house",
                  "✓ like a video call, no router setup",
                  "port forwarding, a VPN, or Plex's relay",
                  "home network",
                  "—",
                ],
                [
                  "Works when neither end has a public IP (e.g. 5G)",
                  "✓",
                  "—",
                  "—",
                  "—",
                ],
                [
                  "Open source",
                  <a key="os" href="#open-source" class={link}>
                    its libraries
                  </a>,
                  "Jellyfin",
                  "Daphile no, Volumio partly",
                  "most",
                ],
              ].map(([k, ...v]) => (
                <tr class="border-b border-white/10 align-top">
                  <th class="py-2 pr-4 font-normal text-accent-300">{k}</th>
                  {v.map((c, i) => <td key={i} class="py-2 pr-4">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p class="mt-4">
          A typical setup: Microgamma on a Raspberry Pi that joins the
          amplifier's Bluetooth when the amp turns on. Start an album from your
          phone and walk away; it keeps playing, with no streaming dongle in
          between. In the car, the same library streams to your phone.
        </p>
        <p class="mt-3">
          If all you want is to send files to another device, Jellyfin is free
          and open source, and it's a fine choice.
        </p>
      </>
    ),
  },
  {
    id: "self-hosted",
    q: "Is it really self-hosted? Does it need an external service?",
    a: (
      <>
        <p>
          Your music, your library and the player run on your machine. To reach
          it from another device, the two need to find each other, just like a
          video call. That takes two pieces:
        </p>
        <ul class="list-disc pl-6 mt-3 space-y-1">
          <li>
            a <strong>relay</strong>{" "}
            that introduces your devices to each other. It carries no audio;
          </li>
          <li>
            a <strong>STUN</strong> server, plus a <strong>TURN</strong>{" "}
            server when a direct link isn't possible.
          </li>
        </ul>
        <p class="mt-3">
          Today the relay is ours. You can already{" "}
          <a href="/docs/ice-servers" class={link}>
            use your own STUN and TURN servers
          </a>. At the end of the beta the relay server goes open source too, so
          you can run every piece yourself, with nothing depending on us.
        </p>
      </>
    ),
  },
  {
    id: "docker",
    q: "Is there a Docker image?",
    a: (
      <p>
        Yes. See <a href="/docs/docker" class={link}>Run with Docker</a>{" "}
        for a headless streamer on a server or a NAS.
      </p>
    ),
  },
  {
    id: "mobile",
    q: "Is there a mobile app?",
    a: (
      <p>
        Yes, for Android, with Android Auto in the car. Get it from the{" "}
        <a href="/downloads" class={link}>Downloads</a>{" "}
        page. Any other phone or computer can open{" "}
        <Ext href="https://play.microgamma.io">play.microgamma.io</Ext>{" "}
        in a browser.
      </p>
    ),
  },
  {
    id: "raspberry-pi",
    q: "Does it run on a Raspberry Pi?",
    a: (
      <p>
        Yes, with the Linux arm64 build. Our own streamer is a Raspberry Pi 5
        with 8 GB of RAM and a 1 TB external SSD holding about 450 GB of music,
        19,000 songs. Microgamma uses about 1.2 GB of memory there and a few
        percent of the CPU.
      </p>
    ),
  },
  {
    id: "how-it-connects",
    q: "How do my devices connect to it?",
    a: (
      <>
        <p>
          Over WebRTC, the technology behind video calls like Google Meet. The
          streamer and your device each connect to our relay, which introduces
          them. From then on the connection is entirely peer to peer: the data
          (your library, the queue, the controls) and the audio, encoded as
          Opus, travel straight between your devices. So it works on your home
          Wi-Fi, from a hotel, or on mobile data, without touching your router.
        </p>
        <ConnectionDiagram />
        <p>
          On some networks a direct link isn't possible. Then a{" "}
          <a href="/docs/ice-servers" class={link}>TURN server</a>{" "}
          passes the traffic along. Premium includes ours, or you can use your
          own.
        </p>
        <p class="mt-3">
          Install Microgamma on the machine with your music, log in, pick a
          device name and your music folder. Then log in from the Android app or
          {" "}
          <Ext href="https://play.microgamma.io">play.microgamma.io</Ext>{" "}
          and pick that device. <a href="/docs" class={link}>Getting started</a>
          {" "}
          has the steps.
        </p>
      </>
    ),
  },
  {
    id: "transcoding",
    q: "Does it transcode my files?",
    a: (
      <p>
        No. Your files are never converted. On the machine that holds them,
        Microgamma plays them as they are. When you listen on another device,
        the sound travels like a call's audio, as Opus over WebRTC, which adapts
        to the network. That's light on the CPU, which is why a Raspberry Pi
        handles it easily.
      </p>
    ),
  },
  {
    id: "eq",
    q: "Does it have an equalizer or DSP?",
    a: (
      <p>
        No, on purpose. A player should be a player; Microgamma adds a streamer
        on top, and that's enough. If you want an equalizer, specialised
        software does it far better than we could inside a music player.
      </p>
    ),
  },
  {
    id: "smart-playlists",
    q: "Does it have smart playlists?",
    a: (
      <>
        <p>
          Yes, we call them{" "}
          <a href="/docs/auto-queue" class={link}>stations</a>. Start one from
          any song and the AI keeps the queue going with music you own. It keeps
          a running summary of your taste, built from the songs you like, and
          that memory stays on your machine.
        </p>
        <p class="mt-3">
          You can steer a station with a theme in your own words, or a preset
          such as <em>Same era</em>, <em>Similar genre</em>,{" "}
          <em>Deeper cuts</em> or <em>More upbeat</em>.
        </p>
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <>
      <Head>
        <title>FAQ — Microgamma</title>
        <meta
          name="description"
          content="Answers to the questions people ask about Microgamma: open source, pricing, self-hosting and more."
        />
      </Head>

      <section class="relative text-white overflow-hidden vaporwave-bg">
        <div class="absolute inset-0 bg-black/50"></div>
        <div class="relative z-10 container mx-auto px-4 py-20 max-w-3xl">
          <div class="text-center mb-12">
            <Kicker class="justify-center mb-5" label="// FAQ" />
            <h1 class="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              Questions, <span class="gradient-text">answered</span>
            </h1>
            <p class="text-lg text-accent-300">
              What people ask us most, on Reddit and everywhere else.
            </p>
          </div>

          <div class="space-y-4">
            {FAQ.map(({ id, q, a }) => (
              <details
                id={id}
                class="group card-glow rounded-xl bg-black/60 backdrop-blur-sm border border-primary-400/30 p-6"
              >
                <summary class="cursor-pointer list-none flex items-center justify-between gap-4 text-xl font-semibold text-primary-300">
                  <a href={`#${id}`} class="hover:text-primary-200">{q}</a>
                  <span class="text-cyber transition group-open:rotate-90">
                    ▸
                  </span>
                </summary>
                <div class="mt-4 text-gray-300 leading-relaxed">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
