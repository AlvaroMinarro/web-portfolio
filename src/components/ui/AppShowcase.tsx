import { useRef, useState } from 'react';
import { useLanguage } from '@hooks/index';
import { nextIndex, swipeDirection } from '../../utils/appShowcase';

const BASE_URL = import.meta.env.BASE_URL;

const screens = [
  { id: 'mosaic', src: `${BASE_URL}app-screens/mosaic.webp` },
  { id: 'details', src: `${BASE_URL}app-screens/match-details.webp` },
  { id: 'stats', src: `${BASE_URL}app-screens/stats.webp` },
  { id: 'widget', src: `${BASE_URL}app-screens/widget.webp` },
] as const;

const AppShowcase = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const move = (direction: number) => setActive(index => nextIndex(index, direction, screens.length));

  return (
    <div
      className="app-showcase"
      role="region"
      aria-label={t.projects.showcase.label}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
      onTouchStart={event => {
        const touch = event.touches[0];
        touchStart.current = event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchEnd={event => {
        const touch = event.changedTouches[0];
        if (touchStart.current && touch && event.touches.length === 0) {
          const direction = swipeDirection(touchStart.current.x, touchStart.current.y, touch.clientX, touch.clientY);
          if (direction) move(direction);
        }
        touchStart.current = null;
      }}
      onTouchCancel={() => { touchStart.current = null; }}
    >
      <p className="technical-label showcase-label">{t.projects.showcase.label}</p>
      <div className="showcase-grid">
        {screens.map((screen, index) => (
          <figure className={`showcase-item${index === active ? ' is-active' : ''}`} key={screen.id} aria-hidden={index !== active}>
            <img
              src={screen.src}
              alt=""
              width="720"
              height="1607"
              loading="lazy"
              decoding="async"
              className="showcase-screen"
            />
            <figcaption className="showcase-caption">
              <span className="technical-label">{t.projects.showcase[screen.id].label}</span>
              <span>{t.projects.showcase[screen.id].text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="showcase-controls">
        <button type="button" onClick={() => move(-1)} aria-label={t.projects.showcase.previous}>←</button>
        <span className="technical-label" aria-live="polite" aria-atomic="true">{active + 1} / {screens.length} · {t.projects.showcase[screens[active].id].label}</span>
        <button type="button" onClick={() => move(1)} aria-label={t.projects.showcase.next}>→</button>
      </div>
    </div>
  );
};

export default AppShowcase;
