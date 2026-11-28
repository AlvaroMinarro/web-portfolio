import { useLanguage } from '@hooks/index';

const BASE_URL = import.meta.env.BASE_URL;

const screens = [
  { id: 'mosaic', src: `${BASE_URL}app-screens/mosaic.webp` },
  { id: 'details', src: `${BASE_URL}app-screens/match-details.webp` },
  { id: 'stats', src: `${BASE_URL}app-screens/stats.webp` },
  { id: 'widget', src: `${BASE_URL}app-screens/widget.webp` },
] as const;

const AppShowcase = () => {
  const { t } = useLanguage();

  return (
    <div className="app-showcase">
      <p className="technical-label showcase-label">{t.projects.showcase.label}</p>
      <div className="showcase-grid">
        {screens.map(screen => (
          <figure className="showcase-item" key={screen.id}>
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
    </div>
  );
};

export default AppShowcase;
