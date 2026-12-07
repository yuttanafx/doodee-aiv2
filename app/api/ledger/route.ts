import { pickAcct, who } from '@/lib/auth';
import { getLedger } from '@/lib/positions';
export const dynamic = 'force-dynamic';

// Daily profit / loss for the P&L calendar on the dashboard.
// Built from the same ledger the Telegram summary uses (closed trades only, swap + commission included).
// Kept out of /api/state so the 10-second poll does not pay for it; the dashboard asks for it once a minute.
// -> { days: [[yyyymmdd, closed trades, winners, net profit], ...], since }
export async function GET(req: Request) {
  const me = await who(req);
  if (!me) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const acct = await pickAcct(req, me);
  const { led, since } = await getLedger(acct);
  const days = Object.entries(led).map(([k, v]) => [Number(k), v[0], v[1], v[2]]).sort((a, b) => a[0] - b[0]);
  return Response.json({ days, since });
}
