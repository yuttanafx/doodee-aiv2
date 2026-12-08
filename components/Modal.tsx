'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '@/lib/i18n';

// Small accessible dialog used by the landing page (login / sign-up) and the promo popup.
// Esc or a click on the dark backdrop closes it, Tab stays inside, the page behind does not scroll, and focus goes back to the button that opened it.
// Rendered in <body> so no parent (sticky bar, blur, transform) can trap it.
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function Modal({ open, onClose, label, className = '', children }: { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }) {
  const { t } = useLang();
  const box = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // keep the latest onClose without re-running the effect below on every render of the parent (typing in a field re-renders it, which must not reset focus)
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const body = document.body, oldOverflow = body.style.overflow, oldPad = body.style.paddingRight;
    const bar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (bar > 0) body.style.paddingRight = `${bar}px`;   // keep the page from jumping when the scrollbar disappears
    const el = box.current;
    (el?.querySelector<HTMLElement>('input') ?? el?.querySelector<HTMLElement>(FOCUSABLE))?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); closeRef.current(); return; }
      if (e.key !== 'Tab' || !el) return;
      const f = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); body.style.overflow = oldOverflow; body.style.paddingRight = oldPad; prev?.focus?.(); };
  }, [open]);

  if (!open || !mounted) return null;
  return createPortal(
    <div className="mdl-back" onMouseDown={(e) => { if (e.target === e.currentTarget) closeRef.current(); }}>
      <div className={'mdl ' + className} role="dialog" aria-modal="true" aria-label={label} ref={box}>
        <button type="button" className="mdl-x" aria-label={t('ปิด', 'Close')} onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
