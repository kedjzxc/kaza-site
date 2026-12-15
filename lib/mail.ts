import type { Lead } from './lead';

type Options = { key: string; from: string; to: string };

export function mailOptions(): Options {
  return {
    key: process.env.RESEND_API_KEY?.trim() || '',
    from: process.env.KAZA_MAIL_FROM?.trim() || '',
    to: process.env.KAZA_MAIL_TO?.trim() || '',
  };
}

export function mailReady(options = mailOptions()) {
  return Boolean(options.key && options.from && options.to);
}

export async function deliver(
  data: Pick<Lead, 'contact'> & { text:string; id:string; canReply:boolean },
  options = mailOptions(),
  request: typeof fetch = fetch
): Promise<'sent' | 'offline' | 'error'> {
  if (!mailReady(options)) return 'offline';
  try {
    const response = await request('https://api.resend.com/emails', {
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        Authorization:'Bearer '+options.key,
        'Idempotency-Key':'kaza-'+data.id,
      },
      body: JSON.stringify({
        from:options.from, to:[options.to],
        subject:'KAZA | Заявка на организацию свадьбы',
        text:data.text,
        ...(data.canReply ? {reply_to:data.contact} : {}),
      }),
      signal:AbortSignal.timeout(10000),
      redirect:'error',
    });
    if (!response.ok) return 'error';
    const result = await response.json();
    return typeof result?.id === 'string' && result.id.length ? 'sent' : 'error';
  } catch {
    // Do not expose the message, provider details or credentials in logs or in the response.
    return 'error';
  }
}
