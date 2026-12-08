'use client';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/i18n';

const LINK = 'https://my.wemastertrade.com/register?ref=060751';
const SEEN = 'promoSeen';   // sessionStorage flag: the popup shows once per login (cleared on logout)

// Promotion popup shown on the dashboard right after login. Close button at the top right (also Esc and a click outside);
// clicking the picture opens the registration link in a new tab.
export default function PromoPopup() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try { if (sessionStorage.getItem(SEEN) !== '1') { sessionStorage.setItem(SEEN, '1'); setOpen(true); } } catch { setOpen(true); }
  }, []);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';                 // the page behind does not scroll
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key !== 'Tab' || !boxRef.current) return;        // keep Tab inside the dialog
      const f = Array.from(boxRef.current.querySelectorAll<HTMLElement>('button, a[href]'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = oldOverflow; opener?.focus?.(); };
  }, [open]);

  if (!open) return null;
  const alt = t('โปรโมชัน Pichai Funded: ลงทะเบียนรับพอร์ตฟรี $10,000 เมื่อใช้บริการ AI Trade รายปี (1 ปีขึ้นไป) คลิกเพื่อไปหน้าลงทะเบียน',
                'Pichai Funded promotion: register for a free $10,000 funded account with a 1-year+ AI Trade subscription. Click to open the registration page.');
  return (
    <div className="promo-ov" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="promo-box" role="dialog" aria-modal="true" aria-label={t('โปรโมชัน Pichai Funded', 'Pichai Funded promotion')} ref={boxRef}>
        <a className="promo-link" href={LINK} target="_blank" rel="noopener noreferrer sponsored" title={t('คลิกเพื่อลงทะเบียน', 'Click to register')}
           onClick={() => { setTimeout(() => setOpen(false), 0); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/promo-pichai-funded-1400.jpg" srcSet="/promo-pichai-funded-800.jpg 800w, /promo-pichai-funded-1400.jpg 1400w"
               sizes="(max-width: 900px) 92vw, 880px" width={1400} height={1050} alt={alt} />
        </a>
        <button ref={closeRef} className="promo-x" onClick={() => setOpen(false)} aria-label={t('ปิดป๊อปอัพ', 'Close popup')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  );
}
