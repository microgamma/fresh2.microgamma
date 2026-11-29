// How Microgamma connects, as one looping animation (pure SVG + CSS, no JS):
// 1. the streamer connects to the relay,
// 2. a client connects to the relay,
// 3. the relay puts them in touch and they talk directly, peer to peer,
// 4. when the network won't allow a direct link, they go through STUN/TURN.

const PINK = "#ff2d95";
const CYAN = "#05d9e8";
const AMBER = "#f9c74f";
const MUTED = "#a78bba";

function Box(
  { x, y, w, h, title, sub, stroke, dashed }: {
    x: number;
    y: number;
    w: number;
    h: number;
    title: string;
    sub: string;
    stroke: string;
    dashed?: boolean;
  },
) {
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx="10"
        fill="rgba(8,3,15,0.9)"
        stroke={stroke}
        stroke-width="1.5"
        stroke-dasharray={dashed ? "5 4" : undefined}
      />
      <text
        x={x}
        y={y - 3}
        text-anchor="middle"
        fill="#fff"
        font-size="14"
        font-weight="600"
      >
        {title}
      </text>
      <text x={x} y={y + 15} text-anchor="middle" fill={MUTED} font-size="10.5">
        {sub}
      </text>
    </g>
  );
}

const STEPS = [
  "1 · The streamer connects to the relay",
  "2 · Your device connects to the relay",
  "3 · The relay puts them in touch: they connect peer to peer",
  "4 · No direct link possible? A TURN server bridges it",
];

export default function ConnectionDiagram() {
  const sx = 110, sy = 190; // streamer
  const cx = 570, cy = 190; // client
  const rx = 340, ry = 55; // relay
  const tx = 340, ty = 315; // STUN / TURN

  const toRelayS = `M${sx} ${sy - 32} Q ${sx} ${ry} ${rx - 70} ${ry}`;
  const toRelayC = `M${cx} ${cy - 32} Q ${cx} ${ry} ${rx + 70} ${ry}`;
  // one peer-to-peer connection, two lanes: data (RPC) and audio (Opus)
  const dataLane = `M${sx + 75} ${sy - 8} L ${cx - 75} ${cy - 8}`;
  const audioLane = `M${sx + 75} ${sy + 8} L ${cx - 75} ${cy + 8}`;
  const viaTurn = `M${sx} ${sy + 32} Q ${sx} ${ty} ${tx - 80} ${ty} M${
    tx + 80
  } ${ty} Q ${cx} ${ty} ${cx} ${cy + 32}`;

  return (
    <figure class="not-prose my-6">
      <svg
        viewBox="0 0 680 400"
        role="img"
        aria-labelledby="mg-diagram-title"
        class="w-full h-auto mg-diagram"
      >
        <title id="mg-diagram-title">
          The streamer connects to the relay, then your device does. The relay
          puts them in touch and audio flows directly between them. When the
          network won't allow a direct link, a STUN/TURN server bridges it.
        </title>
        <style>
          {`
          .mg-diagram .flow { stroke-dasharray: 2 12; stroke-linecap: round; }
          .mg-diagram .s-relay { animation: mg-s-relay 12s linear infinite; }
          .mg-diagram .c-relay { animation: mg-c-relay 12s linear infinite; }
          .mg-diagram .direct { animation: mg-direct 12s linear infinite; }
          .mg-diagram .turn { animation: mg-turn 12s linear infinite; }
          .mg-diagram .flow.direct, .mg-diagram .flow.turn {
            animation-name: mg-flow, var(--mg-phase);
            animation-duration: 1s, 12s;
            animation-timing-function: linear, linear;
            animation-iteration-count: infinite, infinite;
          }
          .mg-diagram .flow.direct { --mg-phase: mg-direct; }
          .mg-diagram .flow.turn { --mg-phase: mg-turn; }
          .mg-diagram .ring { animation: mg-ring 12s ease-out infinite; transform-origin: ${rx}px ${ry}px; }
          .mg-diagram .step { opacity: 0; }
          .mg-diagram .step-0 { animation: mg-step-0 12s linear infinite; }
          .mg-diagram .step-1 { animation: mg-step-1 12s linear infinite; }
          .mg-diagram .step-2 { animation: mg-step-2 12s linear infinite; }
          .mg-diagram .step-3 { animation: mg-step-3 12s linear infinite; }
          .mg-diagram .flow.data { stroke-dasharray: 6 10; stroke-linecap: butt; animation-direction: alternate, normal; }
          @keyframes mg-flow { to { stroke-dashoffset: -14; } }
          @keyframes mg-s-relay { 0% { opacity: .12; } 4%, 46% { opacity: 1; } 54%, 100% { opacity: .15; } }
          @keyframes mg-c-relay { 0%, 22% { opacity: .12; } 26%, 46% { opacity: 1; } 54%, 100% { opacity: .15; } }
          @keyframes mg-direct { 0%, 46% { opacity: 0; } 52%, 72% { opacity: 1; } 76%, 100% { opacity: .12; } }
          @keyframes mg-turn { 0%, 74% { opacity: .12; } 80%, 100% { opacity: 1; } }
          @keyframes mg-ring {
            0%, 44% { opacity: 0; transform: scale(1); }
            46% { opacity: .9; transform: scale(1); }
            58%, 100% { opacity: 0; transform: scale(1.6); }
          }
          @keyframes mg-step-0 { 0% { opacity: 0; } 2%, 22% { opacity: 1; } 24%, 100% { opacity: 0; } }
          @keyframes mg-step-1 { 0%, 24% { opacity: 0; } 26%, 46% { opacity: 1; } 48%, 100% { opacity: 0; } }
          @keyframes mg-step-2 { 0%, 48% { opacity: 0; } 50%, 72% { opacity: 1; } 74%, 100% { opacity: 0; } }
          @keyframes mg-step-3 { 0%, 74% { opacity: 0; } 76%, 98% { opacity: 1; } 100% { opacity: 0; } }
          @media (prefers-reduced-motion: reduce) {
            .mg-diagram * { animation: none !important; }
            .mg-diagram .step { display: none; }
            .mg-diagram .ring { opacity: 0; }
          }
        `}
        </style>

        {/* streamer → relay, client → relay */}
        <path
          class="s-relay"
          d={toRelayS}
          fill="none"
          stroke={CYAN}
          stroke-width="2"
          stroke-dasharray="4 5"
        />
        <path
          class="c-relay"
          d={toRelayC}
          fill="none"
          stroke={CYAN}
          stroke-width="2"
          stroke-dasharray="4 5"
        />

        {/* direct, peer to peer: one connection, two lanes */}
        <path
          class="direct"
          d={dataLane}
          fill="none"
          stroke={CYAN}
          stroke-width="1"
          opacity=".3"
        />
        <path
          class="flow direct data"
          d={dataLane}
          fill="none"
          stroke={CYAN}
          stroke-width="5"
        />
        <path
          class="direct"
          d={audioLane}
          fill="none"
          stroke={PINK}
          stroke-width="1"
          opacity=".3"
        />
        <path
          class="flow direct"
          d={audioLane}
          fill="none"
          stroke={PINK}
          stroke-width="5"
        />
        <g class="direct">
          <text
            x={rx}
            y={sy - 22}
            text-anchor="middle"
            fill={CYAN}
            font-size="11"
          >
            data · RPC: library, queue, controls ⇄
          </text>
          <text
            x={rx}
            y={sy + 32}
            text-anchor="middle"
            fill={PINK}
            font-size="11"
          >
            audio · Opus →
          </text>
        </g>

        {/* through STUN / TURN */}
        <path
          class="turn"
          d={viaTurn}
          fill="none"
          stroke={AMBER}
          stroke-width="1.5"
          stroke-dasharray="3 5"
        />
        <path
          class="flow turn"
          d={viaTurn}
          fill="none"
          stroke={AMBER}
          stroke-width="5"
        />

        {/* nodes */}
        <circle
          class="ring"
          cx={rx}
          cy={ry}
          r="36"
          fill="none"
          stroke={CYAN}
          stroke-width="2"
        />
        <Box
          x={rx}
          y={ry}
          w={140}
          h={50}
          title="Relay"
          sub="introduces the two"
          stroke={CYAN}
        />
        <Box
          x={sx}
          y={sy}
          w={150}
          h={64}
          title="Streamer"
          sub="your machine + music"
          stroke={PINK}
        />
        <Box
          x={cx}
          y={cy}
          w={150}
          h={64}
          title="Your device"
          sub="phone · browser · car"
          stroke={PINK}
        />
        <Box
          x={tx}
          y={ty}
          w={160}
          h={50}
          title="STUN / TURN"
          sub="optional · ours or yours"
          stroke={AMBER}
          dashed
        />

        {/* step captions */}
        {STEPS.map((s, i) => (
          <text
            key={s}
            class={`step step-${i}`}
            x="340"
            y="384"
            text-anchor="middle"
            fill="#fff"
            font-size="13"
            letter-spacing=".5"
          >
            {s}
          </text>
        ))}
      </svg>
      <figcaption class="mt-2 text-center text-sm text-accent-300">
        The relay only introduces your devices. After that, data and audio
        travel on one peer-to-peer connection, or through TURN when the network
        won't allow a direct link.
      </figcaption>
    </figure>
  );
}
