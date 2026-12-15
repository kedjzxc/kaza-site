export function Logo() {
  return (
    <svg aria-hidden="true" className="logo" viewBox="0 0 112 48" fill="currentColor">
      <path d="M1 4h9v16L20 4h10L18 23l12 21H19L10 27v17H1z" />
      <path fillRule="evenodd" d="M27 44 35 4h13l8 40H46l-1-8H36l-1 8zm11-16h6l-3-17z"/>
      <path d="M55 4h27v7L66 36h16v8H54v-7l16-25H55z" />
      <path fillRule="evenodd" d="M81 44 89 4h13l8 40h-10l-1-8h-9l-1 8zm11-16h6l-3-17z"/>
    </svg>
  );
}

export function Underline() {
  return <svg className="ink" viewBox="0 0 454 31" fill="currentColor" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1 22Q100 0 277 2Q392 1 445 10Q452 11 453 14Q448 13 423 12Q438 14 432 15Q232 3 23 30Q11 31 16 27L4 28Q-2 28 1 22Z"/>
  </svg>;
}
