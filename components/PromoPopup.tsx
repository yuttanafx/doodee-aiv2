'use client';
import { useEffect, useState } from 'react';
import Modal from '@/components/Modal';
import { useLang } from '@/lib/i18n';

// Promotion popup shown right after a member logs in: close button at the top-right corner, and a click on the picture opens the sign-up page.
// It opens once per login: the flag lives in sessionStorage ("promo-seen") so a page refresh does not bring it back, and logout (page.tsx) clears the flag.
const PROMO_URL = 'https://my.wemastertrade.com/register?ref=060751';
const PROMO_IMG = '/promo-pichai-funded.jpg';

export default function PromoPopup() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem('promo-seen') === '1') return; sessionStorage.setItem('promo-seen', '1'); } catch { /* storage blocked: just show it */ }
    setOpen(true);
  }, []);
  const label = t('โปรโมชัน Pichai Funded: รับพอร์ตฟรี $10,000', 'Pichai Funded promotion: free $10,000 funded account');
  return (
    <Modal open={open} onClose={() => setOpen(false)} label={label} className="mdl-promo">
      <a href={PROMO_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} aria-label={t('ลงทะเบียนรับพอร์ตฟรี (เปิดในแท็บใหม่)', 'Register for the free funded account (opens in a new tab)')}>
        <img src={PROMO_IMG} width={1800} height={1350} decoding="async"
          alt={t('โปรโมชัน Pichai Funded ลงทะเบียนรับพอร์ตฟรี 10,000 ดอลลาร์สหรัฐ เมื่อใช้บริการ AI Trade รายปี 1 ปีขึ้นไป เงื่อนไขเป็นไปตามที่ระบุ', 'Pichai Funded promotion: register for a free 10,000 USD funded account with a 1-year or longer AI Trade subscription. Terms and conditions apply.')} />
      </a>
    </Modal>
  );
}
