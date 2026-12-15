import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { SiInstagram, SiTiktok, SiWhatsapp } from 'react-icons/si';
import { FcGoogle } from 'react-icons/fc';
import Videos from './Videos';

const phone = '946247918';
const whatsapp = `https://wa.me/51${phone}`;
const pedidosYa = 'https://www.pedidosya.com.pe/restaurantes/lima/taco-chido-dd2ee674-2ea3-47fa-a6a7-b3bde308f135-menu?origin=shop_list';
const rappi = 'https://www.rappi.com.pe/restaurantes/111936-taco-chido';
const instagram = 'https://www.instagram.com/tacochido.pe/';
const tiktok = 'https://www.tiktok.com/@tacochido.pe';
const review = 'https://search.google.com/local/writereview?placeid=ChIJaVtVQQDJBZERRWH6wvIGaGE';
const mapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62419.513890942835!2d-77.07582153243418!3d-12.097112274915386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c90041555b69%3A0x616806f2c2fa6145!2sTaco%20Chido!5e0!3m2!1ses-419!2spe!4v1792779300412!5m2!1ses-419!2spe';
const mapLink = 'https://www.google.com/maps/search/?api=1&query=Taco+Chido&query_place_id=ChIJaVtVQQDJBZERRWH6wvIGaGE';

const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
const flipEase = 'cubic-bezier(0.65, 0, 0.35, 1)';
const isMobile = () => window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mediaQuery.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function MovingDots() {
  return (
    <div className="intro__dots" aria-hidden="true">
      {[0, 1, 2, 3].map(index => (
        <span
          key={index}
          className="intro__dot"
          style={{ animationDelay: `${-index * 0.501}s` }}
        />
      ))}
    </div>
  );
}

function Intro() {
  const reduced = usePrefersReducedMotion();
  const scopeRef = useRef<HTMLDivElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(() => {
    const force = new URLSearchParams(window.location.search).get('splash');
    if (isMobile() || force === '1' || force === 'true' || force === 'full') return true;
    try { return !sessionStorage.getItem('taco_chido_splash_seen'); } catch { return true; }
  });

  const finish = useCallback(() => {
    if (!isMobile()) {
      try { sessionStorage.setItem('taco_chido_splash_seen', 'true'); } catch { /* Storage is optional. */ }
    }
    setVisible(false);
  }, []);

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!visible || !scope) return;
    const headerLogo = document.getElementById('header-taco-chido-logo');
    const content = document.getElementById('app-content');
    const previousOverflow = document.body.style.overflow;
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    const previousScrollRestoration = history.scrollRestoration;
    const previousOpacity = headerLogo?.style.opacity ?? '';
    const previousInert = content?.inert ?? false;
    document.documentElement.style.scrollBehavior = 'auto';
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    if (headerLogo) headerLogo.style.opacity = '0';
    if (content) content.inert = true;
    document.body.style.overflow = 'hidden';
    skipButtonRef.current?.focus({ preventScroll: true });

    const logo = scope.querySelector('.intro__logo') as HTMLElement | null;
    const logoFace = scope.querySelector('.intro__logo-face') as HTMLElement | null;
    const question = scope.querySelector('.intro__question') as HTMLElement | null;
    const dots = scope.querySelector('.intro__dots') as HTMLElement | null;
    const red = scope.querySelector('.intro__red') as HTMLElement | null;

    const source = logo?.getBoundingClientRect();
    const target = headerLogo?.getBoundingClientRect();
    const dx = target && source ? target.left - source.left : 0;
    const dy = target && source ? target.top - source.top : 0;
    const scale = target && source && source.height > 0 && target.height > 0
      ? target.height / source.height
      : 1;

    let cancelled = false;
    const animations: Animation[] = [];
    const run = (
      element: Element | null,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      if (!element || typeof element.animate !== 'function') return;
      animations.push(element.animate(keyframes, options));
    };

    const headerReveal = headerLogo && !reduced && typeof headerLogo.animate === 'function'
      ? headerLogo.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 6600, duration: 100, fill: 'forwards', easing: 'ease-out' })
      : null;

    if (reduced) {
      run(logo, [{ opacity: 0 }, { opacity: 1 }], { duration: 150, fill: 'forwards', easing: 'ease' });
      run(logo, [{ opacity: 1 }, { opacity: 0 }], { delay: 550, duration: 150, fill: 'forwards', easing: 'ease' });
      run(question, [{ opacity: 0 }, { opacity: 1 }], { delay: 700, duration: 150, fill: 'forwards', easing: 'ease' });
      run(question, [{ opacity: 1 }, { opacity: 0 }], { delay: 2200, duration: 150, fill: 'forwards', easing: 'ease' });
    } else {
      run(dots, [{ opacity: 1 }, { opacity: 0 }], { delay: 3200, duration: 250, fill: 'forwards', easing: 'ease' });
      run(logo, [{ opacity: 0, transform: 'scale(0.94)' }, { opacity: 1, transform: 'scale(1)' }], { delay: 3400, duration: 300, fill: 'forwards', easing: ease });
      run(logoFace, [{ transform: 'rotateX(0deg)', opacity: 1 }, { transform: 'rotateX(-90deg)', opacity: 0 }], { delay: 4250, duration: 400, fill: 'forwards', easing: flipEase });
      run(question, [{ opacity: 0, transform: 'rotateX(85deg) translateY(8px)' }, { opacity: 1, transform: 'rotateX(0deg) translateY(0px)' }], { delay: 4480, duration: 420, fill: 'forwards', easing: ease });
      run(question, [{ opacity: 1, transform: 'rotateX(0deg) translateY(0px)' }, { opacity: 0, transform: 'translateY(-8px)' }], { delay: 5800, duration: 250, fill: 'forwards', easing: 'ease' });
      run(logoFace, [{ transform: 'rotateX(-90deg)', opacity: 0 }, { transform: 'rotateX(0deg)', opacity: 1 }], { delay: 6020, duration: 120, fill: 'forwards', easing: 'ease' });
      run(logo, [{ opacity: 1, transform: 'scale(1)' }, { opacity: target ? 1 : 0, transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})` }], { delay: 6050, duration: 550, fill: 'forwards', easing: ease });
      run(red, [{ opacity: 1 }, { opacity: 0 }], { delay: 6050, duration: 650, fill: 'forwards', easing: ease });
    }

    Promise.all(animations.map(animation => animation.finished))
      .then(() => { if (!cancelled) finish(); })
      .catch(() => { /* Animation cancelled on unmount or skip. */ });

    const handleEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') finish(); };
    window.addEventListener('keydown', handleEscape);
    window.addEventListener('orientationchange', finish);
    return () => {
      cancelled = true;
      animations.forEach(animation => animation.cancel());
      headerReveal?.cancel();
      if (headerLogo) headerLogo.style.opacity = previousOpacity;
      if (content) content.inert = previousInert;
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
      history.scrollRestoration = previousScrollRestoration;
      window.removeEventListener('keydown', handleEscape);
      window.removeEventListener('orientationchange', finish);
    };
  }, [visible, reduced, finish]);

  if (!visible) return null;
  return (
    <div
      ref={scopeRef}
      className="intro"
      role="dialog"
      aria-modal="true"
      aria-label="Bienvenido a Taco Chido"
      aria-describedby="intro-slogan"
      onClick={finish}
    >
      <p id="intro-slogan" className="sr-only">Un taco chido al día es la clave de la alegría.</p>
      <div className="intro__red" />
      <div className="intro__stage" aria-hidden="true">
        {!reduced && <MovingDots />}
        <div className="intro__logo">
          <span className="intro__logo-face">
            <picture>
              <source srcSet="/taco-chido-logo-cream.webp" type="image/webp" />
              <img src="/taco-chido-logo-cream.png" alt="" width={1079} height={568} decoding="async" />
            </picture>
          </span>
        </div>
        <p className="intro__question">
          <span>UN TACO CHIDO AL DÍA</span>
          <span>ES LA CLAVE</span>
          <span>DE LA ALEGRÍA</span>
        </p>
      </div>
      <button
        ref={skipButtonRef}
        type="button"
        className="intro__skip"
        onClick={event => {
          event.stopPropagation();
          finish();
        }}
      >
        Toca para comenzar
      </button>
    </div>
  );
}

function App() {
  return (
    <>
      <Intro />
      <div className="page-shell" id="app-content">
        <main className="profile-card">
          <div className="profile-card__top" aria-hidden="true"><span>TACO CHIDO / TAQUERÍA</span><span>ENLACES OFICIALES</span></div>
          <header className="hero">
            <span className="hero__stamp" aria-hidden="true">BIEN<br />CHIDO</span>

            <picture>
              <source srcSet="/taco-chido-logo-cream.webp" type="image/webp" />
              <img
                src="/taco-chido-logo-cream.png"
                alt="Taco Chido"
                className="hero__logo"
                id="header-taco-chido-logo"
                width={1079}
                height={568}
                decoding="async"
                {...({ fetchpriority: 'high' } as Record<string, string>)}
              />
            </picture>
            <p className="hero__handle">@tacochido.pe</p><div className="hero__ribbon" aria-hidden="true">CON CALLE · CON SALSA · CON SAZÓN</div>
          </header>

          <div className="profile-content">
            <div className="intro-copy">
              <p className="intro-copy__eyebrow">TACO CHIDO PARA GENTE CHIDA</p>
              <h1>Sin floro. Con sazón.</h1>
              <p>El antojo empieza aquí.</p>
            </div>

            <section className="actions" aria-label="Pide en Taco Chido">
              <a className="action action--primary" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <SiWhatsapp size={22} aria-hidden="true" />
                <span>Pide tus tacos</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </section>

            <section className="delivery" aria-labelledby="delivery-heading">
              <div className="section-head">
                <h2 id="delivery-heading">Pide por delivery</h2>
                <span>APPS OFICIALES</span>
              </div>
              <div className="delivery__links">
                <a className="action action--delivery" href={pedidosYa} target="_blank" rel="noopener noreferrer">
                  <span className="delivery__logo" aria-hidden="true">
                    <img src="/pedidosya-logo.svg" alt="" width={154} height={35} decoding="async" />
                  </span>
                  <span>Encuéntranos en PedidosYa aquí</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
                <a className="action action--delivery" href={rappi} target="_blank" rel="noopener noreferrer">
                  <span className="delivery__logo delivery__logo--rappi" aria-hidden="true">
                    <img src="/rappi-logo.svg" alt="" width={100} height={42} decoding="async" />
                  </span>
                  <span>Búscanos en Rappi aquí</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
              </div>
            </section>

            <section className="social" aria-label="Redes sociales">
              <div className="section-head"><h2>La calle está en redes</h2><span>@tacochido.pe</span></div>
              <div className="social__links">
                <a className="action" href={instagram} target="_blank" rel="noopener noreferrer">
                  <SiInstagram size={21} aria-hidden="true" />
                  <span>Instagram</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
                <a className="action" href={tiktok} target="_blank" rel="noopener noreferrer">
                  <SiTiktok size={21} aria-hidden="true" />
                  <span>TikTok</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
              </div>
            </section>

            <a className="review-link" href={review} target="_blank" rel="noopener noreferrer">
              <span className="review-link__icon"><FcGoogle size={25} aria-hidden="true" /></span>
              <span><strong>¿Ya nos probaste?</strong><small>Deja tu opinión en Google</small></span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>

            <div className="hours"><Clock size={20} aria-hidden="true" /><span><strong>Horario del viernes</strong><span>12:30 p. m. a 10:30 p. m.</span></span></div>

            <section className="location" aria-labelledby="location-heading">
              <div className="section-head"><h2 id="location-heading">Nos vemos en el barrio</h2></div>
              <iframe
                src={mapEmbed}
                title="Ubicación de Taco Chido en Google Maps"
                width="400"
                height="300"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <a className="map-link" href={mapLink} target="_blank" rel="noopener noreferrer"><MapPin size={17} aria-hidden="true" />Cómo llegar a Taco Chido<ArrowUpRight size={17} aria-hidden="true" /></a>
            </section>

            <Videos />

          </div>

          <footer className="footer"><span>TACO CHIDO</span><a href="tel:+51946247918">Llámanos: 946 247 918</a></footer>
        </main>
      </div>
    </>
  );
}

export default App;
