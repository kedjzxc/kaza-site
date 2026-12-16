import test from 'node:test';
import assert from 'node:assert/strict';
import { readLead, asText, isEmail } from '../lib/lead.ts';
import { deliver } from '../lib/mail.ts';

const sample = { contact:'  demo@example.test  ', name:'Тест', project:'Лера и Саша', guests:'20' };
const options = { key:'mock-only', from:'KAZA <from@example.test>', to:'to@example.test' };
const lead = readLead(sample);
const data = {contact:lead.contact, id:'a5ec91d4-0b0c-40ea-bd96-ffb4f1d14b10', text:asText(lead), canReply:isEmail(lead.contact)};

test('Обязателен один контакт', () => {
  for (const contact of ['+375 (29) 000-00-00','demo@example.test','@demo_name','https://t.me/demo_name']) {
    assert.equal(readLead({contact}).contact,contact);
  }
  assert.equal(lead.contact,'demo@example.test');
  assert.match(data.text,/Лера и Саша/);
  assert.match(data.text,/Количество гостей: 20/);
  assert.doesNotMatch(data.text,/Дата/);
});
test('Заявка с главной подходит и для несвадебных событий', () => {
  const text = asText(readLead({ contact:'@demo_name', date:'июль', message:'Юбилей компании' }));
  assert.match(text, /Юбилей компании/);
  assert.match(text, /июль/);
  assert.doesNotMatch(text, /свадьб/);
});

test('Невалидные, слишком длинные и автоматические заявки отклоняются', ()=>{
  for(const entry of [null,{},[],{contact:'a@'},{contact:2},{contact:'12345'},
    {...sample,website:'bot'},{...sample,message:'X'.repeat(1501)},{...sample,contact:'a@b.c\ncc@example.test'}]){
    assert.equal(readLead(entry),null);
  }
});
test('Без настроек не обращаемся к Resend', async ()=>{
  let touched=false;
  for (const field of ['key','to','from']) {
    const status=await deliver(data,{...options,[field]:''},async()=>{ touched=true; });
    assert.equal(status,'offline');
  }
  assert.equal(touched,false);
});
test('Письмо уходит только на настроенный адрес, с ключом повтора и контактами', async ()=>{
  let captured;
  const status=await deliver(data,options,async(url,request)=>{
    captured={url,...request,body:JSON.parse(request.body)};
    return Response.json({id:'local-test-id'});
  });
  assert.equal(status,'sent');
  assert.equal(captured.url,'https://api.resend.com/emails');
  assert.equal(captured.method,'POST');
  assert.equal(captured.headers.Authorization,'Bearer mock-only');
  assert.equal(captured.headers['Idempotency-Key'],'kaza-'+data.id);
  assert.deepEqual(captured.body.to,[options.to]);
  assert.equal(captured.body.from,options.from);
  assert.equal(captured.body.reply_to,lead.contact);
  assert.match(captured.body.text,/Лера и Саша/);
});
test('Телефон и Telegram не используются в заголовке Reply-To',async()=>{
  let body;
  await deliver({...data,contact:'@demo_name',canReply:false},options,async(_,r)=>{
    body=JSON.parse(r.body);
    return Response.json({id:'test'});
  });
  assert.ok(!('reply_to' in body));
});
test('Нет ложного успеха при ошибке, неполном ответе или тайм-ауте Resend',async()=>{
  for (const stub of [async()=>Response.json({}, {status:422}),async()=>Response.json({}),async()=>{throw new Error('test timeout')}]) {
    assert.equal(await deliver(data,options,stub),'error');
  }
});
