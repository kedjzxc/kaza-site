// Portable, offline demo generated from the Next production HTML. No server, React runtime or mail credentials.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const read = file=>fs.readFileSync(file,'utf8');
const uri = (file,mime)=>'data:'+mime+';base64,'+fs.readFileSync(file).toString('base64');
const dir='.next/server/app';
const home=read(dir+'/index.html');
const routes=['/','/weddings/','/corporate/','/reviews/','/projects/','/about/','/services/','/contacts/','/offer/','/privacy/',...fs.readdirSync(dir+'/projects').filter(f=>f.endsWith('.html')).map(f=>'/projects/'+f.slice(0,-5)+'/')];
const getPage=route=>route==='/'?home:read(dir+route.slice(0,-1)+'.html');
const fontClasses=home.match(/<html[^>]* class="([^"]+)"/)?.[1]||'';
const cssFiles=[...new Set(routes.flatMap(route=>
  Array.from(getPage(route).matchAll(/<link rel="stylesheet" href="\/_next\/([^"]+\.css)"/g),m=>'.next/'+m[1])
))];
if(!cssFiles.length) throw Error('Run npm run build first.');
const css=cssFiles.map(read).join('\n').replace(
  /url\((["']?)(?:\/_next\/static\/|\.\.\/)media\/([^/"')]+\.(otf|ttf|woff2))\1\)/gi,
  (_,quote,file,ext) => 'url('+uri('.next/static/media/'+file,'font/'+ext)+')'
);
if(!css.includes('data:font/')) throw Error('Fonts missing in offline preview.');
const license=read('public/fonts-OFL.txt');
const logo=uri('public/kaza.svg','image/svg+xml');
const favicon=uri('public/favicon.svg','image/svg+xml');
const pages={};
const photos={};
for(const route of routes) {
  const html=getPage(route);
  const body=html.match(/<body[^>]*>([\s\S]+?<\/footer>)/)[1]
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
    .replace(/<!--[\s\S]*?-->/g,'')
    .replace(/<form [^>]+>/g,'<form method="dialog">')
    .replace(/\s(?:srcset|sizes)="[^"]*"/gi,'')
    .replaceAll('src="/kaza.svg"','src="'+logo+'"')
    .replace(/src="(\/photos\/[^"]+)"/g,(_,p)=>{
      photos[p]??=uri('public'+p,'image/webp');
      return 'data-photo="'+p+'"';
    })
    .replace(/href="(\/[^"]*|#[^"]+)"/g,(_,ref)=>{
      if(ref==='#main')return 'href="#main"';
      const [address,anchor]=ref.split('#');
      const target=address||route;
      if(!routes.includes(target))throw Error('Missing local link '+ref);
      return 'href="#'+target+(anchor?'!'+anchor:'')+'"';
    });
  if(body.includes('/_next/') || body.includes('/api/')) throw Error('Unexpected nonportable URL in '+route);
  pages[route]={title:html.match(/<title>(.*?)<\/title>/)[1],body};
}
const logic=ts.transpileModule(['lib/lead.ts','lib/schedule.ts'].map(file=>read(file).replace(/^export /gm,'')).join('\n'),{
  compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}
}).outputText;
function offline(){
  const root=document.getElementById('offline');
  let active='';
  function attach(){
    const $=s=>root.querySelector(s);
    $('.skip').onclick=e=>{
      e.preventDefault();
      const main=$('#main');
      main.tabIndex=-1;
      main.focus({preventScroll:true});
      main.scrollIntoView({block:'start'});
    };
    for(const img of root.querySelectorAll('img[data-photo]')){
      img.onload=()=>img.parentElement.querySelector('.skeleton')?.remove();
      img.src=photos[img.dataset.photo];
    }
    const startTime=$('.time-field select');
    if(startTime)startTime.onchange=()=>{
      const start=Number(startTime.value);
      const plan=dayPlan(start);
      $('.plan .note').textContent=scheduleNote(start);
      root.querySelectorAll('.plan time').forEach((el,i)=>el.textContent=plan[i].time);
    };
    const burger=$('.burger'),mast=$('.mast');
    function menu(show){
      mast.classList.toggle('mast--open',show);
      burger.setAttribute('aria-expanded',String(show));
      burger.setAttribute('aria-label',show?'Закрыть меню':'Открыть меню');
    }
    burger.onclick=()=>menu(!mast.classList.contains('mast--open'));
    mast.addEventListener('focusout',e=>{if(!mast.contains(e.relatedTarget))menu(false)});
    root.onclick=e=>{if(!burger.contains(e.target))menu(false)};
    document.onkeydown=e=>{
      if(e.key==='Escape' && mast.classList.contains('mast--open')){menu(false);burger.focus()}
    };
    window.onresize=()=>{if(innerWidth>860)menu(false)};
    for(const shot of root.querySelectorAll('.review-shot')){
      const dialog=shot.querySelector('dialog');
      shot.querySelector('.open-shot').onclick=()=>dialog.showModal();
      shot.querySelector('.close-shot').onclick=()=>dialog.close();
      const zoom=dialog.querySelector('.shot-full button');
      zoom.onclick=()=>zoom.setAttribute('aria-pressed',String(zoom.getAttribute('aria-pressed')!=='true'));
      dialog.onclose=()=>zoom.setAttribute('aria-pressed','false');
      dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
      for(const event of ['touchstart','touchend','keydown'])dialog.addEventListener(event,e=>e.stopPropagation());
    }
    for(const slider of root.querySelectorAll('.slider')){
      const slides=[...slider.querySelectorAll('.slide')];
      const count=slider.querySelector('.counter b');
      if(!count)continue;
      let n=0, start;
      function shift(step){
        n=(n+step+slides.length)%slides.length;
        slides.forEach((v,i)=>{v.hidden=i!==n});
        count.textContent=String(n+1).padStart(2,'0');
        slider.querySelector('.track i').style.width=((n+1)*100/slides.length)+'%';
      }
      slider.querySelector('.previous').onclick=()=>shift(-1);
      slider.querySelector('.next').onclick=()=>shift(1);
      slider.onkeydown=e=>{
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
          e.preventDefault();
          const inSlide=e.target.closest('.slide');
          shift(e.key==='ArrowLeft'?-1:1);
          if(inSlide)slides[n].querySelector(e.target.closest('a')?'a':'button')?.focus({preventScroll:true});
        }
      };
      slider.ontouchstart=e=>{start=e.touches[0]};
      slider.ontouchcancel=()=>{start=null};
      slider.ontouchend=e=>{
        if(!start)return;
        const dx=e.changedTouches[0].clientX-start.clientX;
        if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)*1.6)shift(dx<0?1:-1);
        start=null;
      };
    }
    const form=$('form');
    if(!form)return;
    form.querySelector('fieldset').disabled=false;
    const consent=form.elements.consent;
    consent.oninvalid=()=>consent.setCustomValidity(consentMessage);
    consent.onchange=()=>consent.setCustomValidity('');
    const contact=form.elements.contact;
    contact.oninput=()=>contact.setCustomValidity('');
    form.onsubmit=e=>{
      e.preventDefault();
      if(!form.reportValidity())return;
      const raw=Object.fromEntries(new FormData(form));
      const valid=readLead(raw);
      if(!valid){contact.setCustomValidity('Введите номер телефона, email или имя в Telegram с символом @');contact.reportValidity();return;}
      form.hidden=true;
      const result=document.createElement('div');
      result.className='result';
      result.setAttribute('role','status');
      const heading=document.createElement($('.brief-intro h1')?'h2':'h3');
      heading.tabIndex=-1;
      heading.textContent='Заявка подготовлена';
      result.innerHTML='<p>Письмо не отправлено. Скопируйте текст и напишите нам в Telegram или Instagram</p><p class="draft"></p><button class="button paper">Скопировать текст</button><button class="edit-back">Изменить заявку</button>';
      result.prepend(heading);
      form.after(result);
      const text=asText(valid);
      result.querySelector('.draft').textContent=text;
      heading.focus();
      result.querySelector('.edit-back').before($('.brief-intro .social').cloneNode(true));
      const copy=result.querySelector('.button');
      copy.onclick=async()=>{
        try{await navigator.clipboard.writeText(text);copy.textContent='Скопировано'}
        catch{copy.textContent='Выделите текст выше вручную'}
      };
      result.querySelector('.edit-back').onclick=()=>{result.remove();form.hidden=false;contact.focus()};
    };
  }
  function show(){
    const [page,section]=location.hash.slice(1).split('!');
    const url=Object.hasOwn(pages,page)?page:'/';
    const changed=url!==active;
    if(changed){
      active=url;
      const data=pages[url];
      document.title=data.title;root.innerHTML=data.body;attach();
    }
    const target=document.getElementById(section||'top')||document.body;
    const details=target.matches('.service') && target.querySelector('details');
    if(details)details.open=true;
    target.scrollIntoView({block:'start',behavior:changed||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  window.addEventListener('hashchange',show);
  root.addEventListener('click',e=>{
    if(e.target.closest('a')?.getAttribute('href')===location.hash)show();
  });
  show();
}
const pack=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const output='<!doctype html><html lang="ru" class="'+fontClasses+'" data-preview><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; font-src data:; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; form-action \'none\'"><link rel="icon" type="image/svg+xml" sizes="any" href="'+favicon+'"><title>KAZA</title><style>/* '+license+' */\n'+css+'</style></head><body id="top"><div id="offline"></div><noscript>Для просмотра включите JavaScript.</noscript><script>'+logic+'\nconst pages='+pack(pages)+', photos='+pack(photos)+';\n('+offline.toString()+')();</script></body></html>';
const out=path.resolve('out/KAZA.html');
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.writeFileSync(out,output);
console.log(out,routes.length,'pages',Object.keys(photos).length,'images');
