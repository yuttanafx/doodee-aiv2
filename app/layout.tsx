import './globals.css';
import { IBM_Plex_Sans_Thai, Manrope } from 'next/font/google';
import { LangProvider } from '@/lib/i18n';
import SiteFooter from '@/components/SiteFooter';
import PdpaConsent from '@/components/PdpaConsent';

const font = IBM_Plex_Sans_Thai({ subsets: ['thai', 'latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-plex' });
// Latin display face for headlines and numbers; Thai text falls back to IBM Plex Sans Thai automatically
const display = Manrope({ subsets: ['latin'], weight: ['500', '600', '700', '800'], display: 'swap', variable: '--font-display' });
export const metadata = { title: 'Pichai Fintech · MT5 Signal Hub', description: 'AI วิเคราะห์สภาพตลาดทุกคู่เงินใน MT5 เลือกกลยุทธ์ที่เหมาะ และสั่งออเดอร์จากเทเลแกรม' };

// The old Sky / Galaxy background layers are no longer mounted (the design uses a flat gradient page); the components are still in /components.
// First visit shows day mode; the theme button still remembers the visitor's choice (localStorage "theme").
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'light'}catch(e){}" }} /></head>
      <body className={`${font.className} ${font.variable} ${display.variable}`}>
        <LangProvider>
          {children}
          <SiteFooter />
          <PdpaConsent />
        </LangProvider>
      </body>
    </html>
  );
}
