import { createHash } from 'node:crypto';
import { asText, isEmail, readLead } from '@/lib/lead';
import { deliver, mailReady } from '@/lib/mail';
import { stories } from '@/content/stories';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const headers = {'Cache-Control':'no-store'};
const reply = (status:number) => Response.json({sent:status===200},{status,headers});

// Local protection against accidental bursts. Use an edge rate limit across instances at launch.
const windows = new Map<string,{until:number; count:number}>();
function allow(key:string) {
  const now=Date.now();
  if (windows.size>2000) {
    for (const [k,v] of windows) if (v.until < now) windows.delete(k);
    if (windows.size>3000) return false;
  }
  const w = windows.get(key);
  if (!w || w.until <= now) {
    windows.set(key,{until:now+60_000,count:1});
    return true;
  }
  return ++w.count<=5;
}

export function GET() {
  return Response.json({ready:mailReady()},{headers});
}

export async function POST(req: Request) {
  const origin = req.headers.get('origin');
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get('host')) return reply(403);
    } catch {return reply(403);}
  }
  if (req.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return reply(415);
  if (Number(req.headers.get('content-length'))>12_000) return reply(413);
  let raw;
  try {
    const reader = req.body?.getReader();
    if (!reader) return reply(400);
    const decoder=new TextDecoder();
    let size=0, json='';
    while (true) {
      const {done,value}=await reader.read();
      if(done) break;
      size+=value.byteLength;
      if(size>12_000) {await reader.cancel();return reply(413);}
      json+=decoder.decode(value,{stream:true});
    }
    raw=JSON.parse(json+decoder.decode());
  } catch {return reply(400);}
  const lead=readLead(raw);
  if (!lead || typeof raw.id!=='string' || !/^[0-9a-f-]{36}$/i.test(raw.id)) return reply(400);
  if (lead.project && !stories.some(s=>s.names===lead.project)) return reply(400);
  if (!mailReady()) return reply(503);
  const digest = createHash('sha256').update(lead.contact.toLowerCase()).digest('hex');
  if (!allow(digest)) return reply(429);
  const result = await deliver({text:asText(lead), id:raw.id, contact:lead.contact, canReply:isEmail(lead.contact)});
  return reply(result==='sent'?200:result==='offline'?503:502);
}
