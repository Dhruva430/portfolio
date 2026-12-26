// Signature hero artwork: a hand-built diagram of Finalist's architecture.
// Edges draw themselves in on load, nodes wake, and two packets trace the
// primary request path (web → API → Postgres). Pure SVG + CSS, no JS.

type Node = {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  sub: string;
  hub?: boolean;
};

const W = 160;
const H = 54;

const nodes: Node[] = [
  { id: "web", x: 8, y: 36, label: "Next.js ×4", sub: "players · orgs · console", w: 150, h: 48 },
  { id: "bot", x: 8, y: 232, label: "Discord bot", sub: "discord.py · SSE", w: 150, h: 48 },
  { id: "api", x: 236, y: 140, label: "Go API", sub: "Gin · sqlc", hub: true },
  { id: "pg", x: 452, y: 24, label: "PostgreSQL", sub: "migrations", w: 150, h: 48 },
  { id: "redis", x: 452, y: 148, label: "Redis", sub: "channel cache", w: 150, h: 48 },
  { id: "s3", x: 452, y: 232, label: "S3 · FCM", sub: "files · push", w: 150, h: 48 },
  { id: "outbox", x: 236, y: 244, label: "comms_outbox", sub: "trigger → pg_notify", w: W, h: 48 },
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
const cx = (n: Node) => n.x + (n.w ?? W) / 2;
const cy = (n: Node) => n.y + (n.h ?? H) / 2;
const rightMid = (n: Node) => [n.x + (n.w ?? W), cy(n)] as const;
const leftMid = (n: Node) => [n.x, cy(n)] as const;

// edges: [from, to, delay(s)]
const edges: [string, string, number][] = [
  ["web", "api", 0.1],
  ["api", "pg", 0.25],
  ["api", "redis", 0.35],
  ["api", "s3", 0.45],
  ["api", "outbox", 0.55],
  ["outbox", "bot", 0.7],
];

function edgePath(from: Node, to: Node) {
  const [x1, y1] = rightMid(from);
  const [x2, y2] =
    to.x > from.x ? leftMid(to) : rightMid(to); // route back to bot on the left
  if (to.id === "bot") {
    const [bx, by] = rightMid(to);
    return `M ${x1} ${y1} C ${x1 - 40} ${y1 + 30}, ${bx + 40} ${by - 20}, ${bx} ${by}`;
  }
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

// the animated request route: web → api → pg
const reqPath = `M ${rightMid(byId.web)[0]} ${rightMid(byId.web)[1]} C 200 60, 210 167, ${leftMid(byId.api)[0]} ${cy(byId.api)} `;
const reqPath2 = `M ${rightMid(byId.api)[0]} ${cy(byId.api)} C 420 167, 420 48, ${leftMid(byId.pg)[0]} ${cy(byId.pg)}`;

export function ArchDiagram() {
  return (
    <figure className="w-full">
      <svg
        viewBox="0 0 610 300"
        className="w-full h-auto"
        role="img"
        aria-label="Finalist architecture: four Next.js apps and a discord.py bot talk to a Go API backed by PostgreSQL, Redis and S3/FCM. The API never calls the bot directly — it writes to a comms_outbox table in the same transaction, and a pg_notify trigger streams events to the bot over SSE."
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="var(--border)" strokeWidth="1.5" />
          </marker>
        </defs>

        {/* edges */}
        {edges.map(([f, t, d]) => (
          <path
            key={`${f}-${t}`}
            d={edgePath(byId[f], byId[t])}
            className="diagram-edge"
            style={{ "--dash": 1, animationDelay: `${d}s` } as React.CSSProperties}
            pathLength={1}
            fill="none"
            stroke="var(--border)"
            strokeWidth={1.5}
            markerEnd="url(#arrow)"
          />
        ))}

        {/* animated request packets on the primary path */}
        <circle
          r="3.5"
          fill="var(--primary)"
          className="diagram-packet"
          style={{ offsetPath: `path('${reqPath}')`, animationDelay: "0.9s" } as React.CSSProperties}
        />
        <circle
          r="3.5"
          fill="var(--primary)"
          className="diagram-packet"
          style={{ offsetPath: `path('${reqPath2}')`, animationDelay: "1.6s" } as React.CSSProperties}
        />

        {/* nodes */}
        {nodes.map((n, i) => {
          const w = n.w ?? W;
          const h = n.h ?? H;
          return (
            <g
              key={n.id}
              className="diagram-node"
              style={{ animationDelay: `${0.15 + i * 0.07}s` }}
            >
              <rect
                x={n.x}
                y={n.y}
                width={w}
                height={h}
                rx={10}
                fill="var(--bg-card)"
                stroke={n.hub ? "var(--primary)" : "var(--border)"}
                strokeWidth={n.hub ? 1.5 : 1}
              />
              <text
                x={n.x + 14}
                y={n.y + 22}
                fontSize="13"
                fontWeight="600"
                fill="var(--foreground)"
                fontFamily="var(--font-sans)"
              >
                {n.label}
              </text>
              <text
                x={n.x + 14}
                y={n.y + 38}
                fontSize="10.5"
                fill="var(--muted-foreground)"
                fontFamily="var(--font-mono)"
              >
                {n.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
