import { z } from 'zod';
import { eaAuth } from '@/lib/auth';
import { ak, getJSON, setJSON } from '@/lib/store';
export const dynamic = 'force-dynamic';
export const maxDuration = 15;

// Put this file at:  app/api/ea/cs/route.ts
// The EA (CS_Push) posts the currency strength here: 8 majors in "v" (0-100) and, only when it runs on a gold chart, "xau" (0-100, separate scale).
// Stored per account under  ak('cs', acct)  so the dashboard / csCore can read it:  { tf, bars, n, v, xau, xauTs, ts }

const CCY = ['USD', 'EUR', 'GBP', 'JPY', 'CHF', 'AUD', 'CAD', 'NZD'] as const;
const val = z.coerce.number().min(0).max(100);

const Body = z.object({
  tf: z.string().max(10),
  bars: z.coerce.number().int().min(1).max(500),
  n: z.coerce.number().int().min(0).max(28),
  v: z.object({
    USD: val, EUR: val, GBP: val, JPY: val, CHF: val, AUD: val, CAD: val, NZD: val,
  }),
  xau: val.optional(), // gold's own strength; absent when the EA is not on a gold chart
});

export async function POST(req: Request) {
  const a = await eaAuth(req);
  if (!a.ok) return new Response(a.msg, { status: a.status });
  const acct = a.acct;

  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return new Response('bad body', { status: 400 });
  const b = p.data;

  // keep the last known gold value when this push comes from a non-gold chart (several EAs / symbols can share one account)
  const prev = await getJSON<any>(ak('cs', acct), null);
  const now = Date.now();
  const hasXau = typeof b.xau === 'number';

  await setJSON(ak('cs', acct), {
    tf: b.tf,
    bars: b.bars,
    n: b.n,
    v: Object.fromEntries(CCY.map((c) => [c, Math.round(b.v[c] * 10) / 10])),
    xau: hasXau ? Math.round((b.xau as number) * 10) / 10 : prev?.xau ?? null,
    xauTs: hasXau ? now : prev?.xauTs ?? null,
    ts: now,
  });

  return new Response('ok=1', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
