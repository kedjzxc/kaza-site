export function Logo() {
  return (
    <svg aria-hidden="true" className="logo" viewBox="0 0 127 48" fill="currentColor">
      <path d="M1 4h9v16L20 4h10L18 23l12 21H19L10 27v17H1z" />
      <path fillRule="evenodd" d="M27 44 35 4h13l8 40H46l-1-8H36l-1 8zm11-16h6l-3-17z"/>
      <path d="M55 4h27v7L66 36h16v8H54v-7l16-25H55z" />
      <path fillRule="evenodd" d="M81 44 89 4h13l8 40h-10l-1-8h-9l-1 8zm11-16h6l-3-17z"/>
      <g transform="translate(116 10) rotate(12)"><path d="M-1.6-9h3.2v18h-3.2zM-9-1.6H9v3.2H-9z"/><path transform="rotate(45)" d="M-1.6-9h3.2v18h-3.2zM-9-1.6H9v3.2H-9z"/></g>
    </svg>
  );
}

export function Arrow({ direction = 'up-right', size = 22 }: { direction?: 'up-right' | 'right' | 'left' | 'down' | 'up' | 'down-right'; size?: number }) {
  const turn = { 'up-right': -45, right: 0, left: 180, down: 90, up: -90, 'down-right': 45 };
  return <svg className="arrow" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M2.8 12H21M13 4l8 8-8 8" transform={'rotate(' + turn[direction] + ' 12 12)'} />
  </svg>;
}

export function Heart() {
  return <svg className="heart" viewBox="0 0 103 86" fill="none" aria-hidden="true">
    <path d="M48 77C44 62 12 36 11 19 10 5 31 5 44 23L50 34C52 26 70 3 84 9 101 16 79 48 53 73L42 82" stroke="currentColor" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

export function Underline() {
  return <svg className="ink" viewBox="0 0 454 31" fill="currentColor" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1 22Q100 0 277 2Q392 1 445 10Q452 11 453 14Q448 13 423 12Q438 14 432 15Q232 3 23 30Q11 31 16 27L4 28Q-2 28 1 22Z"/>
  </svg>;
}

export function Rays() {
  return <svg className="rays" viewBox="0 0 62 62" fill="none" aria-hidden="true"><path d="M9 34 14 3 20 4 14 36ZM23 38 46 12 51 17 26 42ZM32 50 58 43 60 49 33 55Z" fill="currentColor"/></svg>;
}
