// One live canvas preview per skill. Each draw gets the context, seconds since selection, accent color and a scratch state object.
type G = CanvasRenderingContext2D;
type Draw = (g: G, t: number, c: string, s: any) => void;

export const W = 520, H = 180;
const DIM = "#6b7688", LINE = "#1f2a3b", FG = "#c9d2e0", OK = "#5ef0c0", BAD = "#ff6b8a", AMB = "#ffb547";
const R = Math.random;

const font = (g: G, px = 11) => (g.font = `${px}px "JetBrains Mono", monospace`);
const text = (g: G, s: string, x: number, y: number, col = FG, px = 11) => { font(g, px); g.fillStyle = col; g.fillText(s, x, y); };
const rect = (g: G, x: number, y: number, w: number, h: number, col: string, fill = false) => { if (fill) { g.fillStyle = col; g.fillRect(x, y, w, h); } else { g.strokeStyle = col; g.strokeRect(x + 0.5, y + 0.5, w, h); } };
const line = (g: G, x1: number, y1: number, x2: number, y2: number, col = LINE, w = 1) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.lineWidth = 1; };
const dot = (g: G, x: number, y: number, r: number, col: string) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const ring = (g: G, x: number, y: number, r: number, col: string) => { g.strokeStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const glow = (g: G, col: string, b = 10) => { g.shadowColor = col; g.shadowBlur = b; };
const noGlow = (g: G) => (g.shadowBlur = 0);
const typed = (s: string, t: number, cps = 28) => s.slice(0, Math.max(0, Math.floor(t * cps)));

const draws: Record<string, Draw> = {
  // ---------------- runtime ----------------
  TypeScript(g, t, c) { // type error appears, gets fixed, inferred type shows
    const k = t % 6;
    text(g, "const user = await db.users.find(id);", 18, 40, FG, 12);
    text(g, "return user.emial;", 18, 66, FG, 12);
    if (k < 3) {
      g.strokeStyle = BAD; g.beginPath(); for (let x = 106; x < 152; x += 4) g.lineTo(x, 71 + (x % 8 ? 2 : -1)); g.stroke();
      if (k > 0.8) { rect(g, 106, 82, 360, 40, "#1a0f14", true); rect(g, 106, 82, 360, 40, BAD); text(g, "TS2551: Property 'emial' does not exist on", 114, 98, BAD, 10); text(g, "type 'User'. Did you mean 'email'?", 114, 113, BAD, 10); }
    } else {
      rect(g, 60, 52, 98, 20, "#0f1a14", true); text(g, "return user.email;", 18, 66, OK, 12);
      rect(g, 106, 82, 300, 26, "#0c1017", true); rect(g, 106, 82, 300, 26, c); text(g, "(property) User.email: string", 114, 99, c, 11);
    }
    text(g, k < 3 ? "tsc · 1 error" : "tsc · 0 errors ✓", 18, H - 16, k < 3 ? BAD : OK);
  },
  "C#"(g, t, c, s) { // LINQ pipeline: items flow through Where → Select → ToList
    const stages = ["source", ".Where(o => o.Paid)", ".Select(ToDto)", ".ToListAsync()"], xs = [20, 140, 300, 430];
    stages.forEach((n, i) => { rect(g, xs[i], 70, i ? 120 : 70, 30, i === 3 ? c : LINE); text(g, n, xs[i] + 6, 89, i === 3 ? c : FG, 10); if (i) line(g, xs[i - 1] + (i === 1 ? 70 : 120), 85, xs[i], 85); });
    s.items ??= []; s.n ??= 0;
    if (Math.floor(t * 3) > s.n) { s.n++; s.items.push({ k: 0, paid: R() > 0.35 }); }
    s.items = s.items.filter((o: any) => (o.k += 0.006) < 1);
    s.items.forEach((o: any) => {
      if (!o.paid && o.k > 0.28) { dot(g, 160 + (o.k - 0.28) * 60, 110 + (o.k - 0.28) * 200, 3, BAD); return; }
      const x = lerp(55, 470, o.k); dot(g, x, 85, 4, o.k > 0.55 ? c : FG);
    });
    text(g, "IQueryable<Order> → List<OrderDto> · async all the way down", 20, H - 16, DIM, 10);
  },
  Go(g, t, c) { // fan-out goroutines, fan-in over a channel
    const lanes = 5;
    dot(g, 40, 90, 8, c); text(g, "main", 24, 120, DIM, 10);
    rect(g, 430, 70, 70, 40, c); text(g, "chan", 450, 94, c, 11);
    for (let i = 0; i < lanes; i++) {
      const y = 30 + i * 30; line(g, 48, 90, 120, y); line(g, 120, y, 380, y, LINE); line(g, 380, y, 430, 90);
      text(g, `go worker(${i})`, 130, y - 5, DIM, 9);
      const k = ((t * (0.35 + i * 0.07)) + i * 0.3) % 1;
      const x = lerp(120, 380, k); glow(g, c); dot(g, x, y, 4, c); noGlow(g);
    }
    text(g, `${Math.floor(t * 4000).toLocaleString()} results received`, 300, H - 8, DIM, 10);
  },
  Bun(g, t, c) { // Bun.serve throughput, live counter and histogram
    const bars = 40;
    for (let i = 0; i < bars; i++) {
      const v = 0.55 + 0.35 * Math.sin(i * 0.7 + t * 3) * Math.sin(i * 0.23 + t) + 0.1 * Math.sin(t * 9 + i);
      rect(g, 20 + i * 12, 130 - v * 90, 8, v * 90, c, true);
    }
    line(g, 16, 131, 504, 131, LINE);
    text(g, "Bun.serve({ fetch: router })", 20, 26, FG, 12);
    text(g, `${(118000 + Math.sin(t * 2) * 6000 | 0).toLocaleString()} req/s`, 330, 26, c, 13);
    text(g, "p50 0.21ms   p99 0.94ms   0 frameworks", 20, H - 16, DIM, 10);
  },
  Python(g, t, c) { // notebook cell plotting a series
    text(g, "In [7]:", 14, 26, DIM, 10); text(g, typed("df.groupby('day').pnl.sum().cumsum().plot()", t, 40), 70, 26, FG, 11);
    text(g, "Out[7]:", 14, 54, DIM, 10);
    const n = Math.min(100, Math.max(0, Math.floor((t - 1.2) * 50)));
    rect(g, 70, 42, 430, 120, LINE);
    g.strokeStyle = c; g.lineWidth = 1.5; g.beginPath();
    let v = 0;
    for (let i = 0; i < n; i++) { v += Math.sin(i * 0.37) * 3 + Math.cos(i * 0.11) * 2 + 0.9; g.lineTo(76 + i * 4.2, 140 - v * 0.9); }
    g.stroke(); g.lineWidth = 1;
  },

  // ---------------- messaging ----------------
  Kafka(g, t, c, s) { // partitions, offsets, consumer group cursors with lag
    s.prod ??= [22, 30, 26]; s.cons ??= [20, 24, 26];
    for (let p = 0; p < 3; p++) {
      const y = 26 + p * 46;
      text(g, `orders-${p}`, 14, y + 16, DIM, 10);
      if (R() < 0.05) s.prod[p]++;
      if (s.cons[p] < s.prod[p] && R() < 0.045) s.cons[p]++;
      for (let i = 0; i < 18; i++) {
        const off = s.prod[p] - 17 + i, x = 90 + i * 22;
        if (off < 0) continue;
        rect(g, x, y, 18, 22, off < s.cons[p] ? "#14202e" : c, off >= s.cons[p]);
        if (off >= s.cons[p]) { g.globalAlpha = 0.25; } text(g, String(off % 100), x + 2, y + 15, off < s.cons[p] ? DIM : "#04121c", 9); g.globalAlpha = 1;
      }
      const cx = 90 + (17 - (s.prod[p] - s.cons[p])) * 22 + 9;
      if (cx > 90) { line(g, cx, y + 26, cx, y + 34, AMB, 2); }
      text(g, `lag ${s.prod[p] - s.cons[p]}`, 488, y + 16, s.prod[p] - s.cons[p] > 3 ? AMB : DIM, 9);
    }
    text(g, "▲ consumer-group: signal-ingest", 90, H - 4, AMB, 9);
  },
  "NATS JetStream"(g, t, c, s) { // subject-based routing with wildcards
    const subs = [["orders.*", 0], ["orders.created", 1], ["orders.>", 2], ["fluxify.kv.prod", 3]] as const;
    const pubs = ["orders.created", "orders.paid", "fluxify.kv.prod", "orders.eu.created"];
    const match = (sub: string, p: string) => { const a = sub.split("."), b = p.split("."); for (let i = 0; i < a.length; i++) { if (a[i] === ">") return b.length > i; if (a[i] !== "*" && a[i] !== b[i]) return false; } return a.length === b.length; };
    const k = (t * 0.5) % 1, cur = pubs[Math.floor(t * 0.5) % pubs.length];
    rect(g, 14, 72, 150, 32, c); text(g, "pub " + cur, 20, 92, c, 10);
    subs.forEach(([sub], i) => {
      const y = 22 + i * 40, hit = match(sub, cur);
      line(g, 164, 88, 330, y + 14, hit ? c : LINE, hit ? 1.5 : 1);
      rect(g, 330, y, 170, 28, hit ? c : LINE); text(g, "sub " + sub, 338, y + 18, hit ? c : DIM, 10);
      if (hit) { glow(g, c); dot(g, lerp(164, 330, k), lerp(88, y + 14, k), 4, c); noGlow(g); }
    });
  },
  "RabbitMQ / SQS"(g, t, c, s) { // exchange fan-out into queues, consumers draining with acks
    s.q ??= [3, 6, 1];
    dot(g, 70, 90, 22, "#0c1017"); ring(g, 70, 90, 22, c); text(g, "exch", 56, 94, c, 10);
    ["email", "billing", "audit"].forEach((n, i) => {
      const y = 30 + i * 52;
      line(g, 92, 90, 170, y + 12);
      if (R() < 0.06) s.q[i] = Math.min(14, s.q[i] + 1);
      if (R() < 0.05 + i * 0.01) s.q[i] = Math.max(0, s.q[i] - 1);
      rect(g, 170, y, 240, 24, LINE);
      for (let m = 0; m < s.q[i]; m++) rect(g, 174 + m * 16, y + 4, 12, 16, c, true);
      text(g, n, 418, y + 16, FG, 10); text(g, `depth ${s.q[i]}`, 466, y + 16, s.q[i] > 9 ? AMB : DIM, 9);
    });
    text(g, "ack ✓  nack → DLQ  visibility 30s", 170, H - 8, DIM, 10);
  },
  "AWS SNS · EventBridge"(g, t, c, s) { // events hit the bus, rules route them to targets
    line(g, 20, 60, 500, 60, c, 2); text(g, "default event bus", 20, 50, c, 10);
    const rules = [["source: billing", 110], ["detail-type: Signup", 260], ["amount > 1000", 410]] as const;
    rules.forEach(([r, x]) => { rect(g, x - 60, 82, 120, 24, LINE); text(g, r, x - 54, 98, DIM, 9); rect(g, x - 34, 136, 68, 22, LINE); });
    text(g, "λ fn", 92, 151, FG, 10); text(g, "SQS", 248, 151, FG, 10); text(g, "SES ✉", 392, 151, FG, 10);
    s.ev ??= []; s.n ??= 0;
    if (Math.floor(t * 1.2) > s.n) { s.n++; s.ev.push({ k: 0, r: (R() * 3) | 0 }); }
    s.ev = s.ev.filter((e: any) => (e.k += 0.008) < 1);
    s.ev.forEach((e: any) => {
      const tx = rules[e.r][1];
      if (e.k < 0.5) { dot(g, lerp(20, tx, e.k * 2), 60, 4, c); }
      else { const kk = (e.k - 0.5) * 2; glow(g, c); dot(g, tx, lerp(60, 140, kk), 4, c); noGlow(g); }
    });
  },

  // ---------------- storage ----------------
  PostgreSQL(g, t, c) { // B-tree index scan walking down to a leaf
    const k = t % 4, target = Math.floor(t / 4) % 4;
    const nodes = [[260, 30], [130, 80], [390, 80], [65, 130], [195, 130], [325, 130], [455, 130]];
    const path = [0, target < 2 ? 1 : 2, [3, 4, 5, 6][target]];
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b]) => line(g, nodes[a][0], nodes[a][1] + 10, nodes[b][0], nodes[b][1] - 10, path.includes(a) && path.includes(b) && k > path.indexOf(b) * 0.6 ? c : LINE, 1.5));
    nodes.forEach(([x, y], i) => { const on = path.includes(i) && k > path.indexOf(i) * 0.6; rect(g, x - 34, y - 10, 68, 20, on ? c : LINE, false); text(g, i < 3 ? ["< 512", "< 128", "< 896"][i] : `ids ${(i - 3) * 256}…`, x - 28, y + 4, on ? c : DIM, 9); });
    text(g, k > 1.4 ? `Index Scan using users_pkey  (actual time=0.031ms rows=1)` : "EXPLAIN ANALYZE SELECT * FROM users WHERE id = $1", 20, H - 8, k > 1.4 ? OK : DIM, 10);
  },
  ClickHouse(g, t, c) { // columnar scan: only the queried columns light up, aggregate ticks up
    const cols = ["ts", "symbol", "side", "qty", "price", "venue", "algo", "pnl"], used = [0, 1, 7];
    cols.forEach((n, i) => {
      const x = 20 + i * 62, on = used.includes(i);
      text(g, n, x, 22, on ? c : DIM, 10);
      for (let r = 0; r < 12; r++) {
        const lit = on && ((t * 18 - r) % 12 + 12) % 12 < 2;
        rect(g, x, 30 + r * 9, 52, 6, lit ? c : on ? "#1e3a40" : "#11161f", true);
      }
    });
    text(g, "SELECT symbol, sum(pnl) … GROUP BY symbol", 20, H - 22, FG, 10);
    text(g, `${(t * 412).toFixed(1)}M rows scanned · 3/8 columns read`, 20, H - 8, c, 10);
  },
  "Redis / Valkey"(g, t, c, s) { // keyspace grid, hits and misses
    const cols = 16, rows = 5, w = (W - 40) / cols;
    s.cells ??= Array.from({ length: cols * rows }, () => ({ l: 0, miss: false }));
    for (let i = 0; i < 3; i++) { const p = s.cells[(R() * s.cells.length) | 0]; p.l = 1; p.miss = R() > 0.86; }
    s.cells.forEach((p: any, i: number) => { p.l *= 0.94; g.fillStyle = p.miss ? `rgba(255,122,182,${0.12 + p.l})` : `rgba(122,167,255,${0.08 + p.l})`; g.fillRect(20 + (i % cols) * w, 16 + ((i / cols) | 0) * w * 0.9, w - 4, w * 0.9 - 4); });
    text(g, "GET user:7f3c  → HIT 0.08ms     ~86% hit-rate · bloom filter guards misses", 20, H - 10, DIM, 10);
  },
  "BigQuery · Spark"(g, t, c) { // map tasks shuffle into reduce tasks
    const maps = 6, reds = 3, k = (t * 0.4) % 1;
    for (let i = 0; i < maps; i++) {
      const y = 18 + i * 25, done = k > i * 0.06;
      rect(g, 30, y, 90, 18, done ? c : LINE, false); text(g, `map ${i}`, 38, y + 13, done ? c : DIM, 9);
      for (let j = 0; j < reds; j++) {
        const y2 = 38 + j * 46; line(g, 120, y + 9, 380, y2 + 12, "#16202e");
        if (k > 0.35) { const kk = Math.min(1, (k - 0.35) * 2.5 + ((i + j) % 4) * -0.08); if (kk > 0) dot(g, lerp(120, 380, kk), lerp(y + 9, y2 + 12, kk), 2.5, c); }
      }
    }
    for (let j = 0; j < reds; j++) { const y2 = 38 + j * 46, done = k > 0.85; rect(g, 380, y2, 110, 24, done ? OK : LINE); text(g, `reduce ${j}${done ? " ✓" : ""}`, 388, y2 + 16, done ? OK : DIM, 10); }
    text(g, "stage 1 → shuffle → stage 2", 150, H - 6, DIM, 10);
  },

  // ---------------- infra ----------------
  Kubernetes(g, t, c) { // rolling update: v1 pods replaced by v2 one by one
    const n = 6, k = (t * 0.25) % 1.4, step = Math.min(n, Math.floor(k * 6));
    for (let i = 0; i < n; i++) {
      const x = 24 + i * 80, newer = i < step, terminating = i === step && k * 6 % 1 > 0.5;
      g.globalAlpha = terminating ? 0.35 : 1;
      rect(g, x, 50, 66, 60, newer ? c : "#2c3a50"); text(g, newer ? "v2" : "v1", x + 24, 76, newer ? c : DIM, 12);
      text(g, newer ? "Ready" : terminating ? "Term…" : "Ready", x + 10, 98, newer ? OK : DIM, 9);
      g.globalAlpha = 1;
    }
    text(g, "deployment/api  strategy: RollingUpdate  maxUnavailable: 0", 24, 30, FG, 10);
    text(g, `${step}/${n} updated · zero downtime`, 24, H - 16, step === n ? OK : DIM, 10);
  },
  Docker(g, t, c) { // image layers build up with cache hits, then container runs
    const layers = ["FROM oven/bun:1-alpine", "WORKDIR /app", "COPY bun.lock package.json .", "RUN bun install --production", "COPY src ./src", "CMD [\"bun\",\"src/index.ts\"]"];
    const k = (t * 1.3) % (layers.length + 3);
    layers.forEach((l, i) => {
      const y = H - 30 - i * 22; if (k < i) return;
      const cached = i < 3;
      rect(g, 20, y, 330, 18, cached ? "#13202c" : c, true);
      text(g, l, 26, y + 13, cached ? FG : "#04121c", 10);
      text(g, cached ? "CACHED" : `${(0.4 + i * 0.3).toFixed(1)}s`, 362, y + 13, cached ? DIM : c, 9);
    });
    if (k > layers.length + 0.5) { rect(g, 420, 60, 80, 60, OK); text(g, "▶ running", 426, 94, OK, 10); }
  },
  AWS(g, t, c) { // regions with latency pings
    const regions = [["us-east-1", 120, 70], ["eu-west-1", 250, 50], ["ap-south-1", 360, 100], ["ap-se-1", 430, 120], ["us-west-2", 50, 80]] as const;
    const home = regions[2];
    for (let x = 20; x < 500; x += 10) for (let y = 20; y < 160; y += 10) if (Math.sin(x * 0.03) * Math.cos(y * 0.05 + x * 0.01) > 0.2) dot(g, x, y, 1, "#1c2738");
    regions.forEach(([n, x, y], i) => {
      dot(g, x, y, 4, c); text(g, n, x + 8, y - 6, DIM, 9);
      if (n === home[0]) return;
      const k = ((t * 0.6 + i * 0.25) % 1);
      g.strokeStyle = "#2c3a50"; g.beginPath(); g.moveTo(home[1], home[2]); g.quadraticCurveTo((x + home[1]) / 2, Math.min(y, home[2]) - 40, x, y); g.stroke();
      const mx = (x + home[1]) / 2, my = Math.min(y, home[2]) - 40;
      const px = (1 - k) ** 2 * home[1] + 2 * (1 - k) * k * mx + k * k * x, py = (1 - k) ** 2 * home[2] + 2 * (1 - k) * k * my + k * k * y;
      glow(g, c); dot(g, px, py, 3, c); noGlow(g);
      text(g, `${[180, 120, 0, 60, 220][i]}ms`, x + 8, y + 8, c, 9);
    });
    ring(g, home[1], home[2], 6 + (t * 20) % 16, c);
  },
  "CI/CD"(g, t, c) { // pipeline: lint → test → build → deploy, with a flaky retry
    const st = ["lint", "test", "build", "image", "deploy"], k = (t * 0.7) % (st.length + 2);
    st.forEach((n, i) => {
      const x = 20 + i * 100, done = k > i + 1, running = k > i && !done, retry = i === 1 && k > 1.3 && k < 1.6;
      if (i) line(g, x - 20, 85, x, 85, done || running ? c : LINE, 2);
      rect(g, x, 65, 80, 40, retry ? BAD : done ? OK : running ? c : LINE);
      text(g, n, x + 10, 84, done ? OK : running ? c : DIM, 11);
      text(g, retry ? "retry ↻" : done ? "✓ " + (8 + i * 11) + "s" : running ? "running…" : "queued", x + 10, 98, retry ? BAD : DIM, 9);
    });
    text(g, "on: push → main   ·   every merge ships", 20, H - 16, DIM, 10);
  },

  // ---------------- agents ----------------
  MCP(g, t, c) { // JSON-RPC between client and server
    rect(g, 20, 40, 120, 100, c); text(g, "MCP client", 34, 62, c, 11); text(g, "(Claude)", 34, 78, DIM, 10);
    rect(g, 380, 40, 120, 100, c); text(g, "MCP server", 394, 62, c, 11); text(g, "(fluxify)", 394, 78, DIM, 10);
    const msgs = [["→", "initialize"], ["←", "capabilities"], ["→", "tools/list"], ["←", "[create_route, …]"], ["→", "tools/call create_route"], ["←", "{ ok: true }"]];
    const i = Math.floor(t * 0.9) % msgs.length, k = (t * 0.9) % 1, [dir, m] = msgs[i];
    const x = dir === "→" ? lerp(150, 370, k) : lerp(370, 150, k);
    line(g, 140, 90, 380, 90, LINE);
    glow(g, c); rect(g, x - 4, 86, 8, 8, c, true); noGlow(g);
    text(g, m, 260 - m.length * 3.2, 80, FG, 10);
    msgs.slice(0, i + 1).slice(-3).forEach(([d, mm], j) => text(g, `${d} ${mm}`, 150, 120 + j * 14, DIM, 9));
  },
  LangGraph(g, t, c) { // agent ↔ tools loop with a conditional edge to END
    const N = { start: [40, 90], agent: [190, 90], tools: [190, 30], check: [350, 90], end: [480, 90] } as Record<string, number[]>;
    const seq = ["start", "agent", "tools", "agent", "tools", "agent", "check", "end"];
    const i = Math.floor(t * 1.2) % (seq.length - 1), k = (t * 1.2) % 1;
    const draw = (a: string, b: string, curved = false) => { g.strokeStyle = LINE; g.beginPath(); g.moveTo(N[a][0], N[a][1]); curved ? g.quadraticCurveTo(N[a][0] + 50, (N[a][1] + N[b][1]) / 2, N[b][0], N[b][1]) : g.lineTo(N[b][0], N[b][1]); g.stroke(); };
    draw("start", "agent"); draw("agent", "tools", true); draw("tools", "agent", true); draw("agent", "check"); draw("check", "end");
    Object.entries(N).forEach(([n, [x, y]]) => { const on = seq[i + (k > 0.9 ? 1 : 0)] === n; dot(g, x, y, 15, "#0c1017"); ring(g, x, y, 15, on ? c : "#2c3a50"); text(g, n, x - n.length * 3.2, y + 30, on ? c : DIM, 9); });
    const a = N[seq[i]], b = N[seq[i + 1]];
    glow(g, c); dot(g, lerp(a[0], b[0], k), lerp(a[1], b[1], k), 5, c); noGlow(g);
    text(g, "state: { messages, tool_calls }  ·  edge: should_continue?", 20, H - 6, DIM, 10);
  },
  "AI SDK · RAG"(g, t, c, s) { // query embedding finds top-k neighbours, then tokens stream
    s.pts ??= Array.from({ length: 70 }, () => [20 + R() * 240, 16 + R() * 150]);
    const q = [140 + Math.sin(t * 0.4) * 60, 90 + Math.cos(t * 0.3) * 40];
    const near = [...s.pts].sort((a: number[], b: number[]) => Math.hypot(a[0] - q[0], a[1] - q[1]) - Math.hypot(b[0] - q[0], b[1] - q[1])).slice(0, 4);
    s.pts.forEach(([x, y]: number[]) => dot(g, x, y, 2, "#2c3a50"));
    near.forEach(([x, y]: number[]) => { line(g, q[0], q[1], x, y, c); dot(g, x, y, 3.5, c); });
    glow(g, AMB); dot(g, q[0], q[1], 5, AMB); noGlow(g);
    rect(g, 290, 20, 210, 140, LINE); text(g, "pgvector · top-4 · cos", 298, 38, DIM, 9);
    const ans = "RELIANCE up 2.1% on Q3 beat; analysts cite retail margin expansion [1][3]";
    const words = typed(ans, t % 7, 22).split(" ");
    let lineTxt = "", y = 60; for (const w of words) { if ((lineTxt + w).length > 26) { text(g, lineTxt, 298, y, FG, 10); y += 15; lineTxt = ""; } lineTxt += w + " "; } text(g, lineTxt + "▍", 298, y, FG, 10);
  },
  "Claude Code"(g, t, c) { // terminal: plan, diff, tests pass
    const lines: [string, string][] = [["> add rate limiting to /auth/login", AMB], ["● Reading src/routes/auth.ts", DIM], ["● Editing src/routes/auth.ts", DIM], ["  - app.post('/login', login)", BAD], ["  + app.post('/login', rateLimit(5, '1m'), login)", OK], ["● bun test  →  42 passed ✓", c]];
    const n = Math.floor((t * 1.4) % (lines.length + 3));
    lines.slice(0, n).forEach(([l, col], i) => text(g, l, 18, 26 + i * 24, col, 11));
  },

  // ---------------- edge ----------------
  React(g, t, c) { // state change re-renders only the affected subtree
    const N = [[260, 22], [140, 70], [380, 70], [80, 120], [200, 120], [330, 120], [440, 120], [200, 160]];
    const E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7]];
    const names = ["<App>", "<Dash>", "<Nav>", "<Chart>", "<PnL>", "<Menu>", "<User>", "<Cell>"];
    const k = (t * 0.8) % 2, hot = k < 1 ? [1, 4, 7] : [2, 6];
    E.forEach(([a, b]) => line(g, N[a][0], N[a][1] + 8, N[b][0], N[b][1] - 8, LINE));
    N.forEach(([x, y], i) => { const on = hot.includes(i) && (k % 1) > hot.indexOf(i) * 0.15 && (k % 1) < 0.75; if (on) glow(g, c, 14); rect(g, x - 34, y - 9, 68, 18, on ? c : "#0c1017", true); noGlow(g); rect(g, x - 34, y - 9, 68, 18, on ? c : "#2c3a50"); text(g, names[i], x - 28, y + 4, on ? "#111" : DIM, 9); });
    text(g, k < 1 ? "setPnl() → 3 renders" : "setUser() → 2 renders", 20, H - 4, c, 10);
  },
  GraphQL(g, t, c) { // query shape on the left resolves into JSON on the right
    const q = ["query {", "  user(id: 7) {", "    name", "    orders(last: 2) {", "      total", "    }", "  }", "}"];
    const r = ["{ \"user\": {", "    \"name\": \"Ada\",", "    \"orders\": [", "      { \"total\": 129 },", "      { \"total\": 48 }", "    ]", "} }"];
    const k = (t * 3) % (q.length + r.length + 6);
    q.forEach((l, i) => text(g, l, 18, 20 + i * 19, k > i ? c : "#2c3a50", 11));
    line(g, 250, 20, 250, 160, LINE);
    r.forEach((l, i) => text(g, l, 270, 20 + i * 19, k > q.length + i ? FG : "#1a2230", 11));
    if (k > q.length - 1 && k < q.length + 2) text(g, "resolvers ⇉", 190, 90, AMB, 10);
  },
  "REST / HTTP"(g, t, c) { // request waterfall
    const rows = [["GET /api/users/7", [0, 8, 14, 6]], ["GET /api/orders?u=7", [0, 0, 22, 10]], ["POST /api/events", [0, 0, 9, 3]], ["GET /static/app.js", [0, 0, 4, 18]]] as const;
    const segs = ["dns", "tls", "ttfb", "dl"], cols = [DIM, "#c9a7ff", c, OK];
    const k = Math.min(1, (t % 4) / 2.2);
    rows.forEach(([n, v], i) => {
      const y = 22 + i * 32; text(g, n, 16, y + 12, FG, 10);
      let x = 190 + i * 14;
      v.forEach((w, j) => { const ww = w * 6 * k; if (ww > 0) rect(g, x, y, ww, 14, cols[j], true); x += w * 6 * k; });
      if (k === 1) text(g, `${v.reduce((a, b) => a + b, 0)}ms`, x + 6, y + 11, DIM, 9);
    });
    segs.forEach((sg, j) => { rect(g, 190 + j * 70, H - 18, 10, 10, cols[j], true); text(g, sg, 204 + j * 70, H - 9, DIM, 9); });
  },
};

export function vizFor(name: string): Draw {
  return draws[name] ?? ((g, t, c) => text(g, name, 20, 90, c, 14));
}
