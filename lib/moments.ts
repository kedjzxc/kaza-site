// The same gallery runs in the static site and the standalone HTML preview.
const captions = [
  'Жених и невеста выглядывают из-за двери',
  'Поцелуй молодожёнов в свете искр',
  'Участники турслёта поднимают красный флаг',
  'Жених целует невесту на закате',
  'Молодожёны в тёмных очках у самолёта',
  'Жених и невеста смеются в саду',
  'Невеста с букетом тёмно-красных цветов',
  'Двое участников турслёта на сапборде',
  'Невеста целует жениха в щёку',
  'Свадебная церемония в солнечном саду',
  'Друзья подбрасывают жениха в воздух',
  'Новобрачные за столом с красными цветами',
  'Участница турслёта отдыхает под соснами',
  'Молодожёны обнимаются и смеются',
  'Жених и невеста у свадебного торта',
  'Гости осыпают молодожёнов лепестками после церемонии',
  'Жених и невеста смотрят друг на друга',
  'Друзья на вечерней программе турслёта',
  'Невеста с букетом обнимает девочек',
  'Молодожёны на чёрно-белом свадебном портрете',
  'Лида и Максим среди цветов в саду',
  'Молодожёны целуются за рамкой в форме сердца',
  'Участники турслёта смотрят праздничный салют',
  'Невеста в солнечных очках смеётся в объятиях жениха',
  'Друзья поднимают руки на общей фотографии с молодожёнами',
];

export function startMoments(root: HTMLElement, offline?: Record<string, string>) {
  const view = root.querySelector<HTMLElement>('.moments-window')!;
  const track = root.querySelector<HTMLElement>('.moments-track')!;
  const toggle = root.querySelector<HTMLButtonElement>('.motion')!;
  const status = root.querySelector<HTMLElement>('.sr-only')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = { signal: events.signal };
  const photos = new Map<number, HTMLImageElement>();
  const wrap = (index: number) => (index % captions.length + captions.length) % captions.length;

  // Keep the position in slide units across resizes and wrap only the photo index.
  let position = 0, first = NaN, step = 0, count = 0;
  let target: number | null = null;
  let drag: { id: number; x: number; start: number } | null = null;
  let visible = false, hovering = false, paused = reduce.matches;
  let frame = 0, last = 0;

  function photo(index: number) {
    const id = wrap(index);
    const cached = photos.get(id);
    if (cached) return cached;
    const img = new Image();
    img.alt = captions[id];
    img.decoding = 'async';
    const name = String(id + 1).padStart(2, '0') + '.webp';
    const path = root.dataset.path!;
    if (offline) {
      img.src = offline[path + name];
    } else {
      img.sizes = Math.ceil(step - parseFloat(getComputedStyle(track).columnGap)) + 'px';
      img.srcset = path + 'small/' + name + ' 360w, ' + path + name + ' 720w';
      img.src = path + name;
    }
    photos.set(id, img);
    return img;
  }

  function paint() {
    // One picture to the left, the visible row and two pictures to the right.
    const start = Math.floor(position);
    if (first !== start) {
      first = start;
      track.replaceChildren(...Array.from({ length: count + 3 }, (_, i) => photo(first + i - 1)));
    }
    track.style.transform = 'translate3d(' + (-(position - first + 1) * step) + 'px,0,0)';
  }

  function resize() {
    count = Number(getComputedStyle(root).getPropertyValue('--cards'));
    step = track.getBoundingClientRect().width / count;
    if (!step) return;
    if (!offline) {
      const size = Math.ceil(step - parseFloat(getComputedStyle(track).columnGap)) + 'px';
      photos.forEach(img => { img.sizes = size; });
    }
    first = NaN;
    paint();
  }

  function schedule() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !drag && (target !== null || (!paused && !hovering))) {
      frame = requestAnimationFrame(advance);
    }
  }

  function advance(now: number) {
    const dt = Math.min(50, now - last);
    last = now;
    if (target !== null) {
      position += (target - position) * (1 - Math.exp(-dt / 85));
      if (Math.abs(target - position) < .002) {
        position = target;
        target = null;
      }
    } else if (step) {
      position += .026 * dt / step;
    }
    paint();
    schedule();
  }

  function setPaused(value: boolean) {
    paused = value;
    toggle.toggleAttribute('data-paused', paused);
    toggle.setAttribute('aria-label', paused ? 'Включить прокрутку' : 'Приостановить прокрутку');
    schedule();
  }

  function move(to: number) {
    const id = wrap(to);
    status.textContent = (id + 1) + ' из ' + captions.length + '. ' + captions[id];
    if (reduce.matches || !visible) {
      position = to;
      target = null;
      paint();
    } else {
      target = to;
    }
    schedule();
  }

  function shift(direction: number) {
    move(Math.round(target ?? position) + direction);
  }

  function release(event: PointerEvent) {
    if (drag?.id !== event.pointerId) return;
    const delta = position - drag.start;
    const start = Math.round(drag.start);
    drag = null;
    move(Math.abs(delta) > .12 ? start + Math.sign(delta) : start);
  }

  root.querySelector('.previous')!.addEventListener('click', () => shift(-1), options);
  root.querySelector('.next')!.addEventListener('click', () => shift(1), options);
  toggle.addEventListener('click', () => setPaused(!paused), options);
  root.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    shift(e.key === 'ArrowLeft' ? -1 : 1);
  }, options);
  view.addEventListener('pointerenter', e => { hovering = e.pointerType === 'mouse'; schedule(); }, options);
  view.addEventListener('pointerleave', () => { hovering = false; schedule(); }, options);
  view.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    view.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, start: position };
    target = null;
    schedule();
  }, options);
  view.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId || !step) return;
    position = drag.start + (drag.x - e.clientX) / step;
    paint();
  }, options);
  view.addEventListener('lostpointercapture', release, options);
  reduce.addEventListener('change', () => setPaused(reduce.matches), options);
  document.addEventListener('visibilitychange', schedule, options);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  const sizes = new ResizeObserver(resize);
  setPaused(paused);
  resize();
  sizes.observe(track);
  visibility.observe(view);
  return () => {
    events.abort();
    cancelAnimationFrame(frame);
    visibility.disconnect();
    sizes.disconnect();
  };
}
