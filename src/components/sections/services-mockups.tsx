"use client";

import {
  Activity,
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Database,
  Globe2,
  Home,
  LineChart,
  MapPin,
  PieChart,
  Server,
  Settings,
  ShoppingCart,
  User,
  Users,
  Zap,
} from "lucide-react";

export function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-gray-700/80 bg-gray-800/60 px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
      <div className="flex gap-1.5">
        <div className="h-2 w-2 rounded-full bg-red-500/90 sm:h-2.5 sm:w-2.5" />
        <div className="h-2 w-2 rounded-full bg-yellow-500/90 sm:h-2.5 sm:w-2.5" />
        <div className="h-2 w-2 rounded-full bg-primary sm:h-2.5 sm:w-2.5" />
      </div>
      <div className="flex-1 truncate rounded-md bg-gray-900/80 px-2 py-0.5 text-[9px] text-gray-400 sm:px-3 sm:py-1 sm:text-[10px]">
        {url}
      </div>
    </div>
  );
}

function Sparkline({ points, color = "#ffb800" }: { points: number[]; color?: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const w = 48;
  const h = 16;
  const d = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - ((p - min) / range) * h;
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-4 w-12" aria-hidden>
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MiniLineChart({
  data,
  labels,
}: {
  data: number[];
  labels: string[];
}) {
  const max = Math.max(...data);
  const w = 200;
  const h = 56;
  const points = data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - (v / max) * (h - 8),
  }));
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${line} L${w},${h} L0,${h} Z`;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <p className="text-[9px] font-medium text-gray-400 sm:text-[10px]">Revenue (₱M)</p>
        <span className="text-[9px] font-semibold text-emerald-400">+24.8%</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-14 w-full" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffb800" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffb800" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#revGrad)" />
        <path d={line} fill="none" stroke="#ffb800" strokeWidth="2" strokeLinecap="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="2.5" fill="#ffb800" />
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-[7px] text-gray-500 sm:text-[8px]">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

function DonutChart({
  segments,
}: {
  segments: { label: string; value: number; color: string }[];
}) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  let offset = 0;
  const r = 18;
  const c = 2 * Math.PI * r;

  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0" aria-hidden>
        <circle cx="22" cy="22" r={r} fill="none" stroke="#374151" strokeWidth="5" />
        {segments.map((seg) => {
          const dash = (seg.value / total) * c;
          const el = (
            <circle
              key={seg.label}
              cx="22"
              cy="22"
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth="5"
              strokeDasharray={`${dash} ${c - dash}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 22 22)"
            />
          );
          offset += dash;
          return el;
        })}
        <text x="22" y="23" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">
          {total}%
        </text>
      </svg>
      <div className="min-w-0 flex-1 space-y-1">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center justify-between gap-1">
            <div className="flex min-w-0 items-center gap-1">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: seg.color }} />
              <span className="truncate text-[8px] text-gray-400">{seg.label}</span>
            </div>
            <span className="text-[8px] font-semibold text-gray-300">{seg.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const webStats = [
  { label: "Visitors", value: "18.2k", trend: "+18%", spark: [12, 18, 15, 22, 19, 28, 32] },
  { label: "Orders", value: "1,284", trend: "+12%", spark: [8, 14, 11, 16, 20, 18, 24] },
  { label: "Conv. rate", value: "4.8%", trend: "+0.6%", spark: [3.2, 3.8, 4.1, 4.5, 4.2, 4.7, 4.8] },
  { label: "Uptime", value: "99.97%", trend: "Stable", spark: [99.9, 99.95, 99.97, 99.96, 99.98, 99.97, 99.97] },
];

const webOrders = [
  { id: "#PCX-2841", client: "Palawan Daily News", amount: "₱42,500", status: "Paid" },
  { id: "#PCX-2840", client: "WASPI Co-op", amount: "₱18,200", status: "Processing" },
  { id: "#PCX-2839", client: "Petrosphere Inc.", amount: "₱96,000", status: "Paid" },
];

const webTrafficBars = [42, 58, 45, 72, 55, 88, 62, 94, 78, 100, 85, 92];

export function WebMockup() {
  return (
    <div className="flex h-full flex-col text-left">
      <BrowserChrome url="portal.petrocorex.com/analytics" />
      <div className="flex min-h-0 flex-1">
        <div className="hidden w-10 shrink-0 flex-col items-center gap-3 border-r border-gray-800 bg-gray-900/50 py-3 sm:flex">
          {[Home, LineChart, ShoppingCart, Users, Settings].map((Icon, i) => (
            <div
              key={i}
              className={`flex h-6 w-6 items-center justify-center rounded-md ${
                i === 1 ? "bg-primary/20 text-primary" : "text-gray-500"
              }`}
            >
              <Icon className="h-3 w-3" />
            </div>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 overflow-hidden p-2.5 sm:gap-3 sm:p-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[8px] font-medium uppercase tracking-wider text-gray-500 sm:text-[9px]">
                PetroCoreX Portal
              </p>
              <p className="text-xs font-bold text-white sm:text-sm">Commerce Dashboard</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="hidden rounded-md bg-gray-800 px-1.5 py-0.5 text-[8px] text-gray-400 sm:inline">
                Last 30 days
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[8px] font-semibold text-emerald-400">
                Live
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
            {webStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg bg-gray-800/80 p-2 ring-1 ring-gray-700/50 sm:p-2.5"
              >
                <div className="flex items-start justify-between gap-1">
                  <p className="text-[7px] text-gray-500 sm:text-[8px]">{stat.label}</p>
                  <Sparkline points={stat.spark} />
                </div>
                <p className="text-sm font-bold text-white sm:text-base">{stat.value}</p>
                <p className="text-[7px] font-medium text-primary sm:text-[8px]">{stat.trend}</p>
              </div>
            ))}
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-5">
            <div className="rounded-lg bg-gray-800/80 p-2.5 ring-1 ring-gray-700/50 sm:col-span-3">
              <MiniLineChart
                data={[2.1, 2.4, 2.2, 2.8, 3.1, 2.9, 3.4, 3.8]}
                labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]}
              />
            </div>
            <div className="rounded-lg bg-gray-800/80 p-2.5 ring-1 ring-gray-700/50 sm:col-span-2">
              <p className="mb-2 text-[9px] font-medium text-gray-400">Traffic sources</p>
              <DonutChart
                segments={[
                  { label: "Organic", value: 42, color: "#ffb800" },
                  { label: "Direct", value: 28, color: "#60a5fa" },
                  { label: "Social", value: 18, color: "#34d399" },
                  { label: "Referral", value: 12, color: "#a78bfa" },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-lg bg-gray-800/80 p-2 ring-1 ring-gray-700/50">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="text-[9px] font-medium text-gray-400">Daily sessions</p>
                <Activity className="h-3 w-3 text-primary" />
              </div>
              <div className="flex h-10 items-end gap-0.5 sm:h-12">
                {webTrafficBars.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-gradient-to-t from-primary/20 to-primary"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-gray-800/80 p-2 ring-1 ring-gray-700/50">
              <p className="mb-1.5 text-[9px] font-medium text-gray-400">Recent orders</p>
              <div className="space-y-1">
                {webOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-1 rounded-md bg-gray-900/50 px-1.5 py-1"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[8px] font-semibold text-gray-300">{order.client}</p>
                      <p className="text-[7px] text-gray-500">{order.id}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[8px] font-bold text-white">{order.amount}</p>
                      <p
                        className={`text-[7px] ${
                          order.status === "Paid" ? "text-emerald-400" : "text-primary"
                        }`}
                      >
                        {order.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const mobileTasks = [
  { title: "Site inspection #284", progress: 72, due: "Today" },
  { title: "Client sign-off", progress: 100, due: "Done" },
];

const mobileWeekData = [28, 42, 35, 58, 48, 65, 52];

export function MobileMockup() {
  return (
    <div className="relative flex h-full items-center justify-center p-3 sm:p-4">
      <div className="relative aspect-[9/16] h-[78%] max-h-[400px] w-auto min-w-[138px] max-w-[200px] shrink-0 rounded-[24px] border-[3px] border-gray-600 bg-gray-950 p-1.5 shadow-2xl shadow-black/50">
        <div className="absolute left-1/2 top-2 h-1 w-9 -translate-x-1/2 rounded-full bg-gray-700" />
        <div className="flex h-full flex-col overflow-hidden rounded-[20px] bg-gray-900">
          <div className="flex items-center justify-between border-b border-gray-800 px-3 py-2">
            <div>
              <p className="text-[9px] font-bold text-white">
                PetroCore<span className="text-primary">X</span> Field
              </p>
              <p className="text-[7px] text-gray-500">Puerto Princesa · Synced</p>
            </div>
            <div className="relative">
              <Bell className="h-3.5 w-3.5 text-gray-400" />
              <span className="absolute -right-0.5 -top-0.5 flex h-2 w-2 items-center justify-center rounded-full bg-primary text-[6px] font-bold text-gray-900">
                3
              </span>
            </div>
          </div>

          <div className="space-y-1.5 p-2.5">
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded-lg bg-gray-800/90 p-2">
                <p className="text-[7px] text-gray-500">Jobs today</p>
                <p className="text-sm font-bold text-white">12</p>
                <p className="text-[7px] text-emerald-400">+3 new</p>
              </div>
              <div className="rounded-lg bg-primary/15 p-2 ring-1 ring-primary/25">
                <p className="text-[7px] text-primary">On-site</p>
                <p className="text-sm font-bold text-white">4</p>
                <p className="text-[7px] text-gray-400">teams active</p>
              </div>
            </div>

            <div className="rounded-lg bg-gray-800/80 p-2">
              <div className="mb-1 flex items-center justify-between">
                <p className="text-[8px] font-medium text-gray-400">Weekly output</p>
                <span className="text-[7px] text-emerald-400">↑ 18%</span>
              </div>
              <div className="flex h-7 items-end gap-0.5">
                {mobileWeekData.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-sm ${i === 5 ? "bg-primary" : "bg-primary/40"}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-primary/10 p-2 ring-1 ring-primary/20">
              <div className="flex items-center gap-1">
                <Zap className="h-2.5 w-2.5 text-primary" />
                <p className="text-[8px] font-semibold text-primary">Active assignment</p>
              </div>
              <p className="mt-0.5 text-[9px] font-bold text-white">PCX Tower · Floor 3</p>
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-gray-800">
                <div className="h-full w-[72%] rounded-full bg-primary" />
              </div>
            </div>

            <div className="space-y-1">
              {mobileTasks.map((task) => (
                <div
                  key={task.title}
                  className="flex items-center gap-2 rounded-lg bg-gray-800/70 px-2 py-1.5"
                >
                  {task.progress === 100 ? (
                    <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                  ) : (
                    <Clock className="h-3 w-3 shrink-0 text-primary" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[8px] text-gray-200">{task.title}</p>
                    <div className="mt-0.5 h-0.5 overflow-hidden rounded-full bg-gray-700">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                  </div>
                  <span className="shrink-0 text-[7px] text-gray-500">{task.due}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto flex justify-around border-t border-gray-800 py-2">
            {[Home, MapPin, Calendar, User].map((Icon, i) => (
              <Icon
                key={i}
                className={`h-3.5 w-3.5 ${i === 0 ? "text-primary" : "text-gray-600"}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 right-3 space-y-2 sm:bottom-5 sm:right-4">
        <div className="rounded-xl bg-gray-800/95 p-2 ring-1 ring-gray-700/60 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
            </div>
            <div>
              <p className="text-[8px] text-gray-400">Fleet status</p>
              <p className="text-[9px] font-semibold text-white">14 / 14 online</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-gray-800/95 p-2 ring-1 ring-gray-700/60 backdrop-blur-sm">
          <div className="flex -space-x-1.5">
            {["#ffb800", "#60a5fa", "#34d399", "#f472b6"].map((c) => (
              <div
                key={c}
                className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-900 text-[7px] font-bold text-gray-900"
                style={{ background: c }}
              >
                P
              </div>
            ))}
            <div className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-900 bg-gray-700 text-[7px] text-gray-300">
              +8
            </div>
          </div>
          <p className="mt-1 text-[8px] text-gray-400">Field team active</p>
        </div>
      </div>
    </div>
  );
}

const techIntegrations = [
  { name: "CRM", status: "Connected", latency: "42ms", color: "bg-emerald-500" },
  { name: "ERP", status: "Connected", latency: "68ms", color: "bg-emerald-500" },
  { name: "Analytics", status: "Syncing", latency: "—", color: "bg-primary" },
  { name: "Payments", status: "Connected", latency: "31ms", color: "bg-emerald-500" },
  { name: "Email", status: "Connected", latency: "55ms", color: "bg-emerald-500" },
  { name: "Storage", status: "Connected", latency: "24ms", color: "bg-emerald-500" },
];

const techEvents = [
  { time: "09:41:02", msg: "Invoice #8821 → CRM updated", type: "sync" },
  { time: "09:40:58", msg: "Webhook delivered to ERP", type: "ok" },
  { time: "09:40:44", msg: "Report PDF generated", type: "job" },
  { time: "09:40:31", msg: "Payment gateway ping OK", type: "ok" },
];

const apiLatency = [45, 52, 38, 61, 48, 42, 55, 39, 44, 36, 41, 38];

export function TechMockup() {
  return (
    <div className="flex h-full flex-col text-left">
      <BrowserChrome url="api.petrocorex.com/control-panel" />
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden p-2.5 sm:gap-2.5 sm:p-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8px] uppercase tracking-wider text-gray-500 sm:text-[9px]">
              Integration Hub
            </p>
            <p className="text-xs font-bold text-white sm:text-sm">Operations Control</p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] font-semibold text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Healthy
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {[
            { label: "API calls", value: "2.4M", icon: Server },
            { label: "Automations", value: "24", icon: Zap },
            { label: "Data synced", value: "847 GB", icon: Database },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-lg bg-gray-800/80 p-2 ring-1 ring-gray-700/50"
            >
              <Icon className="mb-1 h-3 w-3 text-primary" />
              <p className="text-[7px] text-gray-500 sm:text-[8px]">{label}</p>
              <p className="text-xs font-bold text-white sm:text-sm">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-lg bg-gray-800/80 p-2 ring-1 ring-gray-700/50">
            <p className="mb-1.5 text-[9px] font-medium text-gray-400">Connected services</p>
            <div className="grid grid-cols-2 gap-1.5">
              {techIntegrations.map((item) => (
                <div
                  key={item.name}
                  className="rounded-md bg-gray-900/60 px-2 py-1.5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[8px] font-semibold text-white">{item.name}</p>
                    <span className={`h-1.5 w-1.5 rounded-full ${item.color}`} />
                  </div>
                  <p className="text-[7px] text-gray-500">{item.status}</p>
                  {item.latency !== "—" && (
                    <p className="text-[7px] text-gray-600">{item.latency}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="rounded-lg bg-gray-800/80 p-2 ring-1 ring-gray-700/50">
              <div className="mb-1 flex items-center justify-between">
                <p className="text-[9px] font-medium text-gray-400">API latency (ms)</p>
                <PieChart className="h-3 w-3 text-primary" />
              </div>
              <div className="flex h-10 items-end gap-0.5">
                {apiLatency.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-sm ${
                      h > 55 ? "bg-amber-500/70" : "bg-emerald-500/70"
                    }`}
                    style={{ height: `${(h / 70) * 100}%` }}
                  />
                ))}
              </div>
              <p className="mt-1 text-[7px] text-gray-500">Avg 44ms · p99 61ms</p>
            </div>

            <div className="min-h-0 flex-1 rounded-lg bg-gray-800/80 p-2 ring-1 ring-gray-700/50">
              <p className="mb-1 text-[9px] font-medium text-gray-400">Live event stream</p>
              <div className="space-y-1 overflow-hidden">
                {techEvents.map((ev) => (
                  <div
                    key={ev.time}
                    className="flex items-start gap-1.5 rounded bg-gray-900/50 px-1.5 py-1 font-mono"
                  >
                    <span className="shrink-0 text-[7px] text-gray-600">{ev.time}</span>
                    <span className="truncate text-[7px] text-gray-300">{ev.msg}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-gray-800/80 p-2 ring-1 ring-gray-700/50">
          <p className="mb-1.5 text-[9px] font-medium text-gray-400">Workflow pipeline</p>
          <div className="flex items-center gap-1">
            {["Lead in", "CRM", "Quote", "Invoice", "Notify"].map((step, i) => (
              <div key={step} className="flex min-w-0 flex-1 items-center">
                <div
                  className={`w-full truncate rounded px-1 py-0.5 text-center text-[7px] font-medium sm:text-[8px] ${
                    i <= 3 ? "bg-primary/20 text-primary" : "bg-gray-700/80 text-gray-400"
                  }`}
                >
                  {step}
                </div>
                {i < 4 && (
                  <div className="mx-0.5 h-px w-1 shrink-0 bg-gray-600 sm:w-1.5" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-primary/15 px-2.5 py-1.5 ring-1 ring-primary/25">
          <div className="flex items-center gap-1.5">
            <Globe2 className="h-3 w-3 text-primary" />
            <span className="text-[9px] font-medium text-primary">Automations running</span>
          </div>
          <span className="text-sm font-bold text-white">24</span>
        </div>
      </div>
    </div>
  );
}
