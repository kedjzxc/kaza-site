import { instagramDirect, phone, phoneLabel, telegram } from '@/content/site';
import { Arrow, InstagramIcon, TelegramIcon } from './marks';

export function ContactCTA({ contactsPage = false }: { contactsPage?: boolean }) {
  return <section className="contact-cta" id="brief" aria-labelledby="contact-title">
    <div className="frame duo">
      <div className="contact-intro">
        {contactsPage
          ? <h1 id="contact-title">Контакты <em>KAZA</em></h1>
          : <h2 id="contact-title">Расскажите, что <em>задумали</em></h2>}
        <p>Напишите нам с любой идеей или вопросом. Можно начать с фотографии, которая вам нравится, или спросить, свободна ли ваша дата.</p>
        {contactsPage && <p>На первой встрече бесплатно разберем смету.</p>}
      </div>
      <div className="contact-actions">
        <a className="button primary" href={telegram} target="_blank" rel="noopener noreferrer">
          <TelegramIcon/> Написать в Telegram <Arrow/>
        </a>
        <a className="button paper" href={instagramDirect} target="_blank" rel="noopener noreferrer">
          <InstagramIcon/> Написать в Instagram <Arrow/>
        </a>
        <p>Обычно отвечаем в течение часа.</p>
        <a className="contact-phone" href={'tel:' + phone}>{phoneLabel}</a>
      </div>
    </div>
  </section>;
}
