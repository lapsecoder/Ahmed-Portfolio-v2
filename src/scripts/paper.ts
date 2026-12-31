const reduced = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-sheet]').forEach(card => {
  const sheet = card.querySelector<HTMLElement>('.sheet')!;
  const fold = sheet.querySelector<HTMLElement>('.curl')!;
  let x = 0, y = 0, tx = 0, ty = 0, lift = 0, target = 0, frame = 0;
  const set = (name: string, value: string) => card.style.setProperty('--' + name, value);

  function render() {
    frame = 0;
    x += (tx - x) * .18;
    y += (ty - y) * .18;
    lift += (target - lift) * .16;
    if (!target && lift < .003) {
      card.removeAttribute('style');
      sheet.style.clipPath = '';
      fold.removeAttribute('style');
      return;
    }
    const w = card.clientWidth, h = card.clientHeight;
    const sx = x < 0 ? -1 : 1, sy = y < 0 ? -1 : 1;
    const reach = Math.sqrt(Math.abs(x*y));
    // Reflect a curved outline into the active quadrant. The hit area stays flat.
    const size = 21*(1-lift) + lift*reach*(24+42*reach);
    const bow = lift*(5+reach*12);
    const point = (u:number,v:number) => (sx>0 ? u : w-u)+' '+(sy>0 ? v : h-v);
    sheet.style.clipPath = `path("M${point(0,0)} L${point(w,0)} Q${point(w-bow,h*.64)} ${point(w,h-size)} L${point(w-size,h)} Q${point(w*.64,h-bow)} ${point(0,h)} Z")`;
    fold.style.right = sx>0 ? '0' : 'auto';
    fold.style.bottom = sy>0 ? '0' : 'auto';
    fold.style.left = sx<0 ? '0' : 'auto';
    fold.style.top = sy<0 ? '0' : 'auto';
    set('sx',String(sx)); set('sy',String(sy));
    set('curl',size+'px');
    set('rx',-y*lift*8+'deg'); set('ry',x*lift*7+'deg');
    set('lift',-lift*8+'px');
    set('px',50+x*50+'%'); set('py',50+y*50+'%');
    set('glow','calc(var(--light) * '+lift+')');
    set('dx',-x*lift*10+'px'); set('dy',6+lift*(13-y*7)+'px');
    set('blur',6+lift*9+'px');
    if (Math.max(Math.abs(tx-x),Math.abs(ty-y),Math.abs(target-lift))>.001) schedule();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  // Local offsets account for the sheet's perspective and rotation.
  const face = sheet.querySelector<HTMLElement>('.sheet-face')!;
  const hideLens = () => sheet.classList.remove('is-scanning');
  function scan(event: PointerEvent) {
    if (event.pointerType === 'touch' || event.target !== face ||
        sheet.classList.contains('full-xray')) return hideLens();
    sheet.style.setProperty('--lx', event.offsetX + 'px');
    sheet.style.setProperty('--ly', event.offsetY + 'px');
    sheet.classList.add('is-scanning');
  }
  sheet.addEventListener('pointerover', scan);
  sheet.addEventListener('pointermove', scan);
  sheet.addEventListener('pointerleave', hideLens);
  sheet.addEventListener('focusin', hideLens);
  window.addEventListener('blur', hideLens);

  function relax() {
    hideLens();
    target = 0;
    tx = ty = 0;
    if (lift || frame) schedule();
  }
  function track(e: PointerEvent) {
    if (reduced.matches) return;
    if (e.pointerType==='touch' || sheet.classList.contains('full-xray')) return relax();
    const rect = card.getBoundingClientRect();
    tx = (e.clientX-rect.left)*2/rect.width-1;
    ty = (e.clientY-rect.top)*2/rect.height-1;
    target = 1;
    schedule();
  }
  card.addEventListener('pointerenter',track);
  card.addEventListener('pointermove',track);
  card.addEventListener('pointerleave',relax);
  card.addEventListener('pointercancel',relax);
  card.querySelector('[data-xray-toggle]')?.addEventListener('click',relax);
  reduced.addEventListener('change',relax);
});
