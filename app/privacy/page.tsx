'use client';
import { LangBtn, useLang } from '@/lib/i18n';

// Privacy Policy under the Thai PDPA (B.E. 2562). Replace the contact line below with the company's registered address / DPO e-mail before launch.
const LINE_URL = 'https://lin.ee/W3nixLK';

export default function Privacy() {
  const { t } = useLang();
  const S = ({ h, children }: { h: string; children: React.ReactNode }) => <section><h2>{h}</h2>{children}</section>;
  return (
    <main className="legal">
      <div className="legal-top"><a className="btn" href="/">← {t('กลับหน้าแรก', 'Back to home')}</a><LangBtn /></div>
      <article className="card legal-card">
        <h1>{t('นโยบายความเป็นส่วนตัว', 'Privacy Policy')}</h1>
        <p className="mute">{t('ปรับปรุงล่าสุด: พฤศจิกายน 2569 · ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)', 'Last updated: November 2026 · Under the Personal Data Protection Act B.E. 2562 (2019) (PDPA)')}</p>

        <S h={t('1. ผู้ควบคุมข้อมูลส่วนบุคคล', '1. Data controller')}>
          <p>{t('Terravolteco (“เรา”) เป็นผู้ควบคุมข้อมูลส่วนบุคคลของผู้ใช้บริการ MT5 Signal Hub ช่องทางติดต่อ: ', 'Terravolteco (“we”) is the data controller for users of MT5 Signal Hub. Contact: ')}<a href={LINE_URL} target="_blank" rel="noopener noreferrer">LINE OA</a>.</p>
        </S>

        <S h={t('2. ข้อมูลที่เราเก็บ', '2. Data we collect')}>
          <ul>
            <li>{t('ข้อมูลบัญชี: ชื่อที่ใช้แสดง เลขบัญชี MT5 รหัสผ่านและคีย์ EA (เก็บเป็นค่าแฮช ไม่เก็บรหัสจริง) รหัสแนะนำ', 'Account data: display name, MT5 account number, password and EA key (stored as hashes, never in plain text), referral code.')}</li>
            <li>{t('ข้อมูลการใช้บริการและการเทรด: สถานะออเดอร์ ตำแหน่งที่เปิดอยู่ คู่เงินที่ติดตาม การตั้งค่าระบบ ที่ EA ส่งมายังระบบ', 'Service and trading data: orders, open positions, watched symbols and system settings that the EA sends to the system.')}</li>
            <li>{t('ข้อมูลการชำระเงินและสถานะสมาชิก: วันเริ่ม วันหมดอายุ ประวัติคำสั่งซื้อ', 'Billing and membership data: start and expiry dates, order history.')}</li>
            <li>{t('ข้อมูลเทเลแกรม (เมื่อท่านเชื่อมต่อ): รหัสแชตที่ใช้ส่งการแจ้งเตือนและรับคำสั่ง', 'Telegram data (when you connect it): the chat ID used to send alerts and receive commands.')}</li>
            <li>{t('ข้อมูลทางเทคนิค: ที่อยู่ IP เวลาเข้าใช้งานล่าสุด ใช้จำกัดการสมัครหรือเข้าสู่ระบบที่ผิดปกติ', 'Technical data: IP address and last-seen time, used to limit abusive sign-ups or logins.')}</li>
            <li>{t('ข้อมูลในเบราว์เซอร์ (localStorage): ธีม ภาษา ตัวเลือกความยินยอม และข้อมูลที่จำเป็นต่อการคงสถานะเข้าสู่ระบบ', 'Browser storage (localStorage): theme, language, your consent choice and data needed to keep you signed in.')}</li>
          </ul>
        </S>

        <S h={t('3. วัตถุประสงค์และฐานทางกฎหมาย', '3. Purposes and legal bases')}>
          <ul>
            <li>{t('ให้บริการและปฏิบัติตามสัญญา: สมัครสมาชิก ยืนยันตัวตน ส่งสัญญาณ ประมวลผลคำสั่งผ่าน EA และเทเลแกรม', 'To provide the service and perform our contract: registration, authentication, signals, handling orders via the EA and Telegram.')}</li>
            <li>{t('ประโยชน์โดยชอบด้วยกฎหมาย: รักษาความปลอดภัย ป้องกันการใช้งานที่ผิดปกติ ปรับปรุงระบบ', 'Legitimate interests: security, abuse prevention, improving the system.')}</li>
            <li>{t('ความยินยอม: เฉพาะส่วนที่ไม่จำเป็นต่อการให้บริการ ท่านถอนความยินยอมได้ทุกเมื่อผ่านปุ่ม “ตั้งค่าความเป็นส่วนตัว” ท้ายหน้า', 'Consent: for anything not strictly necessary to run the service. You can withdraw it any time via “Privacy settings” in the footer.')}</li>
            <li>{t('หน้าที่ตามกฎหมาย: เมื่อมีคำสั่งหรือกฎหมายกำหนด', 'Legal obligations: where the law or a lawful order requires it.')}</li>
          </ul>
        </S>

        <S h={t('4. การเปิดเผยและการโอนข้อมูล', '4. Disclosure and transfers')}>
          <p>{t('เราไม่ขายข้อมูลของท่าน เราอาจใช้ผู้ให้บริการประมวลผลแทน เช่น ผู้ให้บริการโฮสติ้งและฐานข้อมูล ผู้ให้บริการ AI และเทเลแกรม ซึ่งอาจอยู่นอกประเทศไทย โดยเราจะดูแลให้มีมาตรการคุ้มครองที่เหมาะสมตาม PDPA', 'We do not sell your data. We may use processors such as hosting and database providers, AI providers and Telegram, some of which may be outside Thailand; we ensure appropriate safeguards under the PDPA.')}</p>
        </S>

        <S h={t('5. ระยะเวลาเก็บรักษา', '5. Retention')}>
          <p>{t('เก็บเท่าที่จำเป็นตลอดระยะเวลาเป็นสมาชิกและตามระยะเวลาที่กฎหมายกำหนด จากนั้นลบหรือทำให้ไม่สามารถระบุตัวตนได้', 'We keep data as long as needed while you are a member and as required by law, then delete or anonymise it.')}</p>
        </S>

        <S h={t('6. สิทธิของเจ้าของข้อมูล', '6. Your rights')}>
          <p>{t('ท่านมีสิทธิ ขอเข้าถึงและรับสำเนา ขอแก้ไขให้ถูกต้อง ขอลบหรือทำลาย ขอให้ระงับการใช้ คัดค้านการประมวลผล ขอให้โอนย้ายข้อมูล และถอนความยินยอม รวมถึงร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) เราจะตอบสนองภายในเวลาที่กฎหมายกำหนด', 'You may request access and a copy, correction, deletion, restriction, objection, data portability, and withdraw consent, and you may complain to the Personal Data Protection Committee (PDPC) Thailand. We respond within the time the law requires.')}</p>
        </S>

        <S h={t('7. ความปลอดภัย', '7. Security')}>
          <p>{t('เราใช้มาตรการที่เหมาะสม เช่น เก็บรหัสผ่านและคีย์เป็นค่าแฮช จำกัดสิทธิ์การเข้าถึง และจำกัดจำนวนครั้งการสมัคร/เข้าสู่ระบบ หากเกิดเหตุละเมิดข้อมูลเราจะแจ้งตามที่กฎหมายกำหนด', 'We use appropriate measures such as hashing passwords and keys, restricting access and rate-limiting sign-ups/logins. If a data breach occurs we will notify as the law requires.')}</p>
        </S>

        <S h={t('8. ลิขสิทธิ์', '8. Copyright')}>
          <p>{t('เนื้อหา ซอฟต์แวร์ EA และเครื่องหมายบนเว็บไซต์นี้เป็นลิขสิทธิ์ของ Terravolteco ห้ามคัดลอก ดัดแปลง หรือเผยแพร่โดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร', 'The content, EA software and marks on this site are the copyright of Terravolteco. Do not copy, modify or distribute them without written permission.')}</p>
        </S>

        <S h={t('9. การแก้ไขนโยบาย', '9. Changes')}>
          <p>{t('หากแก้ไขนโยบายอย่างมีนัยสำคัญ เราจะขอความยินยอมจากท่านอีกครั้งผ่านป๊อปอัพ', 'If we change this policy materially, we will ask for your consent again via the popup.')}</p>
        </S>
      </article>
    </main>
  );
}
