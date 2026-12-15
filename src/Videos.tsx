import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { SiInstagram, SiTiktok } from 'react-icons/si';

const videos = [
  {
    id: '7682881146522291476',
    platform: 'TikTok',
    title: 'La cámara escondida de los lunes',
    href: 'https://www.tiktok.com/@tacochido.pe/video/7682881146522291476',
    embed: 'https://www.tiktok.com/player/v1/7682881146522291476?autoplay=0',
    poster: '/taco-tiktok-lunes.jpg',
    posterWebp: '/taco-tiktok-lunes.webp',
    width: 720,
    height: 961,
    theme: 'gold',
  },
  {
    id: 'DeCjlF_JTfm',
    platform: 'Instagram',
    title: 'Desde Taco Chido',
    href: 'https://www.instagram.com/reel/DeCjlF_JTfm/',
    embed: 'https://www.instagram.com/reel/DeCjlF_JTfm/embed/',
    poster: '/taco-instagram-1.jpg',
    posterWebp: '/taco-instagram-1.webp',
    width: 540,
    height: 960,
    theme: 'red',
  },
  {
    id: 'DeSlCF-JRwL',
    platform: 'Instagram',
    title: 'Más de Taco Chido',
    href: 'https://www.instagram.com/reel/DeSlCF-JRwL/',
    embed: 'https://www.instagram.com/reel/DeSlCF-JRwL/embed/',
    poster: '/taco-instagram-2.jpg',
    posterWebp: '/taco-instagram-2.webp',
    width: 540,
    height: 960,
    theme: 'ink',
  },
] as const;

export default function Videos() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section className="videos" aria-labelledby="videos-heading">
      <div className="section-head">
        <h2 id="videos-heading">Así se vive lo chido</h2>
        <span>DESLIZA PARA VER →</span>
      </div>
      <div className="videos__list" role="list" aria-label="Videos de Taco Chido">
        {videos.map(video => (
          <article className="video-preview" key={video.id} role="listitem">
            <div className={`video-frame video-frame--${video.theme}`}>
              {active === video.id ? (
                <>
                  <iframe
                    title={`${video.title} en ${video.platform}`}
                    src={video.embed}
                    loading="lazy"
                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                  <button
                    type="button"
                    className="video-close"
                    onClick={() => setActive(null)}
                    aria-label={`Cerrar video ${video.title}`}
                  >
                    Cerrar video ×
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="video-cover"
                  onClick={() => setActive(video.id)}
                  aria-label={`Cargar video ${video.title} de ${video.platform}`}
                >
                  <picture>
                    <source srcSet={video.posterWebp} type="image/webp" />
                    <img
                      className="video-cover__poster"
                      src={video.poster}
                      alt={`Vista previa de ${video.title}`}
                      width={video.width}
                      height={video.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <span className="video-cover__play">
                    <Play size={25} fill="currentColor" aria-hidden="true" />
                  </span>
                  <span className="video-cover__label">Ver video de {video.platform}</span>
                </button>
              )}
            </div>
            <a
              className="video-preview__caption"
              href={video.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir ${video.title} en ${video.platform}`}
            >
              <span className="video-preview__platform">
                {video.platform === 'TikTok'
                  ? <SiTiktok size={15} aria-hidden="true" />
                  : <SiInstagram size={15} aria-hidden="true" />}
                {video.platform}
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
              <strong>{video.title}</strong>
            </a>
          </article>
        ))}
      </div>
      <p className="videos__note">También puedes abrir cada publicación directamente en su red social.</p>
    </section>
  );
}
