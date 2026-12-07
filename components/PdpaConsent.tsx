'use client';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/i18n';

// PDPA consent popup (พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562). The choice is stored in this browser only (localStorage 'pdpa').
// Bump PDPA_VERSION whenever the privacy policy changes materially: everyone is asked again.
// Footer's "ตั้งค่าความเป็นส่วนตัว" button fires the 'pdpa-open' event to reopen it, so consent can be changed or withdrawn at any time.
export const PDPA_VERSION = '2026-11';
type Saved = { v: string; choice: 'accept' | 'necessary'; at: number };

export default function PdpaConsent() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const s: Saved | null = JSON.parse(localStorage.getItem('pdpa') || 'null');
      if (!s || s.v !== PDPA_VERSION) setOpen(true);
    } catch { setOpen(true); }
    const reopen = () => setOpen(true);
    window.addEventListener('pdpa-open', reopen);
    return () => window.removeEventListener('pdpa-open', reopen);
  }, []);

  useEffect(() => { if (open) btn.current?.focus(); }, [open]);

  const save = (choice: Saved['choice']) => {
    try { localStorage.setItem('pdpa', JSON.stringify({ v: PDPA_VERSION, choice, at: Date.now() } satisfies Saved)); } catch {}
    setOpen(false);
  };
  if (!open) return null;

  return (
    <div className="pdpa-back" role="presentation">
      <div className="pdpa card" role="dialog" aria-modal="true" aria-labelledby="pdpa-h" aria-describedby="pdpa-d">
        <h2 id="pdpa-h" className="pdpa-h">{t('ความเป็นส่วนตัวและข้อมูลส่วนบุคคล (PDPA)', 'Privacy & personal data (PDPA)')}</h2>
        <div id="pdpa-d" className="pdpa-body">
          <p>{t(
            'Terravolteco เก็บและใช้ข้อมูลส่วนบุคคลของท่าน เช่น ชื่อ เลขบัญชี MT5 ข้อมูลการใช้งานและข้อมูลการเทรดที่ EA ส่งมา เพื่อให้บริการ ยืนยันตัวตน คิดค่าบริการ และรักษาความปลอดภัยของระบบ ตาม พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562',
            'Terravolteco collects and uses your personal data, such as your name, MT5 account number, usage data and trading data sent by the EA, to provide the service, verify identity, bill, and keep the system secure, in line with Thailand’s Personal Data Protection Act B.E. 2562 (2019).',
          )}</p>
          <p>{t(
            'ท่านมีสิทธิขอเข้าถึง แก้ไข ลบ คัดค้าน หรือถอนความยินยอมได้ทุกเมื่อ อ่านรายละเอียดได้ที่ ',
            'You may request access, correction, deletion, objection or withdraw consent at any time. Details are in our ',
          )}<a href="/privacy" target="_blank" rel="noopener noreferrer">{t('นโยบายความเป็นส่วนตัว', 'Privacy Policy')}</a>.</p>
        </div>
        <div className="pdpa-act">
          <button ref={btn} className="btn main" onClick={() => save('accept')}>{t('ยอมรับ', 'Accept')}</button>
          <button className="btn" onClick={() => save('necessary')}>{t('ใช้เฉพาะที่จำเป็น', 'Necessary only')}</button>
        </div>
      </div>
    </div>
  );
}
