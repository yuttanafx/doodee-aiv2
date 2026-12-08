'use client';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { LangBtn, useLang } from '@/lib/i18n';
import MarketDesk from '@/components/MarketDesk';
import { PHASE_AT, SCENE_MS, drawScene, phaseOf, readColors, type Colors } from '@/lib/heroScene';

// Landing page shown before login (Pichai Fintech). The login card (and "forgot password") is passed in as children so the sign-in logic stays in page.tsx.
// EA download: direct-download link of the file on Google Drive. Set NEXT_PUBLIC_EA_DOWNLOAD_URL to point somewhere else.
const DRIVE_ID = '1VhUUQAXOBPcE7enmEdpT0FhYM6bKIe1o';
const EA_URL = process.env.NEXT_PUBLIC_EA_DOWNLOAD_URL || `https://drive.google.com/uc?export=download&id=${DRIVE_ID}`;
const EA_VIEW = `https://drive.google.com/file/d/${DRIVE_ID}/view?usp=sharing`;
const TG_URL = 'https://t.me/Hub_signal_propfirmSp_bot';
const LINE_URL = 'https://lin.ee/W3nixLK';
// optional social links in the footer: shown only when set (NEXT_PUBLIC_YT_URL / NEXT_PUBLIC_FB_URL)
const YT_URL = process.env.NEXT_PUBLIC_YT_URL || '';
const FB_URL = process.env.NEXT_PUBLIC_FB_URL || '';

const Icon = ({ d, size = 22, fill = false }: { d: string; size?: number; fill?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const LINE_ICON = 'M21 11.5C21 7.4 16.97 4 12 4S3 7.4 3 11.5c0 3.6 3.2 6.6 7.5 7.4l-.3 2.1 4.3-2.6C18.7 17.5 21 14.8 21 11.5Z';
const PLANE = 'M21.5 3.5 2.8 10.7c-.9.4-.9 1.2 0 1.5l4.6 1.4 1.8 5.5c.2.6.9.7 1.3.3l2.6-2.4 4.7 3.5c.7.5 1.4.2 1.6-.7l3.1-15.2c.2-1-.4-1.5-1-1.1ZM8 13.4l9.6-6-7.4 7.2-.3 3.2L8 13.4Z';
const P = {
  home: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8.5Z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  wave: 'M2 12h3l2-6 4 12 3-9 2 3h6',
  chip: 'M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4',
  news: 'M4 5h13a1 1 0 0 1 1 1v13H6a2 2 0 0 1-2-2V5zM18 8h2v9a2 2 0 0 1-2 2M8 9h6M8 13h6',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-4 3.6-6 8-6s8 2 8 6',
  caret: 'm6 9 6 6 6-6',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  down: 'M12 4v11m0 0-4-4m4 4 4-4M5 20h14',
  play: 'M9 7.5v9l7.5-4.5L9 7.5Z',
  check: 'm5 12.5 4.5 4.5L19 7',
  shield: 'M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Zm-3 9 2.5 2.5L16 9.5',
  bars: 'M4 20V10M10 20V4M16 20v-7M22 20V8',
  robot: 'M12 3v3M12 18v3M3 12h3M18 12h3M7 7h10v10H7z',
  layers: 'M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5',
  yt: 'M21 8.2a2.6 2.6 0 0 0-1.8-1.8C17.6 6 12 6 12 6s-5.6 0-7.2.4A2.6 2.6 0 0 0 3 8.2C2.6 9.8 2.6 12 2.6 12s0 2.2.4 3.8a2.6 2.6 0 0 0 1.8 1.8C6.4 18 12 18 12 18s5.6 0 7.2-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-3.8.4-3.8s0-2.2-.4-3.8ZM10.2 14.6V9.4L15 12l-4.8 2.6Z',
  fb: 'M14 8.5V7c0-.8.2-1.3 1.4-1.3H17V3.1C16.7 3 15.8 3 14.8 3 12.5 3 11 4.4 11 6.9v1.6H8.5V11.5H11V21h3v-9.5h2.4l.4-3H14Z',
};

// palette of the dark console card in the hero (the same in day and night mode)
const SCREEN = (): Colors => ({ up: '#34D399', down: '#F87171', text: '#E6EEFF', mute: '#8EA2CC', line: '#1E2E5A', accent: '#6BA2FF', warn: '#FBBF24', ai: '#A99BFF', font: getComputedStyle(document.body).fontFamily || 'sans-serif' });

// The simulated market scene (lib/heroScene.ts), shared by the console in the hero and the demo stage. `dark` = draw with the console card's own palette.
function useScene(cv: React.RefObject<HTMLCanvasElement>, onPhase?: (p: number) => void, dark = false) {
  useEffect(() => {
    const el = cv.current!, ctx = el.getContext('2d')!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, w = 0, h = 0, clock = reduce ? PHASE_AT[4] + 2600 : 0, last = performance.now(), lastPhase = -1, frames = 0, onScreen = true;
    const pick = () => (dark ? SCREEN() : readColors());
    let col = pick();
    const paint = () => {
      const p = phaseOf(clock); if (p !== lastPhase) { lastPhase = p; onPhase?.(p); }
      if (frames++ % 120 === 0) col = pick();     // follows the day / night switch
      drawScene(ctx, w, h, clock, col);
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2), r = el.getBoundingClientRect();
      w = r.width; h = r.height; el.width = Math.round(w * dpr); el.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); paint();
    };
    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(now - last, 80)); last = now;      // a long pause (hidden tab) must not skip the story; the first rAF timestamp can be older than `last`, which made the clock negative and stopped the loop
      clock = (clock + dt) % SCENE_MS; paint();
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (reduce || raf || !onScreen || document.hidden) return; last = performance.now(); raf = requestAnimationFrame(tick); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen ? start() : stop(); }); io.observe(el);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', vis);
    size(); start();
    return () => { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps
}


function HeroStage() {
  const { t } = useLang();
  const cv = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);
  useScene(cv, setPhase);

  return (
    <div className="lp-stage" data-p={phase}>
      <div className="lp-chart" role="img" aria-label={t("ตัวอย่างจำลอง: กราฟแท่งเทียนเคลื่อนที่ในกรอบแคบ แล้วทะลุแนวต้านขึ้นเป็นเทรนด์ AI ยืนยัน และเทเลแกรมส่งแผนซื้อให้กดสั่ง","Simulated demo: candles move in a tight range, break resistance into an uptrend, AI confirms, and Telegram sends a buy plan to tap.")}>
        <div className="lp-chart-head">
          <b>XAUUSD</b><span className="mute">H1</span>
          <span className="lp-tag lp-regime"><i className="side">{t("ไซด์เวย์","Sideways")}</i><i className="up">{t("เทรนขึ้น","Uptrend")}</i></span>
          <span className="lp-tag lp-ai"><i className="lp-orb" /><i className="think">{t("AI กำลังวิเคราะห์","AI analyzing")}</i><i className="done">{t("AI: เทรนขึ้น 86% → Trend Follow","AI: uptrend 86% → Trend Follow")}</i></span>
        </div>
        <canvas ref={cv} className="lp-canvas" />
      </div>

      <div className="lp-chat" aria-hidden="true">
        <div className="lp-chat-head">
          <span className="lp-tg"><Icon d={PLANE} size={18} /></span>
          <div><b>SR Breakout Bot</b><span>{t("บอท","Bot")}</span></div>
        </div>
        <div className="lp-chat-body">
          <div className="lp-msg lp-wait">{t("รอสัญญาณจาก EA…","Waiting for signal from EA…")}</div>
          <div className="lp-msg lp-m1">🔄 <b>{t("สภาพตลาดเปลี่ยน","Market regime changed")}</b><br />{t("XAUUSD H1: ไซด์เวย์ → ","XAUUSD H1: sideways → ")}<b>{t("เทรนขึ้น","Uptrend")}</b><br />{t("AI มั่นใจ 86%","AI confidence 86%")}</div>
          <div className="lp-msg lp-m2">
            🎯 <b>XAUUSD H1</b>{t(" · ราคา "," · price ")}<b>2,652.40</b><br />
            {t("แนวรับ","Support")} 2,646.80 · SL 2,646.10<br />
            <div className="lp-btns">
              <span>🟢 BUY TP1 · 1:1.0</span><span className="tp2">🟢 BUY TP2 · 1:2.0</span><span>🟢 BUY TP3 · 1:3.0</span>
            </div>
          </div>
          <div className="lp-msg lp-m3">✅ <b>{t("เปิดออเดอร์สำเร็จ","Order opened")}</b><br />BUY XAUUSD 0.01 lot<br />SL 2,646.10 · TP 2,665.00</div>
        </div>
      </div>
    </div>
  );
}

// Sample (simulated) figures for the ticker and the panels. Not live market data; the page says so under the panels.
const TICKER = [
  { s: 'XAUUSD', p: '2,418.50', c: '+12.30 (+0.51%)', up: true },
  { s: 'BTCUSD', p: '107,850.20', c: '+1,245.30 (+1.17%)', up: true },
  { s: 'EURUSD', p: '1.1635', c: '+0.0031 (+0.27%)', up: true },
  { s: 'USDJPY', p: '154.72', c: '−0.18 (−0.12%)', up: false },
];
const SIGNALS = [
  { side: 'BUY', sym: 'XAUUSD', price: '2,418.50', time: '10:32' },
  { side: 'SELL', sym: 'EURUSD', price: '1.1635', time: '10:28' },
  { side: 'BUY', sym: 'GBPUSD', price: '1.3330', time: '10:25' },
  { side: 'SELL', sym: 'USDJPY', price: '154.72', time: '10:20' },
  { side: 'BUY', sym: 'BTCUSD', price: '107,835', time: '10:15' },
];
const CALENDAR = [
  { time: '14:30', cur: 'USD', ev: 'Core Retail Sales m/m', imp: 'High' },
  { time: '15:00', cur: 'USD', ev: 'Fed Chair Powell Speaks', imp: 'High' },
  { time: '17:00', cur: 'EUR', ev: 'ECB President Lagarde Speaks', imp: 'Med' },
  { time: '19:30', cur: 'USD', ev: 'Crude Oil Inventories', imp: 'Med' },
  { time: '20:00', cur: 'USD', ev: 'FOMC Member Daly Speaks', imp: 'Low' },
];

function Logo({ size = 38 }: { size?: number }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size * 1.2} height={size} viewBox="0 0 48 40" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5AA2FF" /><stop offset="1" stopColor="#1647D8" /></linearGradient></defs>
      <rect x="3" y="24" width="9" height="13" rx="2.2" fill={`url(#${id})`} /><rect x="15" y="17" width="9" height="20" rx="2.2" fill={`url(#${id})`} /><rect x="27" y="9" width="9" height="28" rx="2.2" fill={`url(#${id})`} />
      <path d="M3 17 17 8l8 6L43 3" fill="none" stroke="#3B86FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M35 2.5h8.5V11" fill="none" stroke="#3B86FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// small round market icons for the ticker
function Coin({ s }: { s: string }) {
  if (s === 'XAUUSD') return <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><path d="M3 31 8 21h15l5 10z" fill="#F5B301" /><path d="M12 21 16 12h13l4 9z" fill="#FFD54A" /><path d="M21 31 26 21h12l-3 10z" fill="#E39B00" /></svg>;
  if (s === 'BTCUSD') return <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#F7931A" /><text x="20" y="27" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff" fontFamily="sans-serif">₿</text></svg>;
  if (s === 'EURUSD') return <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#1D3F9E" />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={20 + 10 * Math.sin((i * Math.PI) / 6)} cy={20 - 10 * Math.cos((i * Math.PI) / 6)} r="1.7" fill="#FFD43B" />)}</svg>;
  return <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><defs><clipPath id="fx-us"><circle cx="20" cy="20" r="18" /></clipPath></defs><g clipPath="url(#fx-us)"><rect width="40" height="40" fill="#fff" />{[0, 1, 2, 3].map((i) => <rect key={i} x="0" y={2 + i * 10} width="40" height="5" fill="#D8343F" />)}<rect width="19" height="21" fill="#2347A8" /></g></svg>;
}

// the hero console: the simulated scene on a dark card, with the regime, the AI verdict and the Telegram plan following the scene's clock
function Console() {
  const { t } = useLang();
  const cv = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);
  useScene(cv, setPhase, true);
  return (
    <figure className="fx-console" data-p={phase}>
      <div className="fx-con-card" role="img" aria-label={t("ตัวอย่างจำลอง: กราฟทองคำแท่งเทียน AI อ่านสภาพตลาด แล้วเสนอแผนซื้อ", "Simulated demo: a gold candle chart, the AI reads the regime, then proposes a buy plan")}>
        <div className="fx-con-head">
          <span className="fx-sym"><b>XAUUSD</b><i>H1</i></span>
          <span className="fx-px"><em>2,418.50</em><i>+12.30 (+0.51%)</i></span>
        </div>
        <div className="fx-con-chips">
          <span className={'fx-pill ' + (phase >= 1 ? 'up' : 'side')}>{phase >= 1 ? t("เทรนขึ้น", "Uptrend") : t("ไซด์เวย์", "Sideways")}</span>
          <span className={'fx-pill ai' + (phase >= 2 ? ' on' : '')}>{phase === 2 ? t("AI กำลังวิเคราะห์", "AI analyzing") : t("AI: เทรนขึ้น 86% → Trend Follow", "AI: uptrend 86% → Trend Follow")}</span>
        </div>
        <canvas ref={cv} className="fx-canvas" />
        <div className="fx-plan" aria-hidden="true">
          {phase < 3 && <span className="mute">{t("รอสัญญาณจาก EA…", "Waiting for signal from EA…")}</span>}
          {phase === 3 && <span><b className="up">BUY XAUUSD</b> · SL · TP1 1:1.0 · TP2 1:2.0 · TP3 1:3.0</span>}
          {phase >= 4 && <span><Icon d={P.check} size={15} /> <b>{t("เปิดออเดอร์สำเร็จ", "Order opened")}</b> · BUY XAUUSD 0.01 lot</span>}
        </div>
      </div>
      <figcaption>{t("ภาพตัวอย่างจำลอง ไม่ใช่ข้อมูลตลาดจริง", "Simulated illustration, not real market data")}</figcaption>
    </figure>
  );
}

type NavItem = { k: string; label: string; icon: string; href?: string; ext?: boolean; items?: [string, string][] };

export default function Landing({ themeBtn, children, register, onLogin, loginErr }: { themeBtn: ReactNode; children: ReactNode; register?: ReactNode; onLogin?: (pw: string) => Promise<void> | void; loginErr?: string }) {
  const { t } = useLang();
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(location.origin), []);

  // scroll-reveal: elements with .rv fade and rise in when they enter the viewport
  useEffect(() => {
    document.documentElement.classList.add('js');
    const els = Array.from(document.querySelectorAll('.rv'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // top bar: dropdowns, mobile menu, and which section is on screen
  const [open, setOpen] = useState('');
  const [burger, setBurger] = useState(false);
  const [spy, setSpy] = useState('home');
  const navRef = useRef<HTMLElement>(null);
  const close = () => { setOpen(''); setBurger(false); };

  // login / sign-up are hidden until a button is pressed: any link to #login (top bar, footer, "view all") opens this dialog
  const [dlg, setDlg] = useState<'' | 'login' | 'register'>('');
  const dlgRef = useRef<HTMLDivElement>(null);
  const openDlg = (tab: 'login' | 'register') => { setOpen(''); setBurger(false); setDlg(tab); };
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#login"]');
      if (a) { e.preventDefault(); openDlg('login'); }
    };
    document.addEventListener('click', onClick);
    if (location.hash === '#login') setDlg('login');
    return () => document.removeEventListener('click', onClick);
  }, []);
  useEffect(() => {
    if (!dlg) return;
    const opener = document.activeElement as HTMLElement | null;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setDlg(''); return; }
      if (e.key !== 'Tab' || !dlgRef.current) return;       // keep Tab inside the dialog
      const f = Array.from(dlgRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), a[href], [tabindex="0"]')).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = old; opener?.focus?.(); };
  }, [!!dlg]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { // put the cursor in the first field of the tab that is showing
    if (!dlg) return;
    const id = requestAnimationFrame(() => dlgRef.current?.querySelector<HTMLElement>('[role="tabpanel"]:not([hidden]) input')?.focus());
    return () => cancelAnimationFrame(id);
  }, [dlg]);
  useEffect(() => {
    const away = (e: MouseEvent) => { if (!navRef.current?.contains(e.target as Node)) setOpen(''); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(''); setBurger(false); } };
    document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const map: Record<string, string> = { top: 'home', platform: 'platform', signals: 'signals', telegram: 'signals', 'demo-sec': 'signals', login: 'member', desk: 'news', how: 'platform', 'safe-sec': 'platform', 'get-started': 'ea', contact: '' };
    const els = Object.keys(map).map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setSpy(map[e.target.id] ?? ''); }), { rootMargin: '-35% 0px -60% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const NAV: NavItem[] = [
    { k: 'home', label: t("หน้าแรก", "Home"), icon: P.home, href: '#top' },
    { k: 'platform', label: t("แพลตฟอร์ม", "Platform"), icon: P.grid, items: [[t("AI วิเคราะห์และเลือกกลยุทธ์", "AI analysis & strategy"), '#how'], [t("กราฟสด ถาม AI ข่าว", "Live chart, AI Q&A, news"), '#desk'], [t("ควบคุมความเสี่ยง", "Risk control"), '#safe-sec']] },
    { k: 'signals', label: t("สัญญาณ AI", "AI Signals"), icon: P.wave, items: [[t("สัญญาณล่าสุด (ตัวอย่าง)", "Latest signals (sample)"), '#signals'], [t("ดูการทำงานแบบจำลอง", "See it in action"), '#demo-sec']] },
    { k: 'ea', label: 'MT5 EA', icon: P.chip, items: [[t("ดาวน์โหลด EA", "Download EA"), EA_URL], [t("วิธีติดตั้ง", "Install guide"), '#get-started']] },
    { k: 'telegram', label: 'Telegram', icon: PLANE, href: TG_URL, ext: true },
    { k: 'news', label: t("ข่าวตลาด", "Market News"), icon: P.news, href: '#desk' },
    { k: 'member', label: t("สมาชิก", "Member"), icon: P.user, href: '#login' },
  ];

  const steps = [
    { t: t("EA สแกนทุกคู่เงิน","EA scans every pair"), d: t("ทุกคู่ในตะกร้าถูกวัด ADX, ATR, EMA และกรอบราคา แล้วโหวตว่าเป็นเทรนขึ้น เทรนลง ไซด์เวย์ หรือผันผวน","Every pair in your basket is measured by ADX, ATR, EMA and price range, then voted as uptrend, downtrend, sideways or volatile"), icon: 'M4 20V10M10 20V4M16 20v-7M22 20V8' },
    { t: t("AI วิเคราะห์และเลือกกลยุทธ์","AI analyzes and picks a strategy"), d: t("คู่ที่คุณเลือกถูกส่งให้ AI ในคำขอเดียว ได้ผลจำแนกสภาพตลาด เหตุผลสั้น ๆ และกลยุทธ์ที่เข้ากับสภาพนั้น (ตั้งได้ว่าสภาพไหนใช้กลยุทธ์ใด)","Your selected pairs go to the AI in a single request. You get the market regime, a short rationale and a matching strategy (you can set which strategy each regime uses)"), icon: 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1' },
    { t: t("กดสั่งในเทเลแกรม","Tap to order in Telegram"), d: t("เลือกคู่ ดูแนวรับต้านกับ SL และ TP1–3 พร้อม RR ของแต่ละระดับ กดยืนยันแล้ว EA เปิดไม้ให้","Pick a pair, review support/resistance, SL and TP1–3 with each level's RR, confirm, and the EA opens the trade"), icon: PLANE },
  ];
  const points = [
    [t("แยกไม้ออโต้กับไม้ที่กดเอง","Auto trades and manual trades kept apart"), t("ไม้ที่สั่งจากเทเลแกรมใช้ Magic Number คนละชุดกับไม้ออโต้ กริดและ Recovery จึงไม่แตะไม้ที่คุณกดเอง","Trades placed from Telegram use a different Magic Number from auto trades, so grid and Recovery never touch the ones you open yourself")],
    [t("หยุดก่อนชนกฎของ Prop Firm","Stops before breaking prop firm rules"), t("ชน Daily Loss หรือ Max Drawdown แล้ว EA หยุดเปิดไม้ใหม่ ทั้งไม้ออโต้และไม้จากเทเลแกรม และกำหนดเพดาน lot ต่อไม้ได้","When Daily Loss or Max Drawdown is hit, the EA stops opening new trades, both auto and Telegram, and you can cap lot size per trade")],
    [t("หลายบัญชีในเว็บเดียว","Multiple accounts on one site"), t("ผู้ดูแลออกรหัสผ่านและ EA key แยกรายบัญชี สมาชิกใช้ API key ของ AI ของตัวเอง ไม่ปนกัน","The admin issues passwords and EA keys per account; members use their own AI API keys, never mixed")],
    [t("พักระบบได้ทุกเมื่อ","Pause anytime"), t("กดหยุดส่งคำสั่งทั้งหมดจากหน้าเว็บหรือเทเลแกรมได้ทันที ไม้ที่เปิดอยู่ยังเป็นของคุณ","Stop all orders from the web or Telegram instantly. Open trades stay yours")],
  ];

  const year = new Date().getFullYear();
  void year;

  return (
    <div className="fx" id="top">
      <a className="fx-skip" href="#main">{t("ข้ามไปเนื้อหา", "Skip to content")}</a>
      <header className={'fx-nav' + (burger ? ' open' : '')} ref={navRef}>
        <div className="fx-wrap fx-nav-in">
          <a className="fx-brand" href="#top" onClick={close} aria-label="Pichai Fintech · MT5 Signal Hub"><Logo /><span><b>Pichai Fintech</b><small>MT5 Signal Hub</small></span></a>
          <nav className="fx-links" aria-label={t("เมนูหลัก", "Main")}>
            {NAV.map((n) => n.items ? (
              <div key={n.k} className={'fx-dd' + (open === n.k ? ' open' : '')}>
                <button type="button" className={'fx-link' + (spy === n.k ? ' on' : '')} aria-expanded={open === n.k} aria-haspopup="true" onClick={() => setOpen(open === n.k ? '' : n.k)}>
                  <Icon d={n.icon} size={18} />{n.label}<Icon d={P.caret} size={14} />
                </button>
                <div className="fx-dd-menu">{n.items.map(([l, h]) => <a key={l} href={h} onClick={close} {...(h.startsWith('#') ? {} : { rel: 'noopener' })}>{l}</a>)}</div>
              </div>
            ) : (
              <a key={n.k} className={'fx-link' + (n.k === 'telegram' ? ' tg' : '') + (spy === n.k ? ' on' : '')} href={n.href} onClick={close} {...(n.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <Icon d={n.icon} size={18} fill={n.k === 'telegram'} />{n.label}
              </a>
            ))}
          </nav>
          <div className="fx-tools">
            <LangBtn />{themeBtn}
            <a className="btn lp-line-btn fx-line" href={LINE_URL} target="_blank" rel="noopener noreferrer">{t("ติดต่อเรา", "Contact us")}</a>
            <a className="fx-login" href="#login" onClick={close}><Icon d={P.user} size={17} />{t("เข้าสู่ระบบ / สมัคร", "Login / Sign Up")}</a>
            <button type="button" className="fx-burger" aria-label={burger ? t("ปิดเมนู", "Close menu") : t("เปิดเมนู", "Open menu")} aria-expanded={burger} onClick={() => setBurger((v) => !v)}><Icon d={burger ? P.close : P.menu} size={22} /></button>
          </div>
        </div>
      </header>

      <main className="fx-wrap fx-main" id="main">
        <section className="fx-hero" aria-labelledby="hero-h">
          <div className="fx-copy">
            <h1 id="hero-h" className="fx-h1">Pichai Fintech<span>AI Trading Intelligence Platform</span></h1>
            <p className="fx-tag"><span>{t("เทรดฉลาดขึ้น", "Smarter Trading")}</span><i aria-hidden="true" /><span>{t("ประสิทธิภาพสูงขึ้น", "Higher Performance")}</span><i aria-hidden="true" /><span>{t("กำไรมากขึ้น", "Greater Profit")}</span></p>
            <p className="fx-lead">{t("AI อ่านว่าแต่ละคู่เงินกำลังเทรนขึ้น เทรนลง หรือไซด์เวย์ แล้วเลือกกลยุทธ์ที่รองรับ เซิร์ฟเวอร์ตรวจเงื่อนไขของกลยุทธ์ก่อนทุกครั้ง AI ไม่ได้สั่งเทรนเอง คุณกดสั่งพร้อมแผน SL/TP/RR ได้จากเทเลแกรม", "AI reads whether each pair is trending up, down or sideways, then picks a supported strategy. The server checks the strategy's conditions every time. The AI never trades on its own: you tap to order, with an SL/TP/RR plan, from Telegram.")}</p>
            <div className="fx-ctas">
              <a className="fx-cta pri" href={EA_URL} rel="noopener"><Icon d={P.down} size={20} />{t("เริ่มเทรดเลย (ดาวน์โหลด EA)", "Start Trading Now")}</a>
              <a className="fx-cta alt" href="#how"><Icon d={P.play} size={20} fill />{t("ดูเพิ่มเติม", "Learn More")}</a>
            </div>
            <p className="fx-fine">{t("สำหรับ MetaTrader 5 · เชื่อมกับเว็บด้วยรหัสจากผู้ดูแล", "For MetaTrader 5 · connect to the site with a code from your admin")}</p>
          </div>
          <Console />
        </section>

        <section className="fx-ticker" aria-label={t("ตัวอย่างราคา (จำลอง)", "Sample prices (simulated)")}>
          {TICKER.map((x) => (
            <div key={x.s} className="fx-tk"><Coin s={x.s} /><div><b>{x.s}</b><span className="px">{x.p}</span><em className={x.up ? 'up' : 'dn'}>{x.c}</em></div></div>
          ))}
        </section>

        <section className="fx-bento" id="platform" aria-label={t("ฟีเจอร์", "Features")}>
          <a className="fx-tile t-ai rv" href="#demo-sec">
            <span className="fx-ic"><Icon d={P.bars} size={26} /></span>
            <h2>AI Analysis</h2>
            <p>{t("วิเคราะห์หลายรูปแบบ ตัดสินใจอย่างชาญฉลาด", "Multi-pattern analysis, smart decisions")}</p>
            <div className="fx-regimes" aria-hidden="true">
              {[[t("ไซด์เวย์", "Sideways"), 38], [t("เทรนขึ้น", "Uptrend"), 86], [t("เทรนลง", "Downtrend"), 22], [t("ผันผวน", "Volatile"), 14]].map(([n, v]) => (
                <div key={String(n)} className="fx-rg"><span>{n}</span><i><b style={{ width: `${v}%` }} /></i></div>
              ))}
            </div>
            <span className="fx-go"><Icon d={P.arrow} size={16} /></span>
          </a>
          <a className="fx-tile t-ea rv" href="#get-started" style={{ transitionDelay: '60ms' }}>
            <span className="fx-ic"><Icon d={P.robot} size={26} /></span>
            <h2>MT5 EA</h2>
            <p>{t("เทรดอัตโนมัติ 24/7 พร้อมบริหารความเสี่ยง", "Auto trade 24/7 with risk management")}</p>
            <span className="fx-go"><Icon d={P.arrow} size={16} /></span>
          </a>
          <a className="fx-tile t-tg rv" href="#telegram" style={{ transitionDelay: '120ms' }}>
            <span className="fx-ic"><Icon d={PLANE} size={26} fill /></span>
            <h2>Telegram Control</h2>
            <p>{t("รับสัญญาณและควบคุมการเทรด", "Receive signals, control trading")}</p>
            <span className="fx-go"><Icon d={P.arrow} size={16} /></span>
          </a>
          <a className="fx-tile t-ma rv" href="#desk" style={{ transitionDelay: '60ms' }}>
            <span className="fx-ic"><Icon d={P.layers} size={26} /></span>
            <h2>Multi-Asset</h2>
            <p>{t("Forex / ทอง / คริปโต / ดัชนี", "Forex / Gold / Crypto / Indices")}</p>
            <span className="fx-go"><Icon d={P.arrow} size={16} /></span>
          </a>
          <a className="fx-tile t-nw rv" href="#desk" style={{ transitionDelay: '120ms' }}>
            <span className="fx-ic"><Icon d={P.news} size={26} /></span>
            <h2>Market News</h2>
            <p>{t("ปฏิทินเศรษฐกิจและวิเคราะห์ตลาด", "Economic calendar, market analysis")}</p>
            <span className="fx-go"><Icon d={P.arrow} size={16} /></span>
          </a>
          <a className="fx-tile t-rk rv" href="#safe-sec" style={{ transitionDelay: '60ms' }}>
            <span className="fx-ic"><Icon d={P.shield} size={26} /></span>
            <div><h2>Risk Management</h2><p>{t("ตั้งลิมิตขาดทุนรายวัน ปกป้องเงินทุน", "Set daily loss limit, protect capital")}</p></div>
            <span className="fx-go"><Icon d={P.arrow} size={16} /></span>
          </a>
        </section>

        <section className="fx-desk" id="signals" aria-label={t("สัญญาณ ปฏิทินเศรษฐกิจ และเทเลแกรม", "Signals, economic calendar and Telegram")}>
          <div className="fx-panel rv">
            <div className="fx-ph"><h2>{t("สัญญาณล่าสุด", "Latest Signals")}</h2><span className="fx-sample">{t("ตัวอย่าง", "Sample")}</span><a href="#login">{t("ดูทั้งหมด", "View All")} <Icon d={P.arrow} size={14} /></a></div>
            <div className="tblwrap"><table className="fx-tbl">
              <thead><tr><th>{t("สัญญาณ", "Signal")}</th><th>{t("สัญลักษณ์", "Symbol")}</th><th>{t("ทิศทาง", "Direction")}</th><th>{t("ราคา", "Price")}</th><th>{t("เวลา", "Time")}</th></tr></thead>
              <tbody>{SIGNALS.map((x) => (
                <tr key={x.sym}><td className={x.side === 'BUY' ? 'up' : 'dn'}><b>{x.side}</b></td><td>{x.sym}</td><td className={x.side === 'BUY' ? 'up' : 'dn'}>{x.side === 'BUY' ? '▲' : '▼'}</td><td>{x.price}</td><td>{x.time}</td></tr>
              ))}</tbody>
            </table></div>
          </div>

          <div className="fx-panel rv" style={{ transitionDelay: '80ms' }}>
            <div className="fx-ph"><h2>{t("ปฏิทินเศรษฐกิจ", "Economic Calendar")}</h2><span className="fx-sample">{t("ตัวอย่าง", "Sample")}</span><a href="#desk">{t("ดูทั้งหมด", "View All")} <Icon d={P.arrow} size={14} /></a></div>
            <div className="tblwrap"><table className="fx-tbl">
              <thead><tr><th>{t("เวลา", "Time")}</th><th>{t("สกุลเงิน", "Currency")}</th><th>{t("เหตุการณ์", "Event")}</th><th>{t("ผลกระทบ", "Impact")}</th></tr></thead>
              <tbody>{CALENDAR.map((x) => (
                <tr key={x.ev}><td>{x.time}</td><td><i className="fx-cur">{x.cur}</i></td><td className="fx-ev">{x.ev}</td><td><span className={`fx-imp ${x.imp.toLowerCase()}`}>{x.imp}</span></td></tr>
              ))}</tbody>
            </table></div>
          </div>

          <div className="fx-panel fx-tgp rv" id="telegram" style={{ transitionDelay: '160ms' }}>
            <div className="fx-ph"><h2><Icon d={PLANE} size={18} fill /> {t("ควบคุมการเทรดผ่านเทเลแกรม", "Telegram Trade Control")}</h2><span className="fx-sample">{t("ตัวอย่าง", "Sample")}</span></div>
            <div className="fx-tg-body">
              <div className="fx-tg-ok"><Icon d={P.check} size={14} /> {t("เชื่อมต่อแล้ว", "Connected")}</div>
              <div className="fx-tg-order"><b>BUY XAUUSD</b><span>Lot: 0.01 | SL: 2,406.00 | TP: 2,442.00</span></div>
              <a className="fx-cta tg" href={TG_URL} target="_blank" rel="noopener noreferrer"><Icon d={PLANE} size={18} fill />{t("เปิดบอทเทเลแกรม", "Open Telegram bot")}</a>
            </div>
          </div>
          <p className="mute fx-note">{t("ราคา สัญญาณ และข้อความในแผงนี้เป็นตัวอย่างจำลอง ไม่ใช่ข้อมูลตลาดจริง", "Prices, signals and messages in these panels are simulated examples, not real market data.")}</p>
        </section>

        <section className="fx-sec fx-member" id="login" aria-label={t("สมาชิก", "Member")}>
          <h2 className="fx-h2 rv">{t("สมาชิก: เข้าสู่ระบบ / สมัครใช้งาน", "Member: log in / sign up")}</h2>
          <div className="fx-member-cta">
            <p className="mute">{t("สมาชิกเข้า Dashboard เพื่อดูกราฟ สั่งงาน และถาม AI กดปุ่มด้านล่างเพื่อเข้าสู่ระบบหรือสมัครสมาชิก", "Members open the Dashboard to watch charts, place orders and ask the AI. Press a button to log in or sign up.")}</p>
            <div className="row">
              <button className="btn main" onClick={() => openDlg('login')}>{t("เข้าสู่ระบบ", "Log in")}</button>
              <button className="btn" onClick={() => openDlg('register')}>{t("สมัครสมาชิก", "Sign up")}</button>
            </div>
          </div>
        </section>

        {dlg && (
          <div className="fx-dlg-ov" onMouseDown={(e) => { if (e.target === e.currentTarget) setDlg(''); }}>
            <div className="fx-dlg" role="dialog" aria-modal="true" aria-label={t("เข้าสู่ระบบ / สมัครสมาชิก", "Log in / Sign up")} ref={dlgRef}>
              <button className="fx-dlg-x" onClick={() => setDlg('')} aria-label={t("ปิด", "Close")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
              <div className="fx-dlg-tabs" role="tablist" aria-label={t("เข้าสู่ระบบหรือสมัครสมาชิก", "Log in or sign up")}
                   onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setDlg(dlg === 'login' ? 'register' : 'login'); } }}>
                <button role="tab" id="dlg-tab-login" aria-selected={dlg === 'login'} aria-controls="dlg-pan-login" tabIndex={dlg === 'login' ? 0 : -1} className={dlg === 'login' ? 'on' : ''} onClick={() => setDlg('login')}>{t("เข้าสู่ระบบ", "Log in")}</button>
                <button role="tab" id="dlg-tab-reg" aria-selected={dlg === 'register'} aria-controls="dlg-pan-reg" tabIndex={dlg === 'register' ? 0 : -1} className={dlg === 'register' ? 'on' : ''} onClick={() => setDlg('register')}>{t("สมัครสมาชิก", "Sign up")}</button>
              </div>
              <div role="tabpanel" id="dlg-pan-login" aria-labelledby="dlg-tab-login" hidden={dlg !== 'login'}>{children}</div>
              <div role="tabpanel" id="dlg-pan-reg" aria-labelledby="dlg-tab-reg" hidden={dlg !== 'register'}>{register}</div>
            </div>
          </div>
        )}

        <section className="fx-sec" id="desk" aria-labelledby="desk-h">
          <h2 id="desk-h" className="fx-h2 rv">{t("กราฟสด ถาม AI และข่าวออนไลน์ ในหน้าเดียว", "Live chart, AI Q&A and online news in one place")}</h2>
          <MarketDesk pw="" hasKey={false} onLogin={onLogin} loginErr={loginErr} />
        </section>

        <section className="fx-sec" id="demo-sec" aria-labelledby="demo">
          <h2 id="demo" className="fx-h2 rv">{t("ดูการทำงานจริงแบบจำลอง", "See it in action (simulated)")}</h2>
          <HeroStage />
          <div className="mute lp-note">{t("ภาพตัวอย่างจำลอง ราคาและข้อความไม่ใช่ข้อมูลตลาดจริง", "Simulated demo. Prices and messages are not real market data.")}</div>
        </section>

        <section className="fx-sec" id="how" aria-labelledby="how-h">
          <h2 id="how-h" className="fx-h2 rv">{t("จากกราฟถึงออเดอร์ ใน 3 ขั้น", "From chart to order in 3 steps")}</h2>
          <ol className="lp-steps">
            {steps.map((s, i) => (
              <li key={s.t} className="rv" style={{ transitionDelay: `${i * 120}ms` }}>
                <span className="lp-step-ic"><Icon d={s.icon} fill={s.icon === PLANE} /><em>{i + 1}</em></span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="fx-sec lp-split" id="safe-sec" aria-labelledby="safe">
          <div>
            <h2 id="safe" className="fx-h2 rv">{t("ควบคุมความเสี่ยงได้ในตัว", "Built-in risk control")}</h2>
            <div className="lp-ai-row rv">
              <div className="orb-wrap idle lp-mini-orb" aria-hidden="true"><div className="orb-glow" /><div className="orb-core" /></div>
              <p className="mute">{t("AI ช่วยอ่านสภาพตลาด แต่ไม่ได้สั่งเทรนเอง ทุกออเดอร์ผ่านด่านตรวจของ EA ก่อนเปิดเสมอ", "The AI helps read the market but never trades on its own. Every order passes the EA's checks before it opens.")}</p>
            </div>
          </div>
          <ul className="lp-points">
            {points.map(([h, d], i) => <li key={h} className="rv" style={{ transitionDelay: `${i * 100}ms` }}><h3>{h}</h3><p>{d}</p></li>)}
          </ul>
        </section>

        <section className="fx-sec lp-get" id="get-started" aria-labelledby="get">
          <div className="lp-dl rv">
            <h2 id="get" className="fx-h2">{t("เริ่มใช้งาน", "Get started")}</h2>
            <a className="fx-cta pri" href={EA_URL} rel="noopener"><Icon d={P.down} size={20} />{t("ดาวน์โหลด EA", "Download EA")}</a>
            <a className="fx-cta tg" href={TG_URL} target="_blank" rel="noopener noreferrer"><Icon d={PLANE} size={20} fill />{t("เปิดบอทเทเลแกรม", "Open Telegram bot")}</a>
            <a className="mute" href={EA_VIEW} target="_blank" rel="noopener noreferrer">{t("ดาวน์โหลดไม่ได้? เปิดไฟล์บน Google Drive", "Can't download? Open the file on Google Drive")}</a>
            <ol className="lp-install">
              <li>{t("วางไฟล์ลงในโฟลเดอร์ ", "Place the file in the folder ")}<code>MQL5/Experts</code>{t(" แล้วคอมไพล์ใน MetaEditor", " and compile it in MetaEditor")}</li>
              <li>{t("ใน MT5 ไปที่ Tools › Options › Expert Advisors เลือก Allow WebRequest แล้วเพิ่ม https://docs.google.com และ", "In MT5 go to Tools › Options › Expert Advisors, tick Allow WebRequest and add ")}<code>{origin || t("ลิงก์เว็บนี้", "this site's link")}</code></li>
              <li>{t("ใส่ ", "Set ")}<code>Hub_Url</code>{t(" เป็นลิงก์เดียวกัน และ ", " to the same link, and ")}<code>Hub_EAKey</code>{t(" ตามที่ผู้ดูแลออกให้", " as issued by your admin")}</li>
            </ol>
          </div>
        </section>

        <section className="fx-sec lp-contact rv" id="contact" aria-labelledby="contact-h">
          <img className="lp-promo-img" src="/mts-capital-futures.jpg" alt="MTS Capital เทรด Futures อย่างมั่นใจ มีใบอนุญาตจาก กลต. Meta Trader 5" width={494} height={619} loading="lazy" decoding="async" />
          <div className="lp-contact-txt">
            <h2 id="contact-h" className="fx-h2">{t("ติดต่อเรา", "Contact us")}</h2>
            <p className="mute">{t("มีคำถามหรืออยากสมัครใช้งาน ทักไลน์ OA ได้เลย", "Questions or want to sign up? Message us on LINE OA.")}</p>
            <a className="fx-cta line" href={LINE_URL} target="_blank" rel="noopener noreferrer"><Icon d={LINE_ICON} size={20} />{t("ติดต่อเรา ผ่าน LINE OA", "Contact us on LINE OA")}</a>
          </div>
        </section>
      </main>

      <footer className="fx-foot">
        <div className="fx-wrap">
          <div className="fx-foot-row">
            <a className="fx-brand" href="#top" aria-label="Pichai Fintech · MT5 Signal Hub"><Logo size={34} /><span><b>Pichai Fintech</b><small>MT5 Signal Hub</small></span></a>
            <nav className="fx-foot-nav" aria-label={t("ลิงก์ท้ายหน้า", "Footer")}>
              <a href="#top">{t("หน้าแรก", "Home")}</a><a href="#platform">{t("แพลตฟอร์ม", "Platform")}</a><a href="#signals">{t("สัญญาณ AI", "AI Signals")}</a><a href="#get-started">MT5 EA</a>
              <a href={TG_URL} target="_blank" rel="noopener noreferrer">Telegram</a><a href="#desk">{t("ข่าวตลาด", "Market News")}</a><a href="#login">{t("สมาชิก", "Member")}</a><a href="#contact">{t("ติดต่อ", "Contact")}</a>
            </nav>
            <div className="fx-soc">
              {YT_URL && <a className="yt" href={YT_URL} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon d={P.yt} size={20} fill /></a>}
              {FB_URL && <a className="fb" href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon d={P.fb} size={20} fill /></a>}
              <a className="ln" href={LINE_URL} target="_blank" rel="noopener noreferrer" aria-label="LINE"><Icon d={LINE_ICON} size={20} fill /></a>
              <a className="tg" href={TG_URL} target="_blank" rel="noopener noreferrer" aria-label="Telegram"><Icon d={PLANE} size={20} fill /></a>
            </div>
          </div>
          <p className="fx-risk">{t("การเทรดมีความเสี่ยง ผลในอดีตและภาพตัวอย่างไม่รับประกันผลในอนาคต ควรทดสอบกับบัญชีทดลองก่อนใช้เงินจริง", "Trading involves risk. Past results and demo visuals do not guarantee future results. Test on a demo account before using real money.")}</p>
        </div>
      </footer>
    </div>
  );
}
