'use client';
import { useEffect, useRef, useState, type FormEvent } from "react";
import { asText, consentMessage, limits, readLead } from "@/lib/lead";
import { phone } from "@/content/site";
import { SocialLinks } from "./marks";
import { assetPath } from "@/lib/paths";

export function Brief({contactsPage = false}:{contactsPage?:boolean}) {
  const ResultHeading = contactsPage ? 'h2' : 'h3';
  const [mounted, setMounted] = useState(false);
  const [online,setOnline]=useState(false);
  const [mode,setMode]=useState<'edit'|'demo'|'busy'|'sent'>('edit');
  const [problem,setProblem]=useState('');
  const [invalid,setInvalid]=useState(false);
  const [draft,setDraft]=useState('');
  const [copied,setCopied]=useState(false);
  const id=useRef('');
  const lock=useRef(false);
  const result=useRef<HTMLHeadingElement>(null);
  const contactField=useRef<HTMLInputElement>(null);

  useEffect(()=>{
    setMounted(true);
    if (process.env.NEXT_PUBLIC_BRIEF_ENABLED !== 'true') return;
    if (window.location.protocol === 'file:' || document.documentElement.hasAttribute('data-preview')) return;
    const controller=new AbortController();
    fetch(assetPath('/api/brief/'),{signal:controller.signal,cache:'no-store'}).then(r=>r.ok?r.json():null)
      .then(x=>setOnline(x?.ready === true)).catch(()=>{});
    return ()=>controller.abort();
  },[]);
  useEffect(()=>{ if (mode==='demo' || mode==='sent') result.current?.focus(); },[mode]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    const form=e.currentTarget;
    if (!form.reportValidity()) return;
    const raw=Object.fromEntries(new FormData(form));
    const data=readLead(raw);
    if (!data) {
      setInvalid(true);
      setProblem('Введите номер телефона, email или имя в Telegram с символом @');
      contactField.current?.scrollIntoView({block:'center'});
      contactField.current?.focus({preventScroll:true});
      return;
    }
    setInvalid(false);setProblem('');setCopied(false);
    if (!online) {
      setDraft(asText(data));setMode('demo');return;
    }
    lock.current=true;
    setMode('busy');
    try {
      if (!id.current) id.current=crypto.randomUUID();
      const response=await fetch(assetPath('/api/brief/'),{
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...data,id:id.current}), signal:AbortSignal.timeout(16000),
      });
      if (response.status===429) {
        setProblem('Слишком много попыток. Подождите минуту и попробуйте еще раз');
        setMode('edit');return;
      }
      if (!response.ok || !(await response.json()).sent) throw new Error();
      form.reset(); id.current='';setMode('sent');
    } catch {
      setMode('edit');
      setProblem('Не удалось подтвердить отправку. Попробуйте еще раз или напишите нам в Instagram');
    } finally {lock.current=false;}
  }

  return <section className="brief" id="brief">
    <div className="frame duo">
      <div className="brief-intro">
        {contactsPage ? <h1>Контакты <em>KAZA</em></h1> : <h2>События, которые хочется <em>проживать</em></h2>}
        <p>Как вам удобнее обсудить дату? Оставьте контакт или напишите нам напрямую</p>
        {contactsPage && <p>Обычно отвечаем в течение часа. На первой встрече бесплатно разберем смету</p>}
        <a className="brief-phone" href={'tel:'+phone}>{phone}</a>
        <SocialLinks/>
      </div>
      <div>
        <form hidden={mode==='sent'||mode==='demo'} onSubmit={submit} method="post" action={assetPath("/api/brief/")}
          onInput={()=>{id.current='';setInvalid(false);setProblem('');}}>
          <fieldset disabled={!mounted || mode==='busy'}>
            <label>Как вас зовут?<input autoComplete="name" name="name" placeholder="Ваше имя" maxLength={limits.name}/></label>
            <label>Как с вами связаться?
              <input ref={contactField} autoComplete="off" autoCapitalize="none" spellCheck={false} name="contact" required aria-invalid={invalid} aria-describedby={invalid?'brief-error':undefined} placeholder="Телефон, email или @telegram" maxLength={limits.contact}/>
            </label>
            <div className="consent">
              <label>
                <input type="checkbox" name="consent" value="true" required autoComplete="off"
                  aria-describedby="consent-policy"
                  onInvalid={event=>event.currentTarget.setCustomValidity(consentMessage)}
                  onChange={event=>event.currentTarget.setCustomValidity('')}/>
                <span>Даю согласие на обработку персональных данных</span>
              </label>
              <a id="consent-policy" href={assetPath('/privacy/')} target="_blank" rel="noopener noreferrer">
                Политика обработки данных<span className="sr-only"> (откроется в новой вкладке)</span>
              </a>
            </div>
            {problem && <p className="form-problem" role="alert" id="brief-error">{problem}</p>}
            <div className="form-action">
              <button type="submit" className="button paper">{mode==='busy'?'Отправляем…':online?'Отправить заявку':'Проверить заявку'}</button>
              <p>{online?'Мы свяжемся с вами по указанному контакту':'Здесь можно подготовить текст для мессенджера'}</p>
            </div>
          </fieldset>
        </form>
        {(mode==='sent'||mode==='demo') && <div className="result" role="status">
          <ResultHeading ref={result} tabIndex={-1}>{mode==='sent'?'Спасибо за заявку!':'Заявка подготовлена'}</ResultHeading>
          {mode==='sent'?<p>Письмо отправлено. Свяжемся с вами по указанному контакту, чтобы обсудить дату</p>:<>
            <p>Письмо не отправлено. Скопируйте текст и напишите нам в Telegram или Instagram</p>
            <p className="draft">{draft}</p>
            <button type="button" className="button paper" onClick={async()=>{
              try {await navigator.clipboard.writeText(draft);setCopied(true);}
              catch {setProblem('Выделите текст заявки выше и скопируйте вручную');}
            }}>{copied?'Скопировано':'Скопировать текст'}</button>
            <SocialLinks/>
            {problem && <p role="alert">{problem}</p>}
          </>}
          <button type="button" className="edit-back" onClick={()=>{
            setProblem('');setMode('edit');
            requestAnimationFrame(()=>contactField.current?.focus());
          }}>{mode==='sent'?'Новая заявка':'Изменить заявку'}</button>
        </div>}
      </div>
    </div>
  </section>;
}
