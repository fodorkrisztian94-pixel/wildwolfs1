import { useEffect, useRef, useState } from 'react';
import {
  Users, Target, Crown, Crosshair, Zap, Eye, Shield, Check, Save,
  Plus, Link2, ExternalLink, Pencil, Trash2, X, Map as MapIcon, Maximize2,
  Swords, Briefcase, ClipboardList,
  CalendarDays, ChevronLeft, ChevronRight, ChevronDown, Clock, Trophy, Globe,
  Eraser, Undo2, ZoomIn, ZoomOut, Maximize,
} from 'lucide-react';
import logoUrl from 'container:///mnt/data/src/assets/1ad399246c5d26ef-image_21c314f9caae.webp';
import mirageUrl from 'container:///mnt/data/src/assets/817d221ce6cc9e11-image_6a8647039f8f.webp';
import dust2Url from 'container:///mnt/data/src/assets/8375142a051c6eaa-image_d9bc7089106a.webp';
import infernoUrl from 'container:///mnt/data/src/assets/591c4bc7cc964e34-image_cc5bd8e0112d.webp';
import nukeUrl from 'container:///mnt/data/src/assets/cbc6c98940d65515-image_58c81432d65d.webp';
import ancientUrl from 'container:///mnt/data/src/assets/7a1f450ce6a9e4c8-image_ebd6b24ce9db.webp';
import cacheUrl from 'container:///mnt/data/src/assets/495615db722a16ff-image_6eaf4c9ce60d.webp';
import anubisUrl from 'container:///mnt/data/src/assets/f4ddd7860f8f20e1-image_f5dd61e63daa.webp';
import iglUrl from 'container:///mnt/data/src/assets/5a0069e9a6ee7e7b-image_be1f5ab47375.webp';
import awpUrl from 'container:///mnt/data/src/assets/57060fe7a17fdc16-image_3b5c5414ffc6.webp';
import entryUrl from 'container:///mnt/data/src/assets/11104c70500db334-image_c947369aceaf.webp';
import lurkerUrl from 'container:///mnt/data/src/assets/07388365a9416698-image_43f0f2b768ac.webp';
import supportUrl from 'container:///mnt/data/src/assets/12b9dddd2138bd2c-image_3de059e56d04.webp';
import riflerUrl from 'container:///mnt/data/src/assets/9ca1cfea0b3dd680-image_fa34cb9b263a.webp';
import managerUrl from 'container:///mnt/data/src/assets/c1d72405aada6db4-image_cd594d416c40.webp';
import coachUrl from 'container:///mnt/data/src/assets/822336a60b646863-image_370b1133365d.webp';
import mirageTopUrl from 'container:///mnt/data/src/assets/3e6e7c56727644f3-img-u7540372344219024071-8.webp';
import dust2TopUrl from 'container:///mnt/data/src/assets/34fe4895403bccc0-img-u7540372344219024071-3.webp';
import infernoTopUrl from 'container:///mnt/data/src/assets/409bc2a51ff2da92-img-u7540372344219024071-1.webp';
import nukeUpperUrl from 'container:///mnt/data/src/assets/ac3473558b24db69-img-u7540372344219024071-6.webp';
import nukeLowerUrl from 'container:///mnt/data/src/assets/e19d0f49afe4ea09-img-u7540372344219024071-5.webp';
import ancientTopUrl from 'container:///mnt/data/src/assets/9a53480c98bac875-img-u7540372344219024071-2.webp';
import cacheTopUrl from 'container:///mnt/data/src/assets/316541ddc8578a5b-img-u7540372344219024071-4.webp';
import anubisTopUrl from 'container:///mnt/data/src/assets/53b55720e8dba420-img-u7540372344219024071-7.webp';
import bgUrl from 'container:///mnt/data/src/assets/0cee04892d6271fe-image_7aec39842fd1.webp';
import aExecuteCoverUrl from 'container:///mnt/data/src/assets/acaaac4ba4072236-img-u7540398093736364379-1.jpg';

/* ---------- records API ---------- */
type Rec = { id: string; value: Record<string, unknown>; created_at?: string };

async function api(action: string, args: Record<string, unknown>): Promise<unknown> {
  const res = await fetch("actions", {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action, args }),
  });
  const body = (await res.json().catch(() => null)) as { data?: unknown; error?: string } | null;
  if (!res.ok || !body || body.error) {
    throw new Error(body?.error || `Hiba (${res.status})`);
  }
  return body.data;
}

/* ---------- A Csapat ---------- */
const ROLES = [
  { id: 'igl', role: 'IGL', icon: 'crown' as const, image: iglUrl },
  { id: 'awp', role: 'AWP', icon: 'crosshair' as const, image: awpUrl },
  { id: 'entry', role: 'Entry', icon: 'zap' as const, image: entryUrl },
  { id: 'lurker', role: 'Lurker', icon: 'eye' as const, image: lurkerUrl },
  { id: 'support', role: 'Support', icon: 'shield' as const, image: supportUrl },
  { id: 'rifler', role: 'Rifler', icon: 'swords' as const, image: riflerUrl },
];

/* Vezetőség: külön alrész a játékosok alatt, csak név + megjegyzés mezővel */
const STAFF = [
  { id: 'manager', role: 'Manager', icon: 'briefcase' as const, image: managerUrl },
  { id: 'coach', role: 'Edző', icon: 'clipboard' as const, image: coachUrl },
];

const ALL_ROLES = [...ROLES, ...STAFF];

type Profile = {
  name: string;
  favMap: string;
  favWeapon: string;
  favPistol: string;
  premier: string;
  faceit: string;
  bio: string;
};
const EMPTY_PROFILE: Profile = {
  name: '', favMap: '', favWeapon: '', favPistol: '', premier: '', faceit: '', bio: '',
};

function RoleIcon({ kind }: { kind: (typeof ALL_ROLES)[number]['icon'] }) {
  const cls = 'text-[var(--ice)]';
  if (kind === 'crown') return <Crown size={24} className={cls} />;
  if (kind === 'crosshair') return <Crosshair size={24} className={cls} />;
  if (kind === 'zap') return <Zap size={24} className={cls} />;
  if (kind === 'eye') return <Eye size={24} className={cls} />;
  if (kind === 'swords') return <Swords size={24} className={cls} />;
  if (kind === 'briefcase') return <Briefcase size={24} className={cls} />;
  if (kind === 'clipboard') return <ClipboardList size={24} className={cls} />;
  return <Shield size={24} className={cls} />;
}

function SectionHead({ icon, title, sub, asH1 }: {
  icon: React.ReactNode; title: string; sub?: string; asH1?: boolean;
}) {
  const Heading = asH1 ? 'h1' : 'h2';
  return (
    <div className="mb-8 sm:mb-10">
      <div className="flex items-center gap-3">
        <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">{icon}</span>
        <Heading className="font-display text-glow text-[clamp(1.4rem,4.5vw,2.2rem)] font-extrabold uppercase tracking-wide text-white">
          {title}
        </Heading>
      </div>
      {sub ? <p className="text-glow mt-3 max-w-2xl text-base font-medium text-[var(--silver)] sm:text-lg">{sub}</p> : null}
      <div className="mt-5 h-px w-full bg-gradient-to-r from-[var(--ice)] via-[var(--line-strong)] to-transparent" />
    </div>
  );
}

function Msg({ msg }: { msg: { kind: 'ok' | 'err'; text: string } }) {
  return (
    <p
      aria-live="polite"
      className={`rounded-2xl border px-4 py-3 text-base font-semibold [overflow-wrap:anywhere] ${
        msg.kind === 'ok'
          ? 'border-[var(--line-strong)] bg-[rgba(125,215,255,0.1)] text-[var(--ice)]'
          : 'border-[rgba(255,138,138,0.35)] bg-[rgba(255,138,138,0.08)] text-[var(--danger)]'
      }`}
    >
      {msg.text}
    </p>
  );
}

/* ---------- taktika linkek ---------- */
const MAPS = ['Mirage', 'Dust II', 'Inferno', 'Nuke', 'Ancient', 'Cache', 'Anubis', 'Egyéb'] as const;
type MapName = (typeof MAPS)[number];

/* ---------- pályák ---------- */
const MAP_CARDS: {
  map: MapName;
  image: string | null;
  desc: string;
  overhead: { label: string; image: string }[];
}[] = [
  {
    map: 'Mirage',
    image: mirageUrl,
    desc: 'Sivatagi város két bombalerakóval — a középső terület birtoklása nyitja meg mindkét oldalt.',
    overhead: [{ label: 'Felülnézeti pályarajz', image: mirageTopUrl }],
  },
  {
    map: 'Dust II',
    image: dust2Url,
    desc: 'A klasszikus sivatagi pálya: hosszú egyenesek, alagutak és gyors, látványos párbajok.',
    overhead: [{ label: 'Felülnézeti pályarajz', image: dust2TopUrl }],
  },
  {
    map: 'Inferno',
    image: infernoUrl,
    desc: 'Szűk utcák és szoros sarkok egy mediterrán kisvárosban — itt a utility időzítése dönt.',
    overhead: [{ label: 'Felülnézeti pályarajz', image: infernoTopUrl }],
  },
  {
    map: 'Nuke',
    image: nukeUrl,
    desc: 'Ipari erőmű két szinten egymás felett, ahol a függőleges mozgás és a hangok olvasása kulcsfontosságú.',
    overhead: [
      { label: 'Felső szint (A)', image: nukeUpperUrl },
      { label: 'Alsó szint (B)', image: nukeLowerUrl },
    ],
  },
  {
    map: 'Ancient',
    image: ancientUrl,
    desc: 'Dzsungelbe vesző ősi romok, sűrű növényzettel és közeli, intenzív összecsapásokkal.',
    overhead: [{ label: 'Felülnézeti pályarajz', image: ancientTopUrl }],
  },
  {
    map: 'Cache',
    image: cacheUrl,
    desc: 'Elhagyatott raktárépület szűk folyosókkal — a középső területért folyó harc adja a kör ritmusát.',
    overhead: [{ label: 'Felülnézeti pályarajz', image: cacheTopUrl }],
  },
  {
    map: 'Anubis',
    image: anubisUrl,
    desc: 'Ókori templomromok és csatornák a vízparton, ahol a gyors forgatások és a meglepetés dönt.',
    overhead: [{ label: 'Felülnézeti pályarajz', image: anubisTopUrl }],
  },
];

type TacticLink = {
  recordId: string;
  name: string;
  url: string;
  map: MapName;
  note: string;
  createdAt: string;
  pinned?: boolean;
  cover?: string;
};

/* A csapatnak már belinkelt taktika. Mentett példánya a tactic_links
   gyűjteményben van; ez a kártya csak akkor jelenik meg külön, ha a
   mentett lista nem tölthető be, így sosem duplikálódik. */
const FEATURED_TACTIC: TacticLink = {
  recordId: 'featured-mibr-mirage-a-execute',
  name: 'MIBR Mirage A Execute',
  url: 'https://www.cs2.app/tactic-directory/mibr-mirage-a-execute',
  map: 'Mirage',
  note: '',
  createdAt: '',
  pinned: true,
  cover: aExecuteCoverUrl,
};

/* Az A Execute taktikához kapott borítókép: a mentett példányra is
   rákerül, ha a link vagy a név egyezik. */
function aExecuteCover(t: { name: string; url: string }): string | undefined {
  const sameUrl = t.url.replace(/\/+$/, '') === FEATURED_TACTIC.url;
  const sameName = t.name.trim().toLowerCase() === FEATURED_TACTIC.name.toLowerCase();
  return sameUrl || sameName ? aExecuteCoverUrl : undefined;
}

/* Csak http/https link fogadható el; ha nincs előtag, https:// kerül elé. */
function normalizeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const u = new URL(withScheme);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (!u.hostname.includes('.')) return null;
    return u.toString();
  } catch {
    return null;
  }
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/* ---------- verseny oldalak ---------- */
type CompetitionSite = {
  recordId: string;
  name: string;
  url: string;
  note: string;
  createdAt: string;
  pinned?: boolean;
};

/* Az első verseny oldal. Addig jelenik meg így, amíg nincs mentett
   példánya a competition_sites gyűjteményben; szerkesztéskor mentett
   rekord lesz belőle, törléskor pedig egy rejtő rekord kerül mentésre,
   így nem jelenik meg újra. */
const FEATURED_SITE: CompetitionSite = {
  recordId: 'featured-vieforit',
  name: 'Vieforit',
  url: 'https://vieforit.com/',
  note: '',
  createdAt: '',
  pinned: true,
};

/* ---------- menetrend ---------- */
/* Csak ez a négy típus választható új eseménynél. */
const EVENT_TYPES = [
  { id: 'edzes', label: 'Edzés', color: '#7dd7ff', bg: 'rgba(125,215,255,0.16)', border: 'rgba(125,215,255,0.45)' },
  { id: 'meccs', label: 'Meccs', color: '#fb923c', bg: 'rgba(251,146,60,0.15)', border: 'rgba(251,146,60,0.45)' },
  { id: 'verseny', label: 'Verseny', color: '#ffd75e', bg: 'rgba(255,215,94,0.16)', border: 'rgba(255,215,94,0.55)' },
  { id: 'megbeszeles', label: 'Megbeszélés', color: '#c4b5fd', bg: 'rgba(196,181,253,0.14)', border: 'rgba(196,181,253,0.42)' },
] as const;

/* Korábban mentett események régi típusai: már nem választhatók,
   de a meglévő események továbbra is megjelennek a saját színükkel. */
const LEGACY_EVENT_TYPES = [
  { id: 'gyakorlas', label: 'Gyakorlás', color: '#6ee7b7', bg: 'rgba(110,231,183,0.14)', border: 'rgba(110,231,183,0.42)' },
  { id: 'egyeb', label: 'Egyéb', color: '#93a7bb', bg: 'rgba(147,167,187,0.14)', border: 'rgba(147,167,187,0.42)' },
] as const;

const ALL_EVENT_TYPES = [...EVENT_TYPES, ...LEGACY_EVENT_TYPES];
type EventType = (typeof ALL_EVENT_TYPES)[number]['id'];

type ScheduleEvent = {
  recordId: string;
  title: string;
  type: EventType;
  date: string; /* YYYY-MM-DD */
  start: string; /* HH:MM */
  end: string; /* HH:MM vagy üres */
  note: string;
  createdAt: string;
};

function typeMeta(type: EventType) {
  return ALL_EVENT_TYPES.find((t) => t.id === type) ?? LEGACY_EVENT_TYPES[LEGACY_EVENT_TYPES.length - 1];
}

const MONTHS_HU = [
  'január', 'február', 'március', 'április', 'május', 'június',
  'július', 'augusztus', 'szeptember', 'október', 'november', 'december',
];
const WEEKDAYS_HU = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function dateKeyOf(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function todayKey(): string {
  return dateKeyOf(new Date());
}

function parseDateKey(key: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return dateKeyOf(d) === key ? d : null;
}

function formatDateHu(key: string): string {
  const d = parseDateKey(key);
  if (!d) return key;
  const weekday = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'][d.getDay()];
  return `${d.getFullYear()}. ${MONTHS_HU[d.getMonth()]} ${d.getDate()}., ${weekday}`;
}

/* Hétfővel kezdődő havi rács, az előző/következő hónap napjaival kiegészítve. */
function buildCalendarCells(year: number, month: number): { key: string; day: number; inMonth: boolean }[] {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const total = Math.ceil((offset + daysInMonth) / 7) * 7;
  const cells: { key: string; day: number; inMonth: boolean }[] = [];
  for (let i = 0; i < total; i++) {
    const d = new Date(year, month, 1 - offset + i);
    cells.push({ key: dateKeyOf(d), day: d.getDate(), inMonth: d.getMonth() === month });
  }
  return cells;
}

function sortEvents(list: ScheduleEvent[]): ScheduleEvent[] {
  return [...list].sort(
    (a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start) || a.title.localeCompare(b.title),
  );
}

const inputCls =
  'mt-1.5 w-full min-w-0 rounded-2xl border border-[var(--line)] bg-black/35 px-4 py-3 text-base font-semibold text-white placeholder:text-[var(--muted)]';
const labelCls = 'block text-sm font-bold uppercase tracking-wider text-[var(--muted)]';

/* ---------- pályarajz ceruza ---------- */
/* Egy vonal: szín, vastagság (800px széles rajzhoz mérve), radír-e,
   és a pontok a rajz méretéhez viszonyítva (0–1), így bármekkora
   képernyőn ugyanott jelenik meg. */
type Stroke = {
  color: string;
  width: number;
  erase: boolean;
  points: { x: number; y: number }[];
};

const DRAW_COLORS = [
  { name: 'Piros', value: '#ff4d4d' },
  { name: 'Narancs', value: '#fb923c' },
  { name: 'Sárga', value: '#ffd75e' },
  { name: 'Zöld', value: '#3ddc84' },
  { name: 'Kék', value: '#38b6ff' },
  { name: 'Lila', value: '#c084fc' },
  { name: 'Fehér', value: '#ffffff' },
] as const;

const DRAW_WIDTHS = [
  { label: 'Vékony', value: 3 },
  { label: 'Közepes', value: 6 },
  { label: 'Vastag', value: 11 },
] as const;

/* A pontok tömören mentődnek: koordinátánként 2 karakter (0–1000, 36-os számrendszer). */
function encodePoints(points: { x: number; y: number }[]): string {
  return points
    .map((p) =>
      [p.x, p.y]
        .map((v) => Math.max(0, Math.min(1000, Math.round(v * 1000))).toString(36).padStart(2, '0'))
        .join(''),
    )
    .join('');
}

function decodePoints(raw: string): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i + 4 <= raw.length; i += 4) {
    const x = parseInt(raw.slice(i, i + 2), 36) / 1000;
    const y = parseInt(raw.slice(i + 2, i + 4), 36) / 1000;
    if (Number.isFinite(x) && Number.isFinite(y)) points.push({ x, y });
  }
  return points;
}

function strokeToValue(s: Stroke) {
  return { c: s.color, w: s.width, e: s.erase ? 1 : 0, p: encodePoints(s.points) };
}

function strokeFromValue(v: unknown): Stroke | null {
  if (!v || typeof v !== 'object') return null;
  const o = v as Record<string, unknown>;
  const points = decodePoints(String(o.p ?? ''));
  if (points.length === 0) return null;
  return {
    color: String(o.c ?? '#ff4d4d'),
    width: Number(o.w) > 0 ? Number(o.w) : 6,
    erase: o.e === 1,
    points,
  };
}

function paintStroke(ctx: CanvasRenderingContext2D, s: Stroke, w: number, h: number) {
  if (s.points.length === 0) return;
  ctx.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over';
  ctx.strokeStyle = s.color;
  ctx.lineWidth = Math.max(1, (s.width * w) / 800) * (s.erase ? 2.5 : 1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(s.points[0].x * w, s.points[0].y * h);
  if (s.points.length === 1) {
    ctx.lineTo(s.points[0].x * w + 0.01, s.points[0].y * h + 0.01);
  } else {
    for (const p of s.points.slice(1)) ctx.lineTo(p.x * w, p.y * h);
  }
  ctx.stroke();
  ctx.globalCompositeOperation = 'source-over';
}

/* Átlátszó rajzvászon a pályarajz fölött. Kikapcsolt ceruzával nem fogja
   meg az érintést, így az oldal normálisan görgethető. */
function DrawingCanvas({ strokes, active, tool, color, width, scale, cancelSignal, onCommit }: {
  strokes: Stroke[];
  active: boolean;
  tool: 'pen' | 'eraser';
  color: string;
  width: number;
  /* zoom szint: változás után élesebbre rajzoljuk újra a vonalakat */
  scale: number;
  /* növelésére a félbehagyott vonal eldobódik (pl. pinch zoom indulásakor) */
  cancelSignal: number;
  onCommit: (s: Stroke) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentRef = useRef<Stroke | null>(null);
  const strokesRef = useRef(strokes);
  strokesRef.current = strokes;

  function redraw() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    /* nagy zoomnál se nőjön korlátlanul a vászon mérete */
    const bitmapScale = Math.min(dpr, 2600 / Math.max(rect.width, rect.height));
    const w = Math.max(1, Math.round(rect.width * bitmapScale));
    const h = Math.max(1, Math.round(rect.height * bitmapScale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    for (const s of strokesRef.current) paintStroke(ctx, s, w, h);
    if (currentRef.current) paintStroke(ctx, currentRef.current, w, h);
  }

  useEffect(() => { redraw(); }, [strokes]);

  /* zoom közben a vászon a rajzzal együtt nagyítódik; amikor a zoom
     megáll, újrarajzoljuk a vonalakat az új méretben, hogy élesek legyenek */
  useEffect(() => {
    const t = window.setTimeout(() => redraw(), 140);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scale]);

  useEffect(() => {
    if (cancelSignal > 0) {
      currentRef.current = null;
      redraw();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cancelSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => redraw());
    ro.observe(canvas);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pointFromEvent(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    };
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label="Rajzvászon a pályarajz fölött"
      className="absolute inset-0 h-full w-full"
      style={{
        touchAction: active ? 'none' : 'auto',
        pointerEvents: active ? 'auto' : 'none',
        cursor: active ? 'crosshair' : 'default',
      }}
      onPointerDown={(e) => {
        if (!active) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        currentRef.current = {
          color, width, erase: tool === 'eraser', points: [pointFromEvent(e)],
        };
        redraw();
      }}
      onPointerMove={(e) => {
        const cur = currentRef.current;
        if (!active || !cur) return;
        const p = pointFromEvent(e);
        const last = cur.points[cur.points.length - 1];
        if (Math.hypot(p.x - last.x, p.y - last.y) < 0.0025) return;
        cur.points.push(p);
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (canvas && ctx) {
          paintStroke(ctx, { ...cur, points: [last, p] }, canvas.width, canvas.height);
        }
      }}
      onPointerUp={() => {
        const cur = currentRef.current;
        currentRef.current = null;
        if (cur && cur.points.length > 0) onCommit(cur);
      }}
      onPointerCancel={() => {
        currentRef.current = null;
        redraw();
      }}
    />
  );
}

/* ---------- zoomolható pályarajz ---------- */
/* A rajz és a rajzvászon együtt mozog egy transzformált rétegben, így a
   mentett vonalak zoomtól függetlenül a helyükön maradnak, és nagyítva
   is pontosan oda rajzolunk, ahova mutatunk (a vászon a saját, már
   nagyított méretéhez viszonyít). Zoom: +/− gomb, egérgörgő a kurzor
   helyén, kétujjas pinch, dupla kattintás/érintés. Nagyítva ceruza
   nélkül húzással mozgatható a rajz. */
type BoardView = { scale: number; tx: number; ty: number };
const BOARD_MIN_SCALE = 1;
const BOARD_MAX_SCALE = 5;

function MapBoard({ image, alt, label, strokes, pencilOn, tool, color, width, onCommit }: {
  image: string;
  alt: string;
  label: string;
  strokes: Stroke[];
  pencilOn: boolean;
  tool: 'pen' | 'eraser';
  color: string;
  width: number;
  onCommit: (s: Stroke) => void;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<BoardView>({ scale: 1, tx: 0, ty: 0 });
  const viewRef = useRef(view);
  const [cancelSignal, setCancelSignal] = useState(0);
  const [panning, setPanning] = useState(false);
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const gestureRef = useRef({
    mode: 'none' as 'none' | 'draw' | 'pan' | 'pinch' | 'pinch-end',
    downTime: 0,
    downX: 0,
    downY: 0,
    lastX: 0,
    lastY: 0,
    moved: 0,
    pinchDist: 0,
    pinchMid: { x: 0, y: 0 },
  });
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);

  /* A rajz ne csússzon ki a keretből: ha nagyobb a keretnél, a szélei
     legfeljebb a keret széléig húzhatók, ha kisebb, középen marad. */
  function clampView(v: BoardView): BoardView {
    const scale = Math.max(BOARD_MIN_SCALE, Math.min(BOARD_MAX_SCALE, v.scale));
    if (scale === BOARD_MIN_SCALE) return { scale, tx: 0, ty: 0 };
    const vp = viewportRef.current;
    const inner = innerRef.current;
    if (!vp || !inner) return { ...v, scale };
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    const bw = inner.offsetWidth;
    const bh = inner.offsetHeight;
    const baseLeft = (vw - bw) / 2;
    const rw = bw * scale;
    const rh = bh * scale;
    const tx = rw <= vw
      ? (vw - rw) / 2 - baseLeft
      : Math.min(-baseLeft, Math.max(vw - baseLeft - rw, v.tx));
    const ty = rh <= vh
      ? (vh - rh) / 2
      : Math.min(0, Math.max(vh - rh, v.ty));
    return { scale, tx, ty };
  }

  function applyView(v: BoardView) {
    const clamped = clampView(v);
    viewRef.current = clamped;
    setView(clamped);
  }

  /* Zoom úgy, hogy a megadott képernyőpont alatti rész helyben maradjon. */
  function zoomAt(clientX: number, clientY: number, targetScale: number) {
    const inner = innerRef.current;
    if (!inner) return;
    const cur = viewRef.current;
    const scale = Math.max(BOARD_MIN_SCALE, Math.min(BOARD_MAX_SCALE, targetScale));
    const rect = inner.getBoundingClientRect();
    applyView({
      scale,
      tx: cur.tx + (clientX - rect.left) * (1 - scale / cur.scale),
      ty: cur.ty + (clientY - rect.top) * (1 - scale / cur.scale),
    });
  }

  function zoomStep(factor: number) {
    const vp = viewportRef.current;
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, viewRef.current.scale * factor);
  }

  function resetView() {
    applyView({ scale: 1, tx: 0, ty: 0 });
  }

  /* Egérgörgős zoom a kurzor helyén (nem passzív figyelő kell, hogy
     közben az oldal ne görögjön), plusz méretváltozáskor újrarendezés. */
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, viewRef.current.scale * Math.exp(-e.deltaY * 0.0015));
    };
    const onResize = () => applyView(viewRef.current);
    vp.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', onResize);
    return () => {
      vp.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onPointerDownCapture(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest('[data-zoom-controls]')) return;
    const pointers = pointersRef.current;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gestureRef.current;
    if (pointers.size === 2) {
      /* második ujj: pinch zoom indul, a félbehagyott vonal eldobódik,
         és a vászon nem kapja meg ezt az érintést */
      e.preventDefault();
      e.stopPropagation();
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* nem baj */ }
      const pts = [...pointers.values()];
      g.mode = 'pinch';
      g.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      g.pinchMid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      setCancelSignal((s) => s + 1);
      setPanning(false);
      return;
    }
    if (pointers.size > 2) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    g.mode = pencilOn ? 'draw' : 'pan';
    g.downTime = Date.now();
    g.downX = e.clientX;
    g.downY = e.clientY;
    g.lastX = e.clientX;
    g.lastY = e.clientY;
    g.moved = 0;
    if (!pencilOn) {
      e.preventDefault();
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* nem baj */ }
      if (viewRef.current.scale > 1) setPanning(true);
    }
  }

  function onPointerMoveCapture(e: React.PointerEvent<HTMLDivElement>) {
    const pointers = pointersRef.current;
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gestureRef.current;
    if (g.mode === 'pinch' && pointers.size >= 2) {
      e.preventDefault();
      e.stopPropagation();
      const pts = [...pointers.values()].slice(0, 2);
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      const inner = innerRef.current;
      if (g.pinchDist > 0 && dist > 0 && inner) {
        const cur = viewRef.current;
        const scale = Math.max(
          BOARD_MIN_SCALE,
          Math.min(BOARD_MAX_SCALE, (cur.scale * dist) / g.pinchDist),
        );
        const rect = inner.getBoundingClientRect();
        const dx = mid.x - g.pinchMid.x;
        const dy = mid.y - g.pinchMid.y;
        applyView({
          scale,
          tx: cur.tx + dx + (mid.x - (rect.left + dx)) * (1 - scale / cur.scale),
          ty: cur.ty + dy + (mid.y - (rect.top + dy)) * (1 - scale / cur.scale),
        });
      }
      g.pinchDist = dist;
      g.pinchMid = mid;
      return;
    }
    if (g.mode === 'pan' && pointers.size === 1) {
      const dx = e.clientX - g.lastX;
      const dy = e.clientY - g.lastY;
      g.moved = Math.max(g.moved, Math.hypot(e.clientX - g.downX, e.clientY - g.downY));
      g.lastX = e.clientX;
      g.lastY = e.clientY;
      const cur = viewRef.current;
      if (cur.scale > 1 && (dx !== 0 || dy !== 0)) {
        applyView({ scale: cur.scale, tx: cur.tx + dx, ty: cur.ty + dy });
      }
    }
  }

  function endPointer(e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) {
    const pointers = pointersRef.current;
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    const g = gestureRef.current;
    if (g.mode === 'pinch' || g.mode === 'pinch-end') {
      /* a pinch után maradó ujj ne kezdjen rajzolni vagy mozgatni */
      g.mode = pointers.size === 0 ? 'none' : 'pinch-end';
      setPanning(false);
      return;
    }
    if (!cancelled && g.mode === 'pan' && pointers.size === 0) {
      /* dupla kattintás / dupla érintés: zoom be, illetve ki */
      if (Date.now() - g.downTime < 350 && g.moved < 12) {
        const last = lastTapRef.current;
        const now = Date.now();
        if (last && now - last.time < 400 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 48) {
          lastTapRef.current = null;
          if (viewRef.current.scale > 1.05) resetView();
          else zoomAt(e.clientX, e.clientY, 2.5);
        } else {
          lastTapRef.current = { time: now, x: e.clientX, y: e.clientY };
        }
      }
    }
    if (pointers.size === 0) {
      g.mode = 'none';
      setPanning(false);
    }
  }

  const zoomBtnCls =
    'flex h-10 w-10 items-center justify-center rounded-full text-white transition enabled:hover:bg-[rgba(125,215,255,0.16)] enabled:hover:text-[var(--ice)] disabled:opacity-40';

  return (
    <div>
      <div
        ref={viewportRef}
        onPointerDownCapture={onPointerDownCapture}
        onPointerMoveCapture={onPointerMoveCapture}
        onPointerUpCapture={(e) => endPointer(e, false)}
        onPointerCancelCapture={(e) => endPointer(e, true)}
        className="relative select-none overflow-hidden rounded-3xl border border-[var(--line)] bg-black/45"
        style={{
          touchAction: pencilOn || view.scale > 1 ? 'none' : 'pan-y',
          cursor: pencilOn ? 'crosshair' : view.scale > 1 ? (panning ? 'grabbing' : 'grab') : 'default',
        }}
      >
        <div
          ref={innerRef}
          className="relative mx-auto w-fit max-w-full"
          style={{
            transform: `translate(${view.tx}px, ${view.ty}px) scale(${view.scale})`,
            transformOrigin: '0 0',
            willChange: 'transform',
          }}
        >
          <img
            src={image}
            alt={alt}
            draggable={false}
            onLoad={() => applyView(viewRef.current)}
            className="block max-h-[34rem] w-auto max-w-full select-none object-contain"
          />
          <DrawingCanvas
            strokes={strokes}
            active={pencilOn}
            tool={tool}
            color={color}
            width={width}
            scale={view.scale}
            cancelSignal={cancelSignal}
            onCommit={onCommit}
          />
        </div>
        <span className="pointer-events-none absolute left-4 top-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-black/55 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[var(--ice)] backdrop-blur">
          <MapIcon size={13} /> {label}
        </span>
        {pencilOn ? (
          <span className="pointer-events-none absolute right-4 top-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-black/55 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[var(--ice)] backdrop-blur">
            <Pencil size={13} /> Rajzolás bekapcsolva
          </span>
        ) : null}
        <div
          data-zoom-controls="true"
          className="absolute bottom-3 right-3 flex items-center gap-0.5 rounded-full border border-[var(--line-strong)] bg-black/60 p-1 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur"
        >
          <button
            type="button"
            onClick={() => zoomStep(1 / 1.4)}
            disabled={view.scale <= BOARD_MIN_SCALE}
            aria-label="Kicsinyítés"
            title="Kicsinyítés"
            className={zoomBtnCls}
          >
            <ZoomOut size={18} />
          </button>
          <span
            aria-live="polite"
            className="min-w-12 text-center text-sm font-black tabular-nums text-white"
          >
            {Math.round(view.scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => zoomStep(1.4)}
            disabled={view.scale >= BOARD_MAX_SCALE}
            aria-label="Nagyítás"
            title="Nagyítás"
            className={zoomBtnCls}
          >
            <ZoomIn size={18} />
          </button>
          <button
            type="button"
            onClick={resetView}
            disabled={view.scale <= BOARD_MIN_SCALE}
            aria-label="Zoom visszaállítása, teljes nézet"
            title="Teljes nézet (100%)"
            className={zoomBtnCls}
          >
            <Maximize size={17} />
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-[var(--muted)]">
        Zoom: görgő, két ujj vagy a +/− gombok · Nagyítva ceruza nélkül húzással mozgathatod ·
        Dupla kattintás vagy dupla érintés: zoom be/ki
      </p>
    </div>
  );
}

/* ---------- app ---------- */
export default function App() {
  /* játékos profilok */
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [nameRecords, setNameRecords] = useState<Record<string, string>>({});
  const [openSlot, setOpenSlot] = useState<string | null>(null);
  const [draft, setDraft] = useState<Profile>(EMPTY_PROFILE);
  const [savingProfile, setSavingProfile] = useState(false);
  const [modalMsg, setModalMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [teamMsg, setTeamMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  /* pályarajz nagyban */
  const [selectedMap, setSelectedMap] = useState<MapName | null>(null);
  const [nukeLevel, setNukeLevel] = useState<'upper' | 'lower'>('upper');
  const [overheadOpen, setOverheadOpen] = useState(false);

  /* pályarajz ceruza: pályánként (Nuke-nál szintenként) külön rajz */
  const [drawings, setDrawings] = useState<Record<string, Stroke[]>>({});
  const [drawingRecords, setDrawingRecords] = useState<Record<string, string>>({});
  const [dirtyBoards, setDirtyBoards] = useState<Record<string, boolean>>({});
  const [pencilOn, setPencilOn] = useState(false);
  const [drawTool, setDrawTool] = useState<'pen' | 'eraser'>('pen');
  const [drawColor, setDrawColor] = useState<string>(DRAW_COLORS[0].value);
  const [drawWidth, setDrawWidth] = useState<number>(DRAW_WIDTHS[1].value);
  const [confirmClearDrawing, setConfirmClearDrawing] = useState(false);
  const [drawingBusy, setDrawingBusy] = useState(false);
  const [drawingMsg, setDrawingMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const drawingCreateAttemptRef = useRef<{ key: string; valueJson: string } | null>(null);

  /* taktika linkek */
  const [tactics, setTactics] = useState<TacticLink[]>([]);
  const [tacticsLoaded, setTacticsLoaded] = useState(false);
  const [tacticsLoadFailed, setTacticsLoadFailed] = useState(false);
  const [filter, setFilter] = useState<'Mind' | MapName>('Mirage');
  const [formName, setFormName] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formMap, setFormMap] = useState<MapName>('Mirage');
  const [formNote, setFormNote] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [openCover, setOpenCover] = useState<TacticLink | null>(null);
  const [tacticBusy, setTacticBusy] = useState(false);
  const [tacticMsg, setTacticMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const createAttemptRef = useRef<{ key: string; valueJson: string } | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  /* menetrend */
  const [events, setEvents] = useState<ScheduleEvent[]>([]);
  const [eventsLoaded, setEventsLoaded] = useState(false);
  const [calCursor, setCalCursor] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventDraft, setEventDraft] = useState({
    title: '', type: 'edzes' as EventType, date: todayKey(), start: '18:00', end: '', note: '',
  });
  const [eventBusy, setEventBusy] = useState(false);
  const [eventMsg, setEventMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [eventModalMsg, setEventModalMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmDeleteEventId, setConfirmDeleteEventId] = useState<string | null>(null);
  const [confirmDeleteInModal, setConfirmDeleteInModal] = useState(false);
  const eventCreateAttemptRef = useRef<{ key: string; valueJson: string } | null>(null);

  /* verseny oldalak */
  const [sites, setSites] = useState<CompetitionSite[]>([]);
  const [sitesLoaded, setSitesLoaded] = useState(false);
  const [featuredHidden, setFeaturedHidden] = useState(false);
  const [siteFormName, setSiteFormName] = useState('');
  const [siteFormUrl, setSiteFormUrl] = useState('');
  const [siteFormNote, setSiteFormNote] = useState('');
  const [editingSiteId, setEditingSiteId] = useState<string | null>(null);
  const [confirmDeleteSiteId, setConfirmDeleteSiteId] = useState<string | null>(null);
  const [siteBusy, setSiteBusy] = useState(false);
  const [siteMsg, setSiteMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const siteCreateAttemptRef = useRef<{ key: string; valueJson: string } | null>(null);
  const siteFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = (await api('records.list', { collection: 'team_members' })) as { records: Rec[] };
        if (cancelled) return;
        const loaded: Record<string, Profile> = {};
        const recs: Record<string, string> = {};
        for (const r of data.records) {
          const slot = String(r.value.slot ?? '');
          if (slot) {
            loaded[slot] = {
              name: String(r.value.name ?? ''),
              favMap: String(r.value.favMap ?? ''),
              favWeapon: String(r.value.favWeapon ?? ''),
              favPistol: String(r.value.favPistol ?? ''),
              premier: String(r.value.premier ?? ''),
              faceit: String(r.value.faceit ?? ''),
              bio: String(r.value.bio ?? ''),
            };
            recs[slot] = r.id;
          }
        }
        setProfiles(loaded);
        setNameRecords(recs);
      } catch {
        if (!cancelled) setTeamMsg({ kind: 'err', text: 'A mentett játékos adatok most nem tölthetők be.' });
      }
    })();
    (async () => {
      try {
        const data = (await api('records.list', { collection: 'tactic_links' })) as { records: Rec[] };
        if (cancelled) return;
        const list: TacticLink[] = [];
        for (const r of data.records) {
          const name = String(r.value.name ?? '');
          const url = normalizeUrl(String(r.value.url ?? ''));
          if (!name || !url) continue;
          const m = String(r.value.map ?? 'Egyéb');
          list.push({
            recordId: r.id,
            name,
            url,
            map: (MAPS as readonly string[]).includes(m) ? (m as MapName) : 'Egyéb',
            note: String(r.value.note ?? ''),
            createdAt: String(r.created_at ?? ''),
            cover: aExecuteCover({ name, url }),
          });
        }
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        setTactics(list);
      } catch {
        if (!cancelled) {
          setTacticsLoadFailed(true);
          setTacticMsg({ kind: 'err', text: 'A mentett taktikák most nem tölthetők be.' });
        }
      } finally {
        if (!cancelled) setTacticsLoaded(true);
      }
    })();
    (async () => {
      try {
        const data = (await api('records.list', { collection: 'schedule_events' })) as { records: Rec[] };
        if (cancelled) return;
        const list: ScheduleEvent[] = [];
        for (const r of data.records) {
          const title = String(r.value.title ?? '');
          const date = String(r.value.date ?? '');
          if (!title || !parseDateKey(date)) continue;
          const t = String(r.value.type ?? 'egyeb');
          list.push({
            recordId: r.id,
            title,
            type: ALL_EVENT_TYPES.some((x) => x.id === t) ? (t as EventType) : 'egyeb',
            date,
            start: String(r.value.start ?? ''),
            end: String(r.value.end ?? ''),
            note: String(r.value.note ?? ''),
            createdAt: String(r.created_at ?? ''),
          });
        }
        setEvents(sortEvents(list));
      } catch {
        if (!cancelled) setEventMsg({ kind: 'err', text: 'A mentett események most nem tölthetők be.' });
      } finally {
        if (!cancelled) setEventsLoaded(true);
      }
    })();
    (async () => {
      try {
        const data = (await api('records.list', { collection: 'competition_sites' })) as { records: Rec[] };
        if (cancelled) return;
        const list: CompetitionSite[] = [];
        for (const r of data.records) {
          if (r.value.hiddenFeatured === true) {
            setFeaturedHidden(true);
            continue;
          }
          const name = String(r.value.name ?? '');
          const url = normalizeUrl(String(r.value.url ?? ''));
          if (!name || !url) continue;
          list.push({
            recordId: r.id,
            name,
            url,
            note: String(r.value.note ?? ''),
            createdAt: String(r.created_at ?? ''),
          });
        }
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        setSites(list);
      } catch {
        if (!cancelled) setSiteMsg({ kind: 'err', text: 'A mentett verseny oldalak most nem tölthetők be.' });
      } finally {
        if (!cancelled) setSitesLoaded(true);
      }
    })();
    (async () => {
      try {
        const data = (await api('records.list', { collection: 'map_drawings' })) as { records: Rec[] };
        if (cancelled) return;
        const loaded: Record<string, Stroke[]> = {};
        const recs: Record<string, string> = {};
        for (const r of data.records) {
          const board = String(r.value.board ?? '');
          if (!board) continue;
          const raw = Array.isArray(r.value.strokes) ? r.value.strokes : [];
          loaded[board] = raw
            .map((s) => strokeFromValue(s))
            .filter((s): s is Stroke => s !== null);
          recs[board] = r.id;
        }
        setDrawings(loaded);
        setDrawingRecords(recs);
      } catch {
        if (!cancelled) {
          setDrawingMsg({ kind: 'err', text: 'A mentett pályarajzok most nem tölthetők be.' });
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  /* --- játékos kártya megnyitása / mentése --- */
  useEffect(() => {
    if (!openSlot && !eventModalOpen && !openCover) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenSlot(null);
        setOpenCover(null);
        if (!eventBusy) setEventModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openSlot, eventModalOpen, eventBusy, openCover]);

  function openProfile(slot: string) {
    setDraft({ ...EMPTY_PROFILE, ...(profiles[slot] ?? {}) });
    setModalMsg(null);
    setOpenSlot(slot);
  }

  function closeProfile() {
    if (!savingProfile) setOpenSlot(null);
  }

  async function saveProfile() {
    if (!openSlot) return;
    const slot = openSlot;
    const role = ALL_ROLES.find((r) => r.id === slot)?.role ?? slot;
    const profile: Profile = {
      name: draft.name.trim(),
      favMap: draft.favMap.trim(),
      favWeapon: draft.favWeapon.trim(),
      favPistol: draft.favPistol.trim(),
      premier: draft.premier.trim(),
      faceit: draft.faceit.trim(),
      bio: draft.bio.trim(),
    };
    setSavingProfile(true);
    setModalMsg(null);
    try {
      const existing = nameRecords[slot];
      if (existing) {
        await api('records.replace', {
          collection: 'team_members', id: existing, value: { slot, role, ...profile },
        });
      } else {
        const created = (await api('records.create', {
          collection: 'team_members', value: { slot, role, ...profile },
          idempotency_key: `team-${slot}-${Date.now()}`,
        })) as Rec;
        setNameRecords((r) => ({ ...r, [slot]: created.id }));
      }
      setProfiles((p) => ({ ...p, [slot]: profile }));
      setOpenSlot(null);
      setTeamMsg({
        kind: 'ok',
        text: profile.name ? `${role}: ${profile.name} adatai elmentve.` : `${role} adatai elmentve.`,
      });
    } catch {
      setModalMsg({ kind: 'err', text: 'A mentés nem sikerült — próbáld újra.' });
    } finally {
      setSavingProfile(false);
    }
  }

  /* --- taktika űrlap --- */
  function resetForm() {
    setFormName('');
    setFormUrl('');
    setFormMap(selectedMap ?? 'Mirage');
    setFormNote('');
    setEditingId(null);
    createAttemptRef.current = null;
  }

  function startEdit(t: TacticLink) {
    setEditingId(t.recordId);
    setFormName(t.name);
    setFormUrl(t.url);
    setFormMap(t.map);
    setFormNote(t.note);
    setConfirmDeleteId(null);
    setTacticMsg(null);
    setFormOpen(true);
    window.setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  async function submitTactic() {
    const name = formName.trim();
    const url = normalizeUrl(formUrl);
    if (!name) {
      setTacticMsg({ kind: 'err', text: 'Adj nevet a taktikának.' });
      return;
    }
    if (!url) {
      setTacticMsg({ kind: 'err', text: 'Ez nem érvényes video link — illeszd be a teljes URL-t, pl. https://…' });
      return;
    }
    const value = { name, url, map: selectedMap ?? formMap, note: formNote.trim() };
    setTacticBusy(true);
    setTacticMsg(null);
    try {
      if (editingId) {
        await api('records.replace', { collection: 'tactic_links', id: editingId, value });
        setTactics((list) =>
          list.map((t) => (t.recordId === editingId ? { ...t, ...value, cover: aExecuteCover(value) } : t)),
        );
        setTacticMsg({ kind: 'ok', text: `„${name}” módosítva.` });
      } else {
        const valueJson = JSON.stringify(value);
        if (!createAttemptRef.current || createAttemptRef.current.valueJson !== valueJson) {
          createAttemptRef.current = {
            key: `tactic-link-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
            valueJson,
          };
        }
        const created = (await api('records.create', {
          collection: 'tactic_links', value,
          idempotency_key: createAttemptRef.current.key,
        })) as Rec;
        setTactics((list) => [
          {
            recordId: created.id, ...value,
            createdAt: String(created.created_at ?? ''), cover: aExecuteCover(value),
          },
          ...list.filter((t) => t.recordId !== created.id),
        ]);
        setTacticMsg({ kind: 'ok', text: `„${name}” hozzáadva.` });
      }
      resetForm();
      setFormOpen(false);
    } catch {
      setTacticMsg({ kind: 'err', text: 'A mentés nem sikerült — próbáld újra.' });
    } finally {
      setTacticBusy(false);
    }
  }

  async function deleteTactic(t: TacticLink) {
    setTacticBusy(true);
    setTacticMsg(null);
    try {
      await api('records.delete', { collection: 'tactic_links', id: t.recordId });
      setTactics((list) => list.filter((x) => x.recordId !== t.recordId));
      if (editingId === t.recordId) resetForm();
      setConfirmDeleteId(null);
      setTacticMsg({ kind: 'ok', text: `„${t.name}” törölve.` });
    } catch {
      setTacticMsg({ kind: 'err', text: 'A törlés nem sikerült — próbáld újra.' });
    } finally {
      setTacticBusy(false);
    }
  }

  /* --- menetrend --- */
  function shiftMonth(delta: number) {
    setCalCursor((c) => {
      const d = new Date(c.year, c.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  }

  function goToday() {
    const now = new Date();
    setCalCursor({ year: now.getFullYear(), month: now.getMonth() });
  }

  function openNewEvent(date: string) {
    setEditingEventId(null);
    setEventDraft({ title: '', type: 'edzes', date, start: '18:00', end: '', note: '' });
    setEventModalMsg(null);
    setConfirmDeleteInModal(false);
    eventCreateAttemptRef.current = null;
    setEventModalOpen(true);
  }

  function openEditEvent(ev: ScheduleEvent) {
    setEditingEventId(ev.recordId);
    setEventDraft({
      title: ev.title, type: ev.type, date: ev.date, start: ev.start, end: ev.end, note: ev.note,
    });
    setEventModalMsg(null);
    setConfirmDeleteInModal(false);
    setConfirmDeleteEventId(null);
    setEventModalOpen(true);
  }

  function closeEventModal() {
    if (!eventBusy) setEventModalOpen(false);
  }

  async function saveEvent() {
    const title = eventDraft.title.trim();
    if (!title) {
      setEventModalMsg({ kind: 'err', text: 'Adj címet az eseménynek.' });
      return;
    }
    if (!parseDateKey(eventDraft.date)) {
      setEventModalMsg({ kind: 'err', text: 'Válassz érvényes dátumot.' });
      return;
    }
    if (!eventDraft.start) {
      setEventModalMsg({ kind: 'err', text: 'Add meg a kezdés időpontját.' });
      return;
    }
    if (eventDraft.end && eventDraft.end <= eventDraft.start) {
      setEventModalMsg({ kind: 'err', text: 'A befejezésnek a kezdés után kell lennie.' });
      return;
    }
    const value = {
      title,
      type: eventDraft.type,
      date: eventDraft.date,
      start: eventDraft.start,
      end: eventDraft.end,
      note: eventDraft.note.trim(),
    };
    setEventBusy(true);
    setEventModalMsg(null);
    try {
      if (editingEventId) {
        await api('records.replace', { collection: 'schedule_events', id: editingEventId, value });
        setEvents((list) =>
          sortEvents(list.map((e) => (e.recordId === editingEventId ? { ...e, ...value } : e))),
        );
        setEventMsg({ kind: 'ok', text: `„${title}” módosítva.` });
      } else {
        const valueJson = JSON.stringify(value);
        if (!eventCreateAttemptRef.current || eventCreateAttemptRef.current.valueJson !== valueJson) {
          eventCreateAttemptRef.current = {
            key: `schedule-event-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
            valueJson,
          };
        }
        const created = (await api('records.create', {
          collection: 'schedule_events', value,
          idempotency_key: eventCreateAttemptRef.current.key,
        })) as Rec;
        setEvents((list) =>
          sortEvents([
            ...list.filter((e) => e.recordId !== created.id),
            { recordId: created.id, ...value, createdAt: String(created.created_at ?? '') },
          ]),
        );
        setEventMsg({ kind: 'ok', text: `„${title}” hozzáadva a menetrendhez.` });
      }
      const d = parseDateKey(value.date);
      if (d) setCalCursor({ year: d.getFullYear(), month: d.getMonth() });
      setEventModalOpen(false);
    } catch {
      setEventModalMsg({ kind: 'err', text: 'A mentés nem sikerült — próbáld újra.' });
    } finally {
      setEventBusy(false);
    }
  }

  async function deleteEvent(recordId: string, title: string) {
    setEventBusy(true);
    setEventModalMsg(null);
    try {
      await api('records.delete', { collection: 'schedule_events', id: recordId });
      setEvents((list) => list.filter((e) => e.recordId !== recordId));
      setConfirmDeleteEventId(null);
      setConfirmDeleteInModal(false);
      setEventModalOpen(false);
      setEventMsg({ kind: 'ok', text: `„${title}” törölve.` });
    } catch {
      if (eventModalOpen) {
        setEventModalMsg({ kind: 'err', text: 'A törlés nem sikerült — próbáld újra.' });
      } else {
        setEventMsg({ kind: 'err', text: 'A törlés nem sikerült — próbáld újra.' });
      }
    } finally {
      setEventBusy(false);
    }
  }

  /* --- verseny oldalak űrlap --- */
  function resetSiteForm() {
    setSiteFormName('');
    setSiteFormUrl('');
    setSiteFormNote('');
    setEditingSiteId(null);
    siteCreateAttemptRef.current = null;
  }

  function startEditSite(s: CompetitionSite) {
    setEditingSiteId(s.recordId);
    setSiteFormName(s.name);
    setSiteFormUrl(s.url);
    setSiteFormNote(s.note);
    setConfirmDeleteSiteId(null);
    setSiteMsg(null);
    siteFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function hideFeaturedSite() {
    await api('records.create', {
      collection: 'competition_sites',
      value: { name: '', url: '', note: '', hiddenFeatured: true },
      idempotency_key: 'competition-site-vieforit-hidden',
    });
    setFeaturedHidden(true);
  }

  async function submitSite() {
    const name = siteFormName.trim();
    const url = normalizeUrl(siteFormUrl);
    if (!name) {
      setSiteMsg({ kind: 'err', text: 'Add meg az oldal nevét.' });
      return;
    }
    if (!url) {
      setSiteMsg({ kind: 'err', text: 'Ez nem érvényes link — illeszd be a teljes URL-t, pl. https://…' });
      return;
    }
    const value = { name, url, note: siteFormNote.trim() };
    const editingFeatured = editingSiteId === FEATURED_SITE.recordId;
    setSiteBusy(true);
    setSiteMsg(null);
    try {
      if (editingSiteId && !editingFeatured) {
        await api('records.replace', { collection: 'competition_sites', id: editingSiteId, value });
        setSites((list) => list.map((s) => (s.recordId === editingSiteId ? { ...s, ...value } : s)));
        setSiteMsg({ kind: 'ok', text: `„${name}” módosítva.` });
      } else {
        const valueJson = JSON.stringify(value);
        if (!siteCreateAttemptRef.current || siteCreateAttemptRef.current.valueJson !== valueJson) {
          siteCreateAttemptRef.current = {
            key: `competition-site-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
            valueJson,
          };
        }
        const created = (await api('records.create', {
          collection: 'competition_sites', value,
          idempotency_key: siteCreateAttemptRef.current.key,
        })) as Rec;
        setSites((list) => [
          { recordId: created.id, ...value, createdAt: String(created.created_at ?? '') },
          ...list.filter((s) => s.recordId !== created.id),
        ]);
        if (editingFeatured) await hideFeaturedSite();
        setSiteMsg({ kind: 'ok', text: editingFeatured ? `„${name}” módosítva.` : `„${name}” hozzáadva.` });
      }
      resetSiteForm();
    } catch {
      setSiteMsg({ kind: 'err', text: 'A mentés nem sikerült — próbáld újra.' });
    } finally {
      setSiteBusy(false);
    }
  }

  async function deleteSite(s: CompetitionSite) {
    setSiteBusy(true);
    setSiteMsg(null);
    try {
      if (s.pinned) {
        await hideFeaturedSite();
      } else {
        await api('records.delete', { collection: 'competition_sites', id: s.recordId });
        setSites((list) => list.filter((x) => x.recordId !== s.recordId));
      }
      if (editingSiteId === s.recordId) resetSiteForm();
      setConfirmDeleteSiteId(null);
      setSiteMsg({ kind: 'ok', text: `„${s.name}” törölve.` });
    } catch {
      setSiteMsg({ kind: 'err', text: 'A törlés nem sikerült — próbáld újra.' });
    } finally {
      setSiteBusy(false);
    }
  }

  const displaySites =
    featuredHidden || sites.some((s) => s.url === FEATURED_SITE.url)
      ? sites
      : [FEATURED_SITE, ...sites];
  const displayTactics =
    tacticsLoadFailed && !tactics.some((t) => t.url === FEATURED_TACTIC.url)
      ? [FEATURED_TACTIC, ...tactics]
      : tactics;
  const visibleTactics = selectedMap ? displayTactics.filter((t) => t.map === selectedMap) : [];
  const calendarCells = buildCalendarCells(calCursor.year, calCursor.month);
  const eventsByDate = new Map<string, ScheduleEvent[]>();
  for (const ev of events) {
    const arr = eventsByDate.get(ev.date);
    if (arr) arr.push(ev);
    else eventsByDate.set(ev.date, [ev]);
  }
  const upcomingEvents = events.filter((e) => e.date >= todayKey());
  const openRole = openSlot ? ALL_ROLES.find((r) => r.id === openSlot) ?? null : null;
  const isStaff = openSlot ? STAFF.some((s) => s.id === openSlot) : false;
  const selectedMapData = selectedMap ? MAP_CARDS.find((c) => c.map === selectedMap) ?? null : null;
  const selectedOverhead = selectedMapData
    ? selectedMapData.overhead[nukeLevel === 'lower' && selectedMapData.overhead.length > 1 ? 1 : 0]
    : null;
  /* a kinyitott rész közvetlenül a saját pályakártyája alá kerül */
  const selectedIndex = selectedMap ? MAP_CARDS.findIndex((c) => c.map === selectedMap) : -1;
  const panelOrder = selectedMap === 'Egyéb' ? MAP_CARDS.length * 2 + 1 : selectedIndex * 2 + 1;
  const egyebCount = displayTactics.filter((t) => t.map === 'Egyéb').length;

  /* --- pályarajz ceruza műveletek --- */
  const boardKey =
    selectedMapData && selectedOverhead ? `${selectedMapData.map}|${selectedOverhead.label}` : '';
  const boardStrokes = boardKey ? drawings[boardKey] ?? [] : [];
  const boardDirty = boardKey ? !!dirtyBoards[boardKey] : false;

  function commitStroke(s: Stroke) {
    if (!boardKey) return;
    setDrawings((d) => ({ ...d, [boardKey]: [...(d[boardKey] ?? []), s] }));
    setDirtyBoards((d) => ({ ...d, [boardKey]: true }));
    setDrawingMsg(null);
  }

  function undoStroke() {
    if (!boardKey || boardStrokes.length === 0) return;
    setDrawings((d) => ({ ...d, [boardKey]: (d[boardKey] ?? []).slice(0, -1) }));
    setDirtyBoards((d) => ({ ...d, [boardKey]: true }));
    setConfirmClearDrawing(false);
    setDrawingMsg(null);
  }

  function clearDrawing() {
    if (!boardKey) return;
    setDrawings((d) => ({ ...d, [boardKey]: [] }));
    setDirtyBoards((d) => ({ ...d, [boardKey]: true }));
    setConfirmClearDrawing(false);
    setDrawingMsg(null);
  }

  async function saveDrawing() {
    if (!boardKey || !selectedMapData || !selectedOverhead) return;
    const value = {
      board: boardKey,
      map: selectedMapData.map,
      level: selectedOverhead.label,
      strokes: boardStrokes.map(strokeToValue),
    };
    if (JSON.stringify(value).length > 15000) {
      setDrawingMsg({
        kind: 'err',
        text: 'Túl sok vonal van a rajzon a mentéshez — vonj vissza vagy törölj néhányat.',
      });
      return;
    }
    setDrawingBusy(true);
    setDrawingMsg(null);
    try {
      const existing = drawingRecords[boardKey];
      if (existing) {
        await api('records.replace', { collection: 'map_drawings', id: existing, value });
      } else {
        const valueJson = JSON.stringify(value);
        if (!drawingCreateAttemptRef.current || drawingCreateAttemptRef.current.valueJson !== valueJson) {
          drawingCreateAttemptRef.current = {
            key: `map-drawing-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
            valueJson,
          };
        }
        const created = (await api('records.create', {
          collection: 'map_drawings', value,
          idempotency_key: drawingCreateAttemptRef.current.key,
        })) as Rec;
        setDrawingRecords((r) => ({ ...r, [boardKey]: created.id }));
      }
      setDirtyBoards((d) => ({ ...d, [boardKey]: false }));
      setDrawingMsg({ kind: 'ok', text: 'Rajz elmentve — a csapat is látja.' });
    } catch {
      setDrawingMsg({ kind: 'err', text: 'A rajz mentése nem sikerült — próbáld újra.' });
    } finally {
      setDrawingBusy(false);
    }
  }
  const nav = [['A Csapat', '#csapat'], ['Menetrend', '#menetrend'], ['Pályák és Taktikák', '#palyak-taktikak'], ['Verseny oldalak', '#verseny-oldalak']] as const;

  /* Pályakártyára kattintva a kártya helyben nyílik ki (accordion):
     egyszerre egy pálya nyitva, újra kattintva összecsukódik. */
  function resetTacticForm(map: MapName) {
    setFormName('');
    setFormUrl('');
    setFormMap(map);
    setFormNote('');
    setEditingId(null);
    setConfirmDeleteId(null);
    setTacticMsg(null);
    setFormOpen(false);
    createAttemptRef.current = null;
  }

  function toggleMap(map: MapName) {
    if (selectedMap === map) {
      closeDetail();
      return;
    }
    setNukeLevel('upper');
    setOverheadOpen(false);
    setPencilOn(false);
    setConfirmClearDrawing(false);
    setDrawingMsg(null);
    setSelectedMap(map);
    setFilter(map);
    resetTacticForm(map);
  }

  function closeDetail() {
    setSelectedMap(null);
    setFilter('Mind');
    setOverheadOpen(false);
    setPencilOn(false);
    setConfirmClearDrawing(false);
    resetTacticForm('Mirage');
  }

  return (
    <div
      data-safe-area-inset-root="true"
      className="font-body min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--silver)]"
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}
    >
      {/* fix prémium háttér az egész oldal mögött */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg)]">
        <img
          src={bgUrl}
          alt=""
          className="bg-drift h-full w-full object-cover object-[68%_center] sm:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(2,5,9,0.34)] via-[rgba(2,5,9,0.5)] to-[rgba(2,5,9,0.78)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,5,9,0.26)_68%,rgba(1,3,6,0.7)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(2,5,9,0.5)] via-transparent to-[rgba(30,155,224,0.08)]" />
      </div>
      <div className="relative z-10">
      <header
        data-safe-area-sticky-top="true"
        className="sticky z-40 border-b border-[var(--line)] bg-[rgba(4,7,12,0.52)] shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
        style={{ top: 'var(--safe-area-inset-top)' }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <img src={logoUrl} alt="Wild Wolfs farkas embléma" className="h-10 w-10 rounded-full object-cover ring-1 ring-[var(--line-strong)]" />
            <span className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-white sm:text-base">
              Wild <span className="text-[var(--ice)]">Wolfs</span>
            </span>
          </a>
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] font-semibold uppercase tracking-wide">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="py-1 text-[var(--muted)] transition hover:text-[var(--ice)]">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* fejléc */}
      <section id="top" className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0 opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(30,155,224,0.1)] via-transparent to-[rgba(2,5,9,0.32)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16">
          <img
            src={logoUrl}
            alt="Wild Wolfs farkas embléma"
            className="floaty rise h-28 w-28 rounded-full object-cover ring-2 ring-[var(--line-strong)] sm:h-36 sm:w-36"
          />
          <p className="holo-text rise rise-1 font-display mt-7 text-[clamp(2.4rem,9vw,5.2rem)] font-black uppercase leading-none tracking-wide">
            Wild Wolfs
          </p>
          <p className="rise rise-2 text-glow mt-4 text-xl font-semibold text-white sm:text-2xl">
            Vadak vagyunk. Csapatként vadászunk.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 1. A Csapat */}
        <section id="csapat" className="py-12 sm:py-16">
          <SectionHead
            asH1
            icon={<Users size={22} className="text-[var(--ice)]" />}
            title="A Csapat"
            sub="Hat szerepkör, hat játékos, alattuk pedig a vezetőség. Kattints egy kártyára, és írd be a nevet, a kedvenc pályát, fegyvert és a szinteket."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ROLES.map((r, i) => (
              <article
                key={r.id}
                role="button"
                tabIndex={0}
                aria-label={`${r.role} kártya megnyitása`}
                onClick={() => openProfile(r.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProfile(r.id);
                  }
                }}
                className="glass glass-hover shine group cursor-pointer overflow-hidden rounded-3xl ring-1 ring-[var(--line-strong)] shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_36px_rgba(56,170,255,0.16)] transition duration-300 hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[var(--ice)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={r.image}
                    alt={`${r.role} szerepkör illusztrációja`}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-72 lg:h-80"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[rgba(4,6,10,0.94)] via-[rgba(4,6,10,0.18)] to-[rgba(4,6,10,0.25)]" />
                  <span className="font-display absolute right-4 top-3 rounded-full border border-[var(--line-strong)] bg-black/45 px-2.5 py-1 text-sm font-extrabold text-[var(--ice)] backdrop-blur">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
                    <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
                      <RoleIcon kind={r.icon} />
                    </span>
                    <h2 className="font-display min-w-0 text-3xl font-extrabold uppercase tracking-wide text-white [overflow-wrap:anywhere]">
                      {r.role}
                    </h2>
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <p className={`font-display text-2xl font-extrabold leading-snug [overflow-wrap:anywhere] ${
                    profiles[r.id]?.name ? 'text-white' : 'text-[var(--muted)]'
                  }`}>
                    {profiles[r.id]?.name || 'Nincs még név'}
                  </p>
                  {(profiles[r.id]?.favMap || profiles[r.id]?.favWeapon || profiles[r.id]?.premier || profiles[r.id]?.faceit) ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {profiles[r.id]?.favMap ? (
                        <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-[var(--line-strong)] bg-[rgba(125,215,255,0.1)] px-2.5 py-1 text-xs font-black uppercase tracking-wide text-[var(--ice)] [overflow-wrap:anywhere]">
                          <MapIcon size={12} className="shrink-0" /> {profiles[r.id]?.favMap}
                        </span>
                      ) : null}
                      {profiles[r.id]?.favWeapon ? (
                        <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-[var(--line)] bg-black/30 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-[var(--silver)] [overflow-wrap:anywhere]">
                          <Crosshair size={12} className="shrink-0 text-[var(--ice)]" /> {profiles[r.id]?.favWeapon}
                        </span>
                      ) : null}
                      {profiles[r.id]?.premier ? (
                        <span className="rounded-full border border-[var(--line)] bg-black/30 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-[var(--silver)] [overflow-wrap:anywhere]">
                          Premier {profiles[r.id]?.premier}
                        </span>
                      ) : null}
                      {profiles[r.id]?.faceit ? (
                        <span className="rounded-full border border-[var(--line)] bg-black/30 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-[var(--silver)] [overflow-wrap:anywhere]">
                          FACEIT {profiles[r.id]?.faceit}. szint
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-black uppercase tracking-wide text-[var(--ice)] transition group-hover:text-white">
                    <Maximize2 size={14} /> Megnyitás
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Vezetőség */}
          <div className="mt-10 flex items-center gap-3 opacity-80">
            <span className="glass flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
              <Briefcase size={18} className="text-[var(--muted)]" />
            </span>
            <h2 className="font-display text-[clamp(1.05rem,3vw,1.35rem)] font-extrabold uppercase tracking-wide text-[var(--muted)]">
              Vezetőség
            </h2>
            <span className="h-px min-w-6 flex-1 bg-gradient-to-r from-[var(--line)] to-transparent" />
          </div>
          <div className="mt-4 grid gap-3 opacity-90 sm:grid-cols-2">
            {STAFF.map((r) => (
              <article
                key={r.id}
                role="button"
                tabIndex={0}
                aria-label={`${r.role} kártya megnyitása`}
                onClick={() => openProfile(r.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProfile(r.id);
                  }
                }}
                className="glass group flex cursor-pointer items-center gap-4 rounded-2xl p-3 transition duration-300 hover:border-[var(--line-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--ice)]"
              >
                <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={r.image}
                    alt={`${r.role} illusztrációja`}
                    className="h-full w-full object-cover saturate-50 transition duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="shrink-0 text-[var(--muted)] [&_svg]:h-5 [&_svg]:w-5">
                      <RoleIcon kind={r.icon} />
                    </span>
                    <h3 className="font-display min-w-0 text-lg font-extrabold uppercase tracking-wide text-[var(--silver)] [overflow-wrap:anywhere]">
                      {r.role}
                    </h3>
                  </span>
                  <span className={`mt-0.5 block font-display text-base font-bold leading-snug [overflow-wrap:anywhere] ${
                    profiles[r.id]?.name ? 'text-white' : 'text-[var(--muted)]'
                  }`}>
                    {profiles[r.id]?.name || 'Nincs még név'}
                  </span>
                  {profiles[r.id]?.bio ? (
                    <span className="mt-0.5 block text-sm font-medium leading-snug text-[var(--muted)] [overflow-wrap:anywhere]">
                      {profiles[r.id]?.bio}
                    </span>
                  ) : null}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-black uppercase tracking-wide text-[var(--muted)] transition group-hover:text-[var(--ice)]">
                  <Maximize2 size={13} /> Megnyitás
                </span>
              </article>
            ))}
          </div>
          {teamMsg ? <div className="mt-5"><Msg msg={teamMsg} /></div> : null}
        </section>

        {/* 2. Menetrend */}
        <section id="menetrend" className="py-12 sm:py-16">
          <SectionHead
            icon={<CalendarDays size={22} className="text-[var(--ice)]" />}
            title="Menetrend"
            sub="Edzés, meccs, verseny vagy megbeszélés — kattints egy napra a naptárban, és add hozzá az eseményt."
          />

          <div className="glass rounded-3xl p-4 sm:p-6">
            {/* hónap léptetés */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => shiftMonth(-1)}
                  aria-label="Előző hónap"
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:text-[var(--ice)]"
                >
                  <ChevronLeft size={20} />
                </button>
                <h3 className="font-display min-w-0 px-1 text-center text-lg font-extrabold uppercase tracking-wide text-white sm:text-2xl">
                  {calCursor.year}. {MONTHS_HU[calCursor.month]}
                </h3>
                <button
                  type="button"
                  onClick={() => shiftMonth(1)}
                  aria-label="Következő hónap"
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:text-[var(--ice)]"
                >
                  <ChevronRight size={20} />
                </button>
                <button
                  type="button"
                  onClick={goToday}
                  className="ml-1 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm font-black uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white"
                >
                  Ma
                </button>
              </div>
              <button
                type="button"
                onClick={() => openNewEvent(todayKey())}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ice)] px-5 py-3 text-sm font-black uppercase tracking-wide text-[#04121f] transition hover:bg-white sm:text-base"
              >
                <Plus size={17} strokeWidth={3} /> Új esemény
              </button>
            </div>

            {/* típus jelmagyarázat */}
            <div className="mt-5 flex flex-wrap gap-2">
              {EVENT_TYPES.map((t) => (
                <span
                  key={t.id}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-black uppercase tracking-wider"
                  style={{ color: t.color, backgroundColor: t.bg, borderColor: t.border }}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.color }} />
                  {t.label}
                </span>
              ))}
            </div>

            {/* naptár rács */}
            <div className="mt-5 grid grid-cols-7 gap-1 sm:gap-1.5">
              {WEEKDAYS_HU.map((d) => (
                <div
                  key={d}
                  className="pb-1 text-center text-xs font-black uppercase tracking-wider text-[var(--muted)] sm:text-sm"
                >
                  {d}
                </div>
              ))}
              {calendarCells.map((cell) => {
                const dayEvents = eventsByDate.get(cell.key) ?? [];
                const isToday = cell.key === todayKey();
                return (
                  <div
                    key={cell.key}
                    role="button"
                    tabIndex={0}
                    aria-label={`${formatDateHu(cell.key)} — esemény hozzáadása`}
                    onClick={() => openNewEvent(cell.key)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openNewEvent(cell.key);
                      }
                    }}
                    className={`min-h-[4.6rem] min-w-0 cursor-pointer rounded-xl border p-1 transition hover:border-[var(--line-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--ice)] sm:min-h-28 sm:rounded-2xl sm:p-2 ${
                      isToday
                        ? 'border-[var(--line-strong)] bg-[rgba(125,215,255,0.12)]'
                        : 'border-[var(--line)] bg-black/25'
                    } ${cell.inMonth ? '' : 'opacity-40'}`}
                  >
                    <span
                      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-sm font-black sm:h-7 sm:min-w-7 sm:text-base ${
                        isToday ? 'bg-[var(--ice)] text-[#04121f]' : 'text-[var(--silver)]'
                      }`}
                    >
                      {cell.day}
                    </span>
                    <span className="mt-1 block space-y-1">
                      {dayEvents.slice(0, 3).map((ev) => {
                        const meta = typeMeta(ev.type);
                        return (
                          <button
                            key={ev.recordId}
                            type="button"
                            title={`${ev.start} ${ev.title}`}
                            aria-label={`${ev.title} megnyitása`}
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditEvent(ev);
                            }}
                            className="block w-full truncate rounded-md border px-1 py-0.5 text-left text-[10px] font-bold leading-tight sm:px-1.5 sm:text-xs"
                            style={{ color: meta.color, backgroundColor: meta.bg, borderColor: meta.border }}
                          >
                            {ev.start} {ev.title}
                          </button>
                        );
                      })}
                      {dayEvents.length > 3 ? (
                        <span className="block px-1 text-[10px] font-bold text-[var(--muted)] sm:text-xs">
                          +{dayEvents.length - 3} további
                        </span>
                      ) : null}
                    </span>
                  </div>
                );
              })}
            </div>
            {eventMsg ? <div className="mt-5"><Msg msg={eventMsg} /></div> : null}
          </div>

          {/* közelgő események */}
          <div className="mt-12 flex items-center gap-3 sm:mt-14">
            <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
              <Clock size={22} className="text-[var(--ice)]" />
            </span>
            <h3 className="font-display text-glow text-[clamp(1.25rem,4vw,1.8rem)] font-extrabold uppercase tracking-wide text-white">
              Közelgő események
            </h3>
            <span className="h-px min-w-6 flex-1 bg-gradient-to-r from-[var(--line-strong)] to-transparent" />
          </div>

          {!eventsLoaded ? (
            <p className="mt-6 text-base font-semibold text-[var(--muted)]">Események betöltése…</p>
          ) : upcomingEvents.length === 0 ? (
            <div className="glass mt-6 rounded-3xl p-8 text-center sm:p-10">
              <span className="glass mx-auto flex h-14 w-14 items-center justify-center rounded-2xl">
                <CalendarDays size={26} className="text-[var(--ice)]" />
              </span>
              <p className="mt-4 text-lg font-semibold text-white">
                Még nincs közelgő esemény — kattints egy napra a naptárban, és add hozzá az elsőt.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((ev) => {
                const meta = typeMeta(ev.type);
                const d = parseDateKey(ev.date);
                return (
                  <article key={ev.recordId} className="glass glass-hover shine flex flex-col rounded-3xl p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <span
                        className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border"
                        style={{ backgroundColor: meta.bg, borderColor: meta.border }}
                      >
                        <span className="font-display text-2xl font-extrabold leading-none" style={{ color: meta.color }}>
                          {d ? d.getDate() : ''}
                        </span>
                        <span className="mt-1 text-xs font-black uppercase tracking-wider" style={{ color: meta.color }}>
                          {d ? `${MONTHS_HU[d.getMonth()].slice(0, 3)}.` : ''}
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-black uppercase tracking-wider"
                          style={{ color: meta.color, backgroundColor: meta.bg, borderColor: meta.border }}
                        >
                          {meta.label}
                        </span>
                        <span className="font-display mt-2 block text-xl font-extrabold leading-snug text-white [overflow-wrap:anywhere]">
                          {ev.title}
                        </span>
                      </span>
                    </div>
                    <p className="mt-4 flex items-center gap-2 text-base font-semibold text-[var(--silver)]">
                      <CalendarDays size={16} className="shrink-0 text-[var(--ice)]" />
                      <span className="[overflow-wrap:anywhere]">{formatDateHu(ev.date)}</span>
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-base font-semibold text-[var(--silver)]">
                      <Clock size={16} className="shrink-0 text-[var(--ice)]" />
                      {ev.start}{ev.end ? ` – ${ev.end}` : ''}
                    </p>
                    {ev.note ? (
                      <p className="mt-2 text-base font-medium text-[var(--muted)] [overflow-wrap:anywhere]">{ev.note}</p>
                    ) : null}
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
                      {confirmDeleteEventId === ev.recordId ? (
                        <>
                          <span className="w-full text-sm font-bold text-[var(--danger)]">
                            Biztosan törlöd ezt az eseményt?
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteEvent(ev.recordId, ev.title)}
                            disabled={eventBusy}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,138,138,0.15)] px-4 py-2 text-sm font-black uppercase tracking-wide text-[var(--danger)] ring-1 ring-[rgba(255,138,138,0.45)] transition hover:bg-[rgba(255,138,138,0.25)] disabled:opacity-50"
                          >
                            <Trash2 size={14} /> Igen, törlés
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteEventId(null)}
                            disabled={eventBusy}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white disabled:opacity-50"
                          >
                            <X size={14} /> Mégse
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditEvent(ev)}
                            disabled={eventBusy}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[var(--line-strong)] enabled:hover:text-white disabled:opacity-50"
                          >
                            <Pencil size={14} /> Szerkesztés
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteEventId(ev.recordId)}
                            disabled={eventBusy}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[rgba(255,138,138,0.5)] enabled:hover:text-[var(--danger)] disabled:opacity-50"
                          >
                            <Trash2 size={14} /> Törlés
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. Pályák és Taktikák */}
        <section id="palyak-taktikak" className="py-12 sm:py-16">
          <SectionHead
            icon={<MapIcon size={22} className="text-[var(--ice)]" />}
            title="Pályák és Taktikák"
            sub="Kattints egy pályakártyára: helyben kinyílnak a pálya taktikái, alattuk a taktika hozzáadása, legvégül pedig a 2D pályarajz — zoomolhatsz rá, és ceruzával vonalakat is rajzolhatsz rá a csapatnak."
          />
          <div className="flex flex-col gap-4">
            {MAP_CARDS.map((card, i) => {
              const count = displayTactics.filter((t) => t.map === card.map).length;
              const selected = selectedMap === card.map;
              return (
                <article
                  key={card.map}
                  style={{ order: i * 2 }}
                  className={`glass glass-hover shine group flex flex-col overflow-hidden text-left sm:flex-row ${
                    selected ? 'rounded-t-3xl ring-2 ring-[var(--ice)]' : 'rounded-3xl'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleMap(card.map)}
                    aria-expanded={selected}
                    aria-label={`${card.map} ${selected ? 'összecsukása' : 'kinyitása'}: pályarajz és taktikák`}
                    className="relative block w-full shrink-0 overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--ice)] sm:w-80 lg:w-96"
                  >
                    {card.image ? (
                      <img
                        src={card.image}
                        alt={`${card.map} pálya illusztrációja`}
                        className="h-40 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-full sm:min-h-44"
                      />
                    ) : (
                      <span className="grid-bg relative block h-40 w-full bg-gradient-to-br from-[rgba(30,155,224,0.28)] via-[rgba(10,16,24,0.9)] to-[rgba(125,215,255,0.12)] transition duration-500 group-hover:scale-105 sm:h-full sm:min-h-44">
                        <span className="font-display absolute right-4 top-3 block text-6xl font-black uppercase leading-none text-[rgba(125,215,255,0.22)]">
                          {card.map.charAt(0)}
                        </span>
                        <MapIcon size={34} className="absolute left-4 top-4 text-[var(--ice)]" />
                      </span>
                    )}
                    <span className="absolute inset-0 bg-gradient-to-t from-[rgba(4,6,10,0.92)] via-[rgba(4,6,10,0.15)] to-transparent" />
                    <span className="font-display absolute bottom-3 left-4 right-4 block text-2xl font-extrabold uppercase tracking-wide text-white [overflow-wrap:anywhere]">
                      {card.map}
                    </span>
                  </button>
                  <span className="block min-w-0 flex-1 self-center p-5 sm:p-6">
                    <span className="block text-base font-medium leading-snug text-[var(--muted)]">
                      {card.desc}
                    </span>
                    <span className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--line-strong)] bg-[rgba(125,215,255,0.1)] px-3 py-1 text-xs font-black uppercase tracking-wider text-[var(--ice)]">
                        {count > 0 ? `${count} taktika` : 'Még nincs taktika'}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleMap(card.map)}
                        aria-expanded={selected}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-black uppercase tracking-wider transition ${
                          selected
                            ? 'bg-[var(--ice)] text-[#04121f]'
                            : 'border border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-white'
                        }`}
                      >
                        <Target size={13} /> {selected ? 'Bezárás' : 'Pályarajz és taktikák'}
                        <ChevronDown
                          size={15}
                          className={`transition duration-300 ${selected ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </span>
                  </span>
                </article>
              );
            })}
          {egyebCount > 0 || selectedMap === 'Egyéb' ? (
            <article
              style={{ order: MAP_CARDS.length * 2 }}
              className={`glass glass-hover shine overflow-hidden ${
                selectedMap === 'Egyéb' ? 'rounded-t-3xl ring-2 ring-[var(--ice)]' : 'rounded-3xl'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleMap('Egyéb')}
                aria-expanded={selectedMap === 'Egyéb'}
                className="flex w-full flex-wrap items-center justify-between gap-3 p-5 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--ice)] sm:p-6"
              >
                <span className="font-display inline-flex min-w-0 items-center gap-2.5 text-lg font-extrabold uppercase tracking-wide text-white [overflow-wrap:anywhere]">
                  <Target size={20} className="shrink-0 text-[var(--ice)]" /> Egyéb pályára mentett taktikák
                </span>
                <span className="inline-flex shrink-0 items-center gap-2">
                  <span className="rounded-full border border-[var(--line-strong)] bg-[rgba(125,215,255,0.1)] px-3 py-1 text-xs font-black uppercase tracking-wider text-[var(--ice)]">
                    {egyebCount} taktika
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-[var(--ice)] transition duration-300 ${
                      selectedMap === 'Egyéb' ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>
            </article>
          ) : null}

          {/* a kinyitott pályakártya része: 2D pályarajz, alatta a taktikák */}
          {selectedMap ? (
          <div
            style={{ order: panelOrder, borderTop: 'none' }}
            className="glass -mt-4 flex flex-col rounded-b-[2rem] p-4 sm:p-6"
          >
            {selectedMapData && selectedOverhead ? (
              <div id="palya-reszletek" className="glass order-4 mt-8 rounded-3xl p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => setOverheadOpen((o) => !o)}
                  aria-expanded={overheadOpen}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl px-2 py-2 text-left transition hover:bg-[rgba(125,215,255,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--ice)]"
                >
                  <span className="font-display inline-flex min-w-0 items-center gap-2 text-base font-extrabold uppercase tracking-wide text-white [overflow-wrap:anywhere] sm:text-lg">
                    <MapIcon size={20} className="shrink-0 text-[var(--ice)]" />
                    2D pályarajz
                  </span>
                  <ChevronDown
                    size={22}
                    className={`shrink-0 text-[var(--ice)] transition duration-300 ${overheadOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {overheadOpen ? (
                  <div className="mt-4">
                    {selectedMapData.overhead.length > 1 ? (
                      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Nuke szint választása">
                        {selectedMapData.overhead.map((level, i) => {
                          const levelSelected = (i === 1) === (nukeLevel === 'lower');
                          return (
                            <button
                              key={level.label}
                              type="button"
                              role="tab"
                              aria-selected={levelSelected}
                              onClick={() => {
                                setNukeLevel(i === 1 ? 'lower' : 'upper');
                                setConfirmClearDrawing(false);
                              }}
                              className={`rounded-full px-5 py-2.5 text-base font-bold uppercase tracking-wide transition ${
                                levelSelected
                                  ? 'bg-[var(--ice)] text-[#04121f]'
                                  : 'border border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-white'
                              }`}
                            >
                              {level.label}
                            </button>
                          );
                        })}
                      </div>
                    ) : null}

                    {/* ceruza eszköztár */}
                    <div className="mb-4 rounded-2xl border border-[var(--line)] bg-black/30 p-3 sm:p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          aria-pressed={pencilOn}
                          onClick={() => {
                            setPencilOn((o) => !o);
                            setConfirmClearDrawing(false);
                          }}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-black uppercase tracking-wide transition ${
                            pencilOn
                              ? 'bg-[var(--ice)] text-[#04121f]'
                              : 'border border-[var(--line-strong)] text-[var(--ice)] hover:bg-[rgba(125,215,255,0.1)] hover:text-white'
                          }`}
                        >
                          <Pencil size={16} /> Ceruza {pencilOn ? 'be' : 'ki'}
                        </button>
                        {boardDirty ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,215,94,0.55)] bg-[rgba(255,215,94,0.14)] px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[#ffd75e]">
                            <span className="h-2 w-2 rounded-full bg-[#ffd75e]" /> Mentetlen rajz
                          </span>
                        ) : boardStrokes.length > 0 ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[rgba(125,215,255,0.1)] px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[var(--ice)]">
                            <Check size={13} strokeWidth={3} /> Rajz elmentve
                          </span>
                        ) : null}
                        <span className="min-w-2 flex-1" />
                        {boardDirty ? (
                          <button
                            type="button"
                            onClick={saveDrawing}
                            disabled={drawingBusy}
                            className="inline-flex items-center gap-2 rounded-full bg-[var(--ice)] px-5 py-2.5 text-sm font-black uppercase tracking-wide text-[#04121f] transition hover:bg-white disabled:opacity-50"
                          >
                            <Save size={16} /> {drawingBusy ? 'Mentés…' : 'Rajz mentése'}
                          </button>
                        ) : null}
                      </div>

                      {pencilOn ? (
                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[var(--line)] pt-3">
                          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Szín választása">
                            {DRAW_COLORS.map((c) => {
                              const selected = drawTool === 'pen' && drawColor === c.value;
                              return (
                                <button
                                  key={c.value}
                                  type="button"
                                  aria-label={`${c.name} szín`}
                                  aria-pressed={selected}
                                  title={c.name}
                                  onClick={() => {
                                    setDrawColor(c.value);
                                    setDrawTool('pen');
                                  }}
                                  className={`h-9 w-9 rounded-full border border-black/50 transition ${
                                    selected ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0a1018]' : 'hover:scale-110'
                                  }`}
                                  style={{ backgroundColor: c.value }}
                                />
                              );
                            })}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Vonalvastagság választása">
                            {DRAW_WIDTHS.map((w) => {
                              const selected = drawWidth === w.value;
                              return (
                                <button
                                  key={w.value}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => setDrawWidth(w.value)}
                                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-black uppercase tracking-wide transition ${
                                    selected
                                      ? 'bg-[var(--ice)] text-[#04121f]'
                                      : 'border border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-white'
                                  }`}
                                >
                                  <span
                                    className="block w-5 rounded-full"
                                    style={{
                                      height: Math.max(2, w.value - 1),
                                      backgroundColor: selected ? '#04121f' : 'currentColor',
                                    }}
                                  />
                                  {w.label}
                                </button>
                              );
                            })}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              aria-pressed={drawTool === 'eraser'}
                              onClick={() => setDrawTool((t) => (t === 'eraser' ? 'pen' : 'eraser'))}
                              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-black uppercase tracking-wide transition ${
                                drawTool === 'eraser'
                                  ? 'bg-[var(--ice)] text-[#04121f]'
                                  : 'border border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-white'
                              }`}
                            >
                              <Eraser size={14} /> Radír
                            </button>
                            <button
                              type="button"
                              onClick={undoStroke}
                              disabled={boardStrokes.length === 0}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-xs font-black uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[var(--line-strong)] enabled:hover:text-white disabled:opacity-40"
                            >
                              <Undo2 size={14} /> Visszavonás
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmClearDrawing(true)}
                              disabled={boardStrokes.length === 0}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-xs font-black uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[rgba(255,138,138,0.5)] enabled:hover:text-[var(--danger)] disabled:opacity-40"
                            >
                              <Trash2 size={14} /> Rajz törlése
                            </button>
                          </div>
                        </div>
                      ) : null}

                      {confirmClearDrawing ? (
                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-3">
                          <span className="w-full text-sm font-bold text-[var(--danger)]">
                            Biztosan törlöd az összes vonalat erről a pályarajzról?
                          </span>
                          <button
                            type="button"
                            onClick={clearDrawing}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,138,138,0.15)] px-4 py-2 text-sm font-black uppercase tracking-wide text-[var(--danger)] ring-1 ring-[rgba(255,138,138,0.45)] transition hover:bg-[rgba(255,138,138,0.25)]"
                          >
                            <Trash2 size={14} /> Igen, törlés
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmClearDrawing(false)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white"
                          >
                            <X size={14} /> Mégse
                          </button>
                        </div>
                      ) : null}

                      {drawingMsg ? <div className="mt-3"><Msg msg={drawingMsg} /></div> : null}
                    </div>

                    <MapBoard
                      key={boardKey}
                      image={selectedOverhead.image}
                      alt={`${selectedMapData.map} ${selectedOverhead.label.toLowerCase()}`}
                      label={selectedOverhead.label}
                      strokes={boardStrokes}
                      pencilOn={pencilOn}
                      tool={drawTool}
                      color={drawColor}
                      width={drawWidth}
                      onCommit={commitStroke}
                    />
                  </div>
                ) : null}
              </div>
            ) : null}

          <div id="taktika" className="order-1 mb-8 flex items-center gap-3">
            <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
              <Target size={22} className="text-[var(--ice)]" />
            </span>
            <h2 className="font-display text-glow min-w-0 text-[clamp(1.4rem,4.5vw,2.2rem)] font-extrabold uppercase tracking-wide text-white [overflow-wrap:anywhere]">
              {selectedMap ? `${selectedMap} taktikái` : 'Taktikák'}
            </h2>
            <span className="h-px min-w-6 flex-1 bg-gradient-to-r from-[var(--line-strong)] to-transparent" />
          </div>

          {/* hozzáadás / szerkesztés */}
          <div ref={formRef} className="glass order-3 mt-8 rounded-3xl p-4 sm:p-5">
            <button
              type="button"
              onClick={() => setFormOpen((o) => !o)}
              aria-expanded={formOpen}
              className="flex w-full items-center justify-between gap-3 rounded-2xl px-2 py-2 text-left transition hover:bg-[rgba(125,215,255,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--ice)]"
            >
              <span className="font-display inline-flex min-w-0 items-center gap-2 text-base font-extrabold uppercase tracking-wide text-white [overflow-wrap:anywhere] sm:text-lg">
                <Plus size={20} strokeWidth={3} className="shrink-0 text-[var(--ice)]" />
                {editingId
                  ? 'Taktika szerkesztése'
                  : selectedMap
                    ? `Új taktika hozzáadása — ${selectedMap}`
                    : 'Új taktika hozzáadása'}
              </span>
              <ChevronDown
                size={22}
                className={`shrink-0 text-[var(--ice)] transition duration-300 ${formOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {formOpen ? (
            <>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="tactic-name" className={labelCls}>Taktika neve</label>
                <input
                  id="tactic-name"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="pl. A execute smoke-okkal"
                  className={inputCls}
                />
              </div>
              <div>
                {selectedMap ? (
                  <>
                    <span className={labelCls}>Pálya</span>
                    <p className="mt-1.5 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--line-strong)] bg-[rgba(125,215,255,0.08)] px-4 py-3 text-base font-bold text-white">
                      <MapIcon size={16} className="shrink-0 text-[var(--ice)]" />
                      <span className="[overflow-wrap:anywhere]">{selectedMap}</span>
                      <span className="text-sm font-semibold text-[var(--muted)]">— automatikusan ez a pálya</span>
                    </p>
                  </>
                ) : (
                  <>
                    <label htmlFor="tactic-map" className={labelCls}>Pálya</label>
                    <select
                      id="tactic-map"
                      value={formMap}
                      onChange={(e) => setFormMap(e.target.value as MapName)}
                      className={`${inputCls} bg-[#0a1018]`}
                    >
                      {MAPS.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="tactic-url" className={labelCls}>Video link</label>
                <div className="relative">
                  <Link2 size={17} className="pointer-events-none absolute left-4 top-1/2 mt-[3px] -translate-y-1/2 text-[var(--muted)]" />
                  <input
                    id="tactic-url"
                    value={formUrl}
                    onChange={(e) => setFormUrl(e.target.value)}
                    placeholder="https://…"
                    inputMode="url"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    className={`${inputCls} pl-11`}
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="tactic-note" className={labelCls}>Leírás/Megjegyzés (nem kötelező)</label>
                <textarea
                  id="tactic-note"
                  value={formNote}
                  onChange={(e) => setFormNote(e.target.value)}
                  placeholder={'Írd le a taktika részleteit, pl.:\nKi dobja a smoke-okat, mikor indulunk,\nmire kell figyelni végrehajtás közben…'}
                  rows={5}
                  className={`${inputCls} resize-y leading-relaxed`}
                />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={submitTactic}
                disabled={tacticBusy}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ice)] px-6 py-3 text-base font-black uppercase tracking-wide text-[#04121f] transition hover:bg-white disabled:opacity-50"
              >
                {editingId ? <Save size={17} /> : <Plus size={17} strokeWidth={3} />}
                {tacticBusy ? 'Mentés…' : editingId ? 'Módosítás mentése' : 'Hozzáadás'}
              </button>
              {editingId ? (
                <button
                  type="button"
                  onClick={() => { resetForm(); setTacticMsg(null); setFormOpen(false); }}
                  disabled={tacticBusy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-base font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white disabled:opacity-50"
                >
                  <X size={17} /> Mégse
                </button>
              ) : null}
            </div>
            </>
            ) : null}
            {tacticMsg ? <div className="mt-4"><Msg msg={tacticMsg} /></div> : null}
          </div>

          {/* lista */}
          {!tacticsLoaded ? (
            <p className="order-2 text-base font-semibold text-[var(--muted)]">Taktikák betöltése…</p>
          ) : displayTactics.length === 0 ? (
            <div className="glass order-2 rounded-3xl p-8 text-center sm:p-10">
              <span className="glass mx-auto flex h-14 w-14 items-center justify-center rounded-2xl">
                <Link2 size={26} className="text-[var(--ice)]" />
              </span>
              <p className="mt-4 text-lg font-semibold text-white">
                Még nincs taktika video linkkel — a fenti űrlappal tudsz hozzáadni egyet.
              </p>
            </div>
          ) : visibleTactics.length === 0 ? (
            <p className="order-2 text-base font-semibold text-[var(--muted)]">
              {filter} pályára még nincs taktika video linkkel.
            </p>
          ) : (
            <div className="order-2 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleTactics.map((t) => (
                <article
                  key={t.recordId}
                  className={`glass glass-hover shine flex flex-col rounded-3xl p-5 sm:p-6 ${
                    editingId === t.recordId ? 'border-[var(--line-strong)]' : ''
                  }`}
                >
                  {t.cover ? (
                    <button
                      type="button"
                      onClick={() => setOpenCover(t)}
                      aria-label={`${t.name} borítóképének megnyitása nagyban`}
                      className="group/cover relative -mx-5 -mt-5 mb-5 block overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--ice)] sm:-mx-6 sm:-mt-6"
                    >
                      <img
                        src={t.cover}
                        alt={`${t.name} borítóképe`}
                        className="h-44 w-full object-cover transition duration-500 group-hover/cover:scale-105 sm:h-52"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-[rgba(4,6,10,0.72)] via-transparent to-[rgba(4,6,10,0.18)]" />
                      <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-black/55 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[var(--ice)] backdrop-blur transition group-hover/cover:text-white">
                        <Maximize2 size={13} /> Borítókép nagyban
                      </span>
                    </button>
                  ) : null}
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[var(--line-strong)] bg-[rgba(125,215,255,0.1)] px-3 py-1 text-xs font-black uppercase tracking-wider text-[var(--ice)]">
                      {t.map}
                    </span>
                    <span className="min-w-0 truncate text-sm font-semibold text-[var(--muted)]">
                      {hostOf(t.url)}
                    </span>
                  </div>
                  <a
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 block"
                  >
                    <span className="font-display block text-xl font-extrabold leading-snug text-white transition group-hover:text-[var(--ice)] [overflow-wrap:anywhere]">
                      {t.name}
                    </span>
                  </a>
                  {t.note ? (
                    <div className="mt-4 rounded-2xl border border-[var(--line)] bg-black/25 px-4 py-3">
                      <span className="block text-xs font-black uppercase tracking-wider text-[var(--ice)]">
                        Leírás/Megjegyzés
                      </span>
                      <p className="mt-1.5 whitespace-pre-line text-base font-medium leading-relaxed text-[var(--silver)] [overflow-wrap:anywhere]">
                        {t.note}
                      </p>
                    </div>
                  ) : null}
                  <a
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 block"
                  >
                    <span className="block text-xs font-black uppercase tracking-wider text-[var(--muted)]">
                      Video link
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
                      {t.url}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--ice)] px-5 py-2.5 text-sm font-black uppercase tracking-wide text-[#04121f] transition group-hover:bg-white">
                      <ExternalLink size={15} /> Video megnyitása
                    </span>
                  </a>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
                    {confirmDeleteId === t.recordId ? (
                      <>
                        <span className="w-full text-sm font-bold text-[var(--danger)]">
                          Biztosan törlöd ezt a taktikát?
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteTactic(t)}
                          disabled={tacticBusy}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,138,138,0.15)] px-4 py-2 text-sm font-black uppercase tracking-wide text-[var(--danger)] ring-1 ring-[rgba(255,138,138,0.45)] transition hover:bg-[rgba(255,138,138,0.25)] disabled:opacity-50"
                        >
                          <Trash2 size={14} /> Igen, törlés
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          disabled={tacticBusy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white disabled:opacity-50"
                        >
                          <X size={14} /> Mégse
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => startEdit(t)}
                          disabled={tacticBusy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[var(--line-strong)] enabled:hover:text-white disabled:opacity-50"
                        >
                          <Pencil size={14} /> Szerkesztés
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(t.recordId)}
                          disabled={tacticBusy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[rgba(255,138,138,0.5)] enabled:hover:text-[var(--danger)] disabled:opacity-50"
                        >
                          <Trash2 size={14} /> Törlés
                        </button>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
          </div>
          ) : null}
          </div>
        </section>

        {/* 4. Verseny oldalak */}
        <section id="verseny-oldalak" className="py-12 sm:py-16">
          <SectionHead
            icon={<Trophy size={22} className="text-[var(--gold)]" />}
            title="Verseny oldalak"
            sub="Itt gyűjtjük azokat a weboldalakat, ahol versenyezni lehet — add hozzá a linket, és a csapat egy kattintással megnyitja."
          />

          {/* hozzáadás / szerkesztés */}
          <div ref={siteFormRef} className="glass rounded-3xl p-5 sm:p-6">
            <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-white">
              {editingSiteId ? 'Verseny oldal szerkesztése' : 'Új verseny oldal hozzáadása'}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="site-name" className={labelCls}>Oldal neve</label>
                <input
                  id="site-name"
                  value={siteFormName}
                  onChange={(e) => setSiteFormName(e.target.value)}
                  placeholder="pl. Vieforit"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="site-url" className={labelCls}>Link</label>
                <div className="relative">
                  <Link2 size={17} className="pointer-events-none absolute left-4 top-1/2 mt-[3px] -translate-y-1/2 text-[var(--muted)]" />
                  <input
                    id="site-url"
                    value={siteFormUrl}
                    onChange={(e) => setSiteFormUrl(e.target.value)}
                    placeholder="https://…"
                    inputMode="url"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    className={`${inputCls} pl-11`}
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="site-note" className={labelCls}>Rövid megjegyzés (nem kötelező)</label>
                <input
                  id="site-note"
                  value={siteFormNote}
                  onChange={(e) => setSiteFormNote(e.target.value)}
                  placeholder="pl. Itt szoktunk nevezni a hétvégi kupákra"
                  className={inputCls}
                />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={submitSite}
                disabled={siteBusy}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-base font-black uppercase tracking-wide text-[#241a04] transition hover:bg-[#ffe9b0] disabled:opacity-50"
              >
                {editingSiteId ? <Save size={17} /> : <Plus size={17} strokeWidth={3} />}
                {siteBusy ? 'Mentés…' : editingSiteId ? 'Módosítás mentése' : 'Hozzáadás'}
              </button>
              {editingSiteId ? (
                <button
                  type="button"
                  onClick={() => { resetSiteForm(); setSiteMsg(null); }}
                  disabled={siteBusy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-base font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white disabled:opacity-50"
                >
                  <X size={17} /> Mégse
                </button>
              ) : null}
            </div>
            {siteMsg ? <div className="mt-4"><Msg msg={siteMsg} /></div> : null}
          </div>

          {/* lista */}
          {displaySites.length === 0 ? (
            sitesLoaded ? (
              <div className="glass mt-8 rounded-3xl p-8 text-center sm:p-10">
                <span className="glass mx-auto flex h-14 w-14 items-center justify-center rounded-2xl">
                  <Trophy size={26} className="text-[var(--gold)]" />
                </span>
                <p className="mt-4 text-lg font-semibold text-white">
                  Még nincs verseny oldal — a fenti űrlappal tudsz hozzáadni egyet.
                </p>
              </div>
            ) : (
              <p className="mt-8 text-base font-semibold text-[var(--muted)]">Verseny oldalak betöltése…</p>
            )
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {displaySites.map((s) => (
                <article
                  key={s.recordId}
                  className={`glass glass-hover shine flex flex-col rounded-3xl p-5 sm:p-6 ${
                    editingSiteId === s.recordId ? 'border-[rgba(242,201,107,0.55)]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[rgba(242,201,107,0.45)] bg-[rgba(242,201,107,0.12)] px-3 py-1 text-xs font-black uppercase tracking-wider text-[var(--gold)]">
                      <Trophy size={12} /> Verseny oldal
                    </span>
                    <span className="min-w-0 text-right text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
                      {hostOf(s.url)}
                    </span>
                  </div>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 block"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[rgba(242,201,107,0.45)] bg-[rgba(242,201,107,0.12)] text-3xl font-extrabold uppercase text-[var(--gold)]">
                        {s.name.charAt(0)}
                      </span>
                      <span className="font-display min-w-0 text-2xl font-extrabold leading-snug text-white transition group-hover:text-[var(--gold)] [overflow-wrap:anywhere]">
                        {s.name}
                      </span>
                    </span>
                    {s.note ? (
                      <span className="mt-3 block text-base font-medium text-[var(--muted)] [overflow-wrap:anywhere]">
                        {s.note}
                      </span>
                    ) : null}
                    <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
                      <Globe size={14} className="shrink-0 text-[var(--gold)]" />
                      <span className="min-w-0 [overflow-wrap:anywhere]">{s.url}</span>
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-black uppercase tracking-wide text-[#241a04] transition group-hover:bg-[#ffe9b0]">
                      <ExternalLink size={15} /> Oldal megnyitása
                    </span>
                  </a>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
                    {confirmDeleteSiteId === s.recordId ? (
                      <>
                        <span className="w-full text-sm font-bold text-[var(--danger)]">
                          Biztosan törlöd ezt a verseny oldalt?
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteSite(s)}
                          disabled={siteBusy}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,138,138,0.15)] px-4 py-2 text-sm font-black uppercase tracking-wide text-[var(--danger)] ring-1 ring-[rgba(255,138,138,0.45)] transition hover:bg-[rgba(255,138,138,0.25)] disabled:opacity-50"
                        >
                          <Trash2 size={14} /> Igen, törlés
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSiteId(null)}
                          disabled={siteBusy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white disabled:opacity-50"
                        >
                          <X size={14} /> Mégse
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => startEditSite(s)}
                          disabled={siteBusy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[var(--line-strong)] enabled:hover:text-white disabled:opacity-50"
                        >
                          <Pencil size={14} /> Szerkesztés
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSiteId(s.recordId)}
                          disabled={siteBusy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[rgba(255,138,138,0.5)] enabled:hover:text-[var(--danger)] disabled:opacity-50"
                        >
                          <Trash2 size={14} /> Törlés
                        </button>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* taktika borítóképe nagyban */}
      {openCover?.cover ? (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(2,4,8,0.85)] px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm"
          onClick={() => setOpenCover(null)}
        >
          <div className="flex min-h-full items-center justify-center">
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${openCover.name} borítóképe nagyban`}
              onClick={(e) => e.stopPropagation()}
              className="glass rise w-full max-w-4xl overflow-hidden rounded-[2rem]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 p-5 pb-4 sm:p-7 sm:pb-4">
                <div className="min-w-0">
                  <span className="rounded-full border border-[var(--line-strong)] bg-[rgba(125,215,255,0.1)] px-3 py-1 text-xs font-black uppercase tracking-wider text-[var(--ice)]">
                    {openCover.map}
                  </span>
                  <h3 className="font-display mt-3 text-[clamp(1.3rem,5vw,2rem)] font-extrabold uppercase leading-tight tracking-wide text-white [overflow-wrap:anywhere]">
                    {openCover.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenCover(null)}
                  aria-label="Bezárás"
                  className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition hover:text-[var(--ice)]"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="px-4 sm:px-6">
                <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-black/45">
                  <img
                    src={openCover.cover}
                    alt={`${openCover.name} borítóképe`}
                    className="mx-auto block max-h-[calc(100dvh-var(--safe-area-inset-top)-15rem)] w-auto max-w-full object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-2 p-5 sm:p-7">
                <a
                  href={openCover.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ice)] px-6 py-3 text-base font-black uppercase tracking-wide text-[#04121f] transition hover:bg-white"
                >
                  <ExternalLink size={17} /> Video megnyitása
                </a>
                <button
                  type="button"
                  onClick={() => setOpenCover(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-base font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white"
                >
                  <X size={17} /> Bezárás
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* játékos kártya nagyban */}
      {openRole ? (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(2,4,8,0.78)] px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm"
          onClick={closeProfile}
        >
          <div className="flex min-h-full items-center justify-center">
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${openRole.role} játékos kártya`}
              onClick={(e) => e.stopPropagation()}
              className="glass rise w-full max-w-2xl overflow-hidden rounded-[2rem]"
            >
              <div className="relative">
                <img
                  src={openRole.image}
                  alt={`${openRole.role} szerepkör illusztrációja`}
                  className="h-52 w-full object-cover sm:h-64"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[rgba(4,6,10,0.95)] via-[rgba(4,6,10,0.2)] to-[rgba(4,6,10,0.3)]" />
                <button
                  type="button"
                  onClick={closeProfile}
                  aria-label="Bezárás"
                  className="glass absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:text-[var(--ice)]"
                >
                  <X size={20} />
                </button>
                <span className="absolute bottom-4 left-5 right-5 flex items-center gap-3 sm:left-7 sm:right-7">
                  <span className="glass flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                    <RoleIcon kind={openRole.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="font-display block text-[clamp(1.6rem,6vw,2.4rem)] font-extrabold uppercase leading-none tracking-wide text-white [overflow-wrap:anywhere]">
                      {openRole.role}
                    </span>
                    {profiles[openRole.id]?.name ? (
                      <span className="mt-1 block text-lg font-semibold leading-snug text-[var(--ice)] [overflow-wrap:anywhere]">
                        {profiles[openRole.id]?.name}
                      </span>
                    ) : null}
                  </span>
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="profile-name" className={labelCls}>{isStaff ? 'Név' : 'Játékos neve'}</label>
                    <input
                      id="profile-name"
                      value={draft.name}
                      onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                      placeholder="Írd be a nevet"
                      className={inputCls}
                    />
                  </div>
                  {!isStaff ? (
                  <>
                  <div>
                    <label htmlFor="profile-fav-map" className={labelCls}>Kedvenc pálya</label>
                    <select
                      id="profile-fav-map"
                      value={draft.favMap}
                      onChange={(e) => setDraft((d) => ({ ...d, favMap: e.target.value }))}
                      className={`${inputCls} bg-[#0a1018]`}
                    >
                      <option value="">— válassz —</option>
                      {MAP_CARDS.map((c) => (
                        <option key={c.map} value={c.map}>{c.map}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="profile-fav-weapon" className={labelCls}>Kedvenc puska / fegyver</label>
                    <input
                      id="profile-fav-weapon"
                      value={draft.favWeapon}
                      onChange={(e) => setDraft((d) => ({ ...d, favWeapon: e.target.value }))}
                      placeholder="pl. AK-47"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="profile-fav-pistol" className={labelCls}>Kedvenc pisztoly</label>
                    <input
                      id="profile-fav-pistol"
                      value={draft.favPistol}
                      onChange={(e) => setDraft((d) => ({ ...d, favPistol: e.target.value }))}
                      placeholder="pl. USP-S"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="profile-premier" className={labelCls}>Jelenlegi Premier szint</label>
                    <input
                      id="profile-premier"
                      value={draft.premier}
                      onChange={(e) => setDraft((d) => ({ ...d, premier: e.target.value }))}
                      placeholder="pl. 18 500"
                      inputMode="numeric"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="profile-faceit" className={labelCls}>Jelenlegi FACEIT szint</label>
                    <select
                      id="profile-faceit"
                      value={draft.faceit}
                      onChange={(e) => setDraft((d) => ({ ...d, faceit: e.target.value }))}
                      className={`${inputCls} bg-[#0a1018]`}
                    >
                      <option value="">— válassz —</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={String(n)}>{n}. szint</option>
                      ))}
                    </select>
                  </div>
                  </>
                  ) : null}
                  <div className="sm:col-span-2">
                    <label htmlFor="profile-bio" className={labelCls}>Rövid bemutatkozás / megjegyzés</label>
                    <textarea
                      id="profile-bio"
                      value={draft.bio}
                      onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
                      placeholder="Pár szó magadról…"
                      rows={3}
                      className={`${inputCls} resize-none`}
                    />
                  </div>
                </div>

                {modalMsg ? <div className="mt-4"><Msg msg={modalMsg} /></div> : null}

                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={saveProfile}
                    disabled={savingProfile}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ice)] px-7 py-3 text-base font-black uppercase tracking-wide text-[#04121f] transition hover:bg-white disabled:opacity-50"
                  >
                    {savingProfile ? <Save size={17} /> : <Check size={17} strokeWidth={3} />}
                    {savingProfile ? 'Mentés…' : 'Mentés'}
                  </button>
                  <button
                    type="button"
                    onClick={closeProfile}
                    disabled={savingProfile}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-7 py-3 text-base font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white disabled:opacity-50"
                  >
                    <X size={17} /> Mégse
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* esemény hozzáadása / szerkesztése */}
      {eventModalOpen ? (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(2,4,8,0.78)] px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm"
          onClick={closeEventModal}
        >
          <div className="flex min-h-full items-center justify-center">
            <div
              role="dialog"
              aria-modal="true"
              aria-label={editingEventId ? 'Esemény szerkesztése' : 'Új esemény hozzáadása'}
              onClick={(e) => e.stopPropagation()}
              className="glass rise w-full max-w-xl rounded-[2rem] p-5 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="glass flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                    <CalendarDays size={24} className="text-[var(--ice)]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[clamp(1.25rem,5vw,1.7rem)] font-extrabold uppercase leading-tight tracking-wide text-white">
                      {editingEventId ? 'Esemény szerkesztése' : 'Új esemény'}
                    </h3>
                    <p className="text-base font-semibold text-[var(--ice)] [overflow-wrap:anywhere]">
                      {formatDateHu(eventDraft.date)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeEventModal}
                  aria-label="Bezárás"
                  className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition hover:text-[var(--ice)]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="event-title" className={labelCls}>Esemény címe</label>
                  <input
                    id="event-title"
                    value={eventDraft.title}
                    onChange={(e) => setEventDraft((d) => ({ ...d, title: e.target.value }))}
                    placeholder="pl. Mirage edzés, vagy heti megbeszélés"
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <span className={labelCls}>Típus</span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {EVENT_TYPES.map((t) => {
                      const selected = eventDraft.type === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setEventDraft((d) => ({ ...d, type: t.id }))}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-black uppercase tracking-wide transition ${
                            selected ? 'ring-2 ring-white/70' : 'opacity-60 hover:opacity-100'
                          }`}
                          style={{ color: t.color, backgroundColor: t.bg, borderColor: t.border }}
                        >
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.color }} />
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                  {LEGACY_EVENT_TYPES.some((t) => t.id === eventDraft.type) ? (
                    <p className="mt-2 text-sm font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
                      Ez az esemény korábban {typeMeta(eventDraft.type).label} típussal lett mentve, ami már nem
                      választható — válassz a fenti négy közül, vagy hagyd így.
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="event-date" className={labelCls}>Dátum</label>
                  <input
                    id="event-date"
                    type="date"
                    value={eventDraft.date}
                    onChange={(e) => setEventDraft((d) => ({ ...d, date: e.target.value }))}
                    className={`${inputCls} [color-scheme:dark]`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="event-start" className={labelCls}>Kezdés</label>
                    <input
                      id="event-start"
                      type="time"
                      value={eventDraft.start}
                      onChange={(e) => setEventDraft((d) => ({ ...d, start: e.target.value }))}
                      className={`${inputCls} [color-scheme:dark]`}
                    />
                  </div>
                  <div>
                    <label htmlFor="event-end" className={labelCls}>Befejezés</label>
                    <input
                      id="event-end"
                      type="time"
                      value={eventDraft.end}
                      onChange={(e) => setEventDraft((d) => ({ ...d, end: e.target.value }))}
                      className={`${inputCls} [color-scheme:dark]`}
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="event-note" className={labelCls}>Megjegyzés (nem kötelező)</label>
                  <textarea
                    id="event-note"
                    value={eventDraft.note}
                    onChange={(e) => setEventDraft((d) => ({ ...d, note: e.target.value }))}
                    placeholder="pl. Discord, vagy: hozzátok a demo-kat"
                    rows={3}
                    className={`${inputCls} resize-none`}
                  />
                </div>
              </div>

              {eventModalMsg ? <div className="mt-4"><Msg msg={eventModalMsg} /></div> : null}

              {confirmDeleteInModal && editingEventId ? (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="w-full text-sm font-bold text-[var(--danger)]">
                    Biztosan törlöd ezt az eseményt?
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteEvent(editingEventId, eventDraft.title.trim() || 'Esemény')}
                    disabled={eventBusy}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,138,138,0.15)] px-5 py-3 text-sm font-black uppercase tracking-wide text-[var(--danger)] ring-1 ring-[rgba(255,138,138,0.45)] transition hover:bg-[rgba(255,138,138,0.25)] disabled:opacity-50"
                  >
                    <Trash2 size={15} /> Igen, törlés
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteInModal(false)}
                    disabled={eventBusy}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-5 py-3 text-sm font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white disabled:opacity-50"
                  >
                    <X size={15} /> Mégse
                  </button>
                </div>
              ) : (
                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={saveEvent}
                    disabled={eventBusy}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ice)] px-7 py-3 text-base font-black uppercase tracking-wide text-[#04121f] transition hover:bg-white disabled:opacity-50"
                  >
                    {eventBusy ? <Save size={17} /> : editingEventId ? <Check size={17} strokeWidth={3} /> : <Plus size={17} strokeWidth={3} />}
                    {eventBusy ? 'Mentés…' : editingEventId ? 'Módosítás mentése' : 'Esemény hozzáadása'}
                  </button>
                  <button
                    type="button"
                    onClick={closeEventModal}
                    disabled={eventBusy}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-7 py-3 text-base font-bold uppercase tracking-wide text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-white disabled:opacity-50"
                  >
                    <X size={17} /> Mégse
                  </button>
                  {editingEventId ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteInModal(true)}
                      disabled={eventBusy}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-7 py-3 text-base font-bold uppercase tracking-wide text-[var(--muted)] transition enabled:hover:border-[rgba(255,138,138,0.5)] enabled:hover:text-[var(--danger)] disabled:opacity-50"
                    >
                      <Trash2 size={17} /> Törlés
                    </button>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      <footer className="border-t border-[var(--line)] bg-[rgba(4,7,12,0.55)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="Wild Wolfs farkas embléma" className="h-11 w-11 rounded-full object-cover ring-1 ring-[var(--line-strong)]" />
            <div>
              <div className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-white">Wild Wolfs</div>
              <div className="text-sm font-medium text-[var(--muted)]">Vadak vagyunk. Csapatként vadászunk.</div>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold uppercase tracking-wide">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-[var(--muted)] transition hover:text-[var(--ice)]">{label}</a>
            ))}
          </nav>
        </div>
      </footer>
      </div>
    </div>
  );
}
