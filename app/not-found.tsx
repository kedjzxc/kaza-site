import { Header } from '@/components/header';
import { assetPath } from '@/lib/paths';
export default function Missing() {
  return <><Header homeContact/><main id="main" className="frame subpage legal"><p className="eyebrow">404</p><h1>Страница не найдена</h1><a className="button primary" href={assetPath('/')}>Вернуться на главную</a></main></>;
}
