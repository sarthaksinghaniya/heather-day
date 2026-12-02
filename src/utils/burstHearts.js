const SYMBOLS = ['♥', '🍷', '✨', '🌹', '♡'];
const COLORS = ['#f5c3cf', '#e6bf8e', '#ff8aa8', '#fff4f6', '#d6456b'];

export function burstHearts(event, count = 14) {
  const rect = event?.currentTarget?.getBoundingClientRect?.();
  const originX = event?.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
  const originY = event?.clientY || (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);

  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('span');
    el.className = 'burst-particle';
    el.textContent = SYMBOLS[i % SYMBOLS.length];
    el.style.color = COLORS[i % COLORS.length];
    el.style.left = `${originX}px`;
    el.style.top = `${originY}px`;

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 55 + Math.random() * 95;
    el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    el.style.setProperty('--ty', `${Math.sin(angle) * dist - 30}px`);
    el.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 180)}deg`);

    document.body.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 1100);
  }
}
