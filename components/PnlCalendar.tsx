'use client';
import { useMemo, useState } from 'react';
import { tx, useLang } from '@/lib/i18n';

// [yyyymmdd, closed trades, winners, net profit]
export type PnlDay = [number, number, number, number];

const TH_MON = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const EN_MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const TH_DOW = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'];
const EN_DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const key = (y: number, m: number, d: number) => y * 10000 + (m + 1) * 100 + d;
const money = (v: number) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const short = (v: number) => { const a = Math.abs(v); const s = a >= 10000 ? (a / 1000).toFixed(1) + 'k' : a >= 1000 ? a.toLocaleString('en-US', { maximumFractionDigits: 0 }) : a.toFixed(2); return (v > 0 ? '+' : v < 0 ? '−' : '') + s; };

export default function PnlCalendar({ days, loaded }: { days: PnlDay[]; loaded: boolean }) {
  const { lang } = useLang();
  const now = new Date();
  const [ym, setYm] = useState<[number, number]>([now.getFullYear(), now.getMonth()]);
  const [y, m] = ym;
  const map = useMemo(() => { const o: Record<number, PnlDay> = {}; for (const d of days) o[d[0]] = d; return o; }, [days]);
  const first = (new Date(y, m, 1).getDay() + 6) % 7;        // Monday-first
  const dim = new Date(y, m + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: dim }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);

  let tN = 0, tW = 0, tP = 0, best = 0, worst = 0, win = 0, lose = 0;
  for (let d = 1; d <= dim; d++) {
    const r = map[key(y, m, d)]; if (!r) continue;
    tN += r[1]; tW += r[2]; tP += r[3];
    if (r[3] > 0) win++; else if (r[3] < 0) lose++;
    best = Math.max(best, r[3]); worst = Math.min(worst, r[3]);
  }
  const go = (n: number) => setYm(([yy, mm]) => { const d = new Date(yy, mm + n, 1); return [d.getFullYear(), d.getMonth()]; });
  const todayK = key(now.getFullYear(), now.getMonth(), now.getDate());
  const maxAbs = Math.max(1, ...Array.from({ length: dim }, (_, i) => Math.abs(map[key(y, m, i + 1)]?.[3] ?? 0)));
  const mon = (lang === 'en' ? EN_MON : TH_MON)[m];
  const dow = lang === 'en' ? EN_DOW : TH_DOW;
  const cls = (v: number) => (v > 0 ? 'up' : v < 0 ? 'dn' : '');

  return (
    <section id="sec-pnl" className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2 style={{ margin: 0 }}>{tx('ปฏิทินกำไรขาดทุน')}</h2>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn" onClick={() => go(-1)} aria-label={tx('เดือนก่อน')}>‹</button>
          <b style={{ minWidth: 130, textAlign: 'center' }}>{mon} {lang === 'en' ? y : y + 543}</b>
          <button className="btn" onClick={() => go(1)} aria-label={tx('เดือนถัดไป')}>›</button>
          <button className="btn" onClick={() => setYm([now.getFullYear(), now.getMonth()])}>{tx('วันนี้')}</button>
        </div>
      </div>

      <div className="pnl-sum">
        <div><span className="mute">{tx('กำไรสุทธิเดือนนี้')}</span><b className={'pnl-big ' + cls(tP)}>{money(tP)} $</b></div>
        <div><span className="mute">{tx('ไม้ที่ปิด')}</span><b>{tN}{tN ? ` · ${tx('ชนะ')} ${Math.round((tW / tN) * 100)}%` : ''}</b></div>
        <div><span className="mute">{tx('วันที่กำไร / ขาดทุน')}</span><b><span className="up">{win}</span> / <span className="dn">{lose}</span></b></div>
        <div><span className="mute">{tx('วันที่ดีสุด / แย่สุด')}</span><b><span className="up">{best ? money(best) : '–'}</span> / <span className="dn">{worst ? money(worst) : '–'}</span></b></div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <div className="pnl-grid" role="grid" aria-label={tx('ปฏิทินกำไรขาดทุนรายวัน')}>
          {dow.map((w, i) => <div key={w} className={'pnl-dow' + (i > 4 ? ' we' : '')}>{w}</div>)}
          {cells.map((d, i) => {
            if (!d) return <div key={i} className="pnl-cell empty" />;
            const k = key(y, m, d), r = map[k], p = r?.[3] ?? 0;
            const a = r ? Math.min(0.6, 0.12 + (Math.abs(p) / maxAbs) * 0.48) : 0;
            const bg = r && p !== 0 ? `color-mix(in srgb, var(${p > 0 ? '--up' : '--down'}) ${Math.round(a * 100)}%, transparent)` : undefined;
            return (
              <div key={i} role="gridcell" className={'pnl-cell' + (k === todayK ? ' today' : '')} style={{ background: bg }}
                title={r ? `${d} ${mon}: ${money(p)} $ · ${r[1]} ${tx('ไม้')} (${tx('ชนะ')} ${r[2]} / ${tx('แพ้')} ${r[1] - r[2]})` : undefined}>
                <span className="pnl-d">{d}</span>
                {r ? <><b className={'pnl-v ' + cls(p)}>{short(p)}</b><span className="pnl-n">{r[1]} {tx('ไม้')}</span></> : null}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mute">
        {!loaded ? tx('กำลังโหลด…') : days.length ? tx('นับเฉพาะไม้ที่ปิดแล้ว (รวม swap และค่าคอม) ไม่รวมกำไรลอย · เวลาตามวันของโบรกเกอร์') : tx('ยังไม่มีข้อมูล (ต้องใช้ EA เวอร์ชันใหม่ เปิด AI_ReportPos ไว้ และมีไม้ที่ปิดแล้ว)')}
      </div>
    </section>
  );
}
