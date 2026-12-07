'use client';
import { useLang } from '@/lib/i18n';

// Copyright + legal links, shown at the bottom of every page (mounted once in app/layout.tsx).
export default function SiteFooter() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="site-foot mute">
      <nav className="site-foot-links" aria-label={t('ข้อมูลทางกฎหมาย', 'Legal')}>
        <a href="/privacy">{t('นโยบายความเป็นส่วนตัว (PDPA)', 'Privacy Policy (PDPA)')}</a>
        <button type="button" className="site-foot-btn" onClick={() => window.dispatchEvent(new Event('pdpa-open'))}>{t('ตั้งค่าความเป็นส่วนตัว', 'Privacy settings')}</button>
      </nav>
      <div>© {year} Terravolteco. {t('สงวนลิขสิทธิ์', 'All rights reserved.')}</div>
    </footer>
  );
}
