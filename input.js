// Input sentuh (multi-jari) + papan kekunci + tetikus.
export const input = { x: 0, y: 0, lookX: 0, lookY: 0, run: false, steer: 0, gas: false, brake: false };

export function initDriveControls(steer, gas, brake) {
  // Satu ibu jari boleh luncur antara anak panah kiri dan kanan
  const [left, right] = steer.children;
  let id = null;
  const set = v => { input.steer = v; left.classList.toggle('down', v < 0); right.classList.toggle('down', v > 0); };
  const pick = e => { const r = steer.getBoundingClientRect(); set(e.clientX < r.left + r.width / 2 ? -1 : 1); };
  steer.addEventListener('pointerdown', e => { id = e.pointerId; steer.setPointerCapture(id); pick(e); });
  steer.addEventListener('pointermove', e => { if (e.pointerId === id) pick(e); });
  const release = e => { if (e.pointerId === id) { id = null; set(0); } };
  steer.addEventListener('pointerup', release);
  steer.addEventListener('pointercancel', release);
  for (const [el, key] of [[gas, 'gas'], [brake, 'brake']]) {
    const set = v => { input[key] = v; el.classList.toggle('down', v); };
    el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); set(true); });
    el.addEventListener('pointerup', () => set(false));
    el.addEventListener('pointercancel', () => set(false));
    el.addEventListener('contextmenu', e => e.preventDefault());
  }
}
const keys = new Set();

export function initInput(canvas, joystick, stick, onCarKey) {
  let joyId = null, lookId = null, lastX = 0, lastY = 0;

  const moveStick = e => {
    const r = joystick.getBoundingClientRect(), max = r.width / 2 - 12;
    let dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
    const len = Math.hypot(dx, dy);
    if (len > max) { dx *= max / len; dy *= max / len; }
    stick.style.transform = `translate(${dx}px,${dy}px)`;
    input.x = dx / max; input.y = -dy / max;
  };
  const endJoy = e => {
    if (e.pointerId !== joyId) return;
    joyId = null; input.x = input.y = 0; stick.style.transform = '';
  };
  joystick.addEventListener('pointerdown', e => { joyId = e.pointerId; joystick.setPointerCapture(joyId); moveStick(e); });
  joystick.addEventListener('pointermove', e => { if (e.pointerId === joyId) moveStick(e); });
  joystick.addEventListener('pointerup', endJoy);
  joystick.addEventListener('pointercancel', endJoy);

  canvas.addEventListener('pointerdown', e => { lookId = e.pointerId; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(lookId); });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerId !== lookId) return;
    input.lookX += e.clientX - lastX; input.lookY += e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
  });
  const endLook = e => { if (e.pointerId === lookId) lookId = null; };
  canvas.addEventListener('pointerup', endLook);
  canvas.addEventListener('pointercancel', endLook);

  addEventListener('keydown', e => { keys.add(e.code); if (e.code === 'KeyE' && !e.repeat) onCarKey(); });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
}

export function moveAxes(driving = false) {
  const has = (...k) => k.some(c => keys.has(c)) ? 1 : 0;
  const x = (driving ? input.steer : input.x) + has('KeyD', 'ArrowRight') - has('KeyA', 'ArrowLeft');
  const y = (driving ? input.gas - input.brake : input.y) + has('KeyW', 'ArrowUp') - has('KeyS', 'ArrowDown');
  const len = driving ? 1 : Math.max(1, Math.hypot(x, y));
  return { x: x / len, y: y / len, run: input.run || has('ShiftLeft', 'ShiftRight') === 1 };
}
