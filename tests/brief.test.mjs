import test from 'node:test';
import assert from 'node:assert/strict';
import { readLead, asText, isEmail } from '../lib/lead.ts';
import { deliver } from '../lib/mail.ts';

const sample = { contact:'  demo@example.test  ', name:'Тест', consent:true };
const options = { key:'mock-only', from:'KAZA <from@example.test>', to:'to@example.test' };
const lead = readLead(sample);
const data = {contact:lead.contact, id:'a5ec91d4-0b0c-40ea-bd96-ffb4f1d14b10', text:asText(lead), canReply:isEmail(lead.contact)};

test('Согласие обязательно для проверки и отправки', () => {
  for (const consent of [undefined, null, false, 'false', 0, '0', '', 'yes', ['true']]) {
    assert.equal(readLead({contact:sample.contact,consent}), null);
  }
  assert.equal(readLead({contact:sample.contact,consent:'true'}).consent,true);
  assert.equal(readLead({contact:sample.contact,consent:true}).consent,true);
});
test('Обязателен один контакт', () => {
  for (const contact of ['+375 (29) 000-00-00','demo@example.test','@demo_name','https://t.me/demo_name']) {
    assert.equal(readLead({contact,consent:true}).contact,contact);
  }
  assert.equal(lead.contact,'demo@example.test');
  assert.match(data.text,/Меня зовут Тест/);
  assert.deepEqual(Object.keys(lead).sort(), ['consent','contact','name']);
});
test('В текст обращения попадают только имя и контакт', () => {
  const clean=readLead({...sample,date:'июль',guests:'120',message:'Скрытый текст',project:'Название проекта'});
  assert.deepEqual(clean,lead);
  assert.equal(asText(clean),'Здравствуйте! Хотим обсудить дату\nМеня зовут Тест\nДля связи: demo@example.test');
  assert.equal(asText(readLead({contact:'@demo_name',consent:'true'})), 'Здравствуйте! Хотим обсудить дату\nДля связи: @demo_name');
});
test('Невалидные, слишком длинные и автоматические заявки отклоняются', ()=>{
  for(const entry of [null,{},[],{...sample,contact:'a@'},{...sample,contact:2},{...sample,contact:'12345'},
    {...sample,website:'bot'},{...sample,name:'X'.repeat(81)},{...sample,contact:'a@b.c\ncc@example.test'}]){
    assert.equal(readLead(entry),null);
  }
});

test('Проверяем адрес до подготовки заявки и до добавления Reply-To', () => {
  for (const address of ['name@example..com','name@.example.com','a..b@example.com',
    'name@-example.com','a@b-.by','a@b.c.','.a@example.test','one@two@three.by']) {
    assert.equal(isEmail(address), false, address);
    assert.equal(readLead({...sample,contact:address}), null, address);
  }
  for (const address of ['olga+event@test.by','name@sub.test-domain.by','user@пример.бел']) {
    assert.equal(isEmail(address), true, address);
    assert.equal(readLead({...sample,contact:address}).contact, address);
  }
});
test('Вставка номера с неразрывными пробелами и дефисами', () => {
  const contact='+375\u00a029\u202f123\u201145\u201167';
  assert.equal(readLead({contact,consent:true}).contact,contact);
  assert.equal(readLead({contact:'+375 29 123+45-67',consent:true}),null);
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
  assert.match(captured.body.text,/Меня зовут Тест/);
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
