/**
 * Smooth scrolling and on-scroll animation.
 *
 * In the markup:
 *   data-reveal   fades and lifts the element in when it is seen. Add style="--i:2" to delay it.
 *   data-words    raises the words of a <Words /> heading when it is seen
 *   data-scrub    lights up the words of a <Words /> heading as the visitor scrolls
 *   data-count    counts up to the number when it is seen (data-from sets the start)
 *
 * Visitors who ask their device for reduced motion get the page without any of it.
 */
import Lenis from 'lenis';

const root = document.documentElement;

if (root.classList.contains('motion')) {
  root.classList.add('motion-ready');

  const lenis = new Lenis({ autoRaf: true, lerp: 0.09, prevent: () => Boolean(document.querySelector('dialog[open]')) });

  // ---- links to a section on this page
  // They stop below the menu, using scroll-padding-top and scroll-margin-top from the styles.
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!link || link.target || link.origin !== location.origin || link.pathname !== location.pathname) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;

    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    // Start from where the page really is, in case something else has just moved it.
    lenis.reset();
    lenis.scrollTo(target, { force: true, lock: true, duration: 1.2 });
    // Moves keyboard focus along with the page.
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  // ---- counting numbers
  const countUp = (element: HTMLElement) => {
    const final = element.textContent!.trim();
    const target = Number(final.replace(/,/g, ''));
    const start = Number((element.dataset.from ?? '0').replace(/,/g, ''));
    if (Number.isNaN(target) || Number.isNaN(start)) return;

    const decimals = final.split('.')[1]?.length ?? 0;
    const format = new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const duration = 2400;
    let began: number | undefined;

    const tick = (now: number) => {
      began ??= now;
      const progress = Math.min((now - began) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = progress < 1 ? format.format(start + (target - start) * eased) : final;
      if (progress < 1) requestAnimationFrame(tick);
    };
    element.textContent = format.format(start);
    requestAnimationFrame(tick);
  };

  // ---- things that happen once, when they are first seen
  /** `margin` is how far above the bottom of the screen the element must be. */
  const whenSeen = (selector: string, margin: string, action?: (element: HTMLElement) => void) => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.classList.add('is-in');
          action?.(target as HTMLElement);
        }
      },
      { rootMargin: `0px 0px -${margin} 0px` },
    );
    document.querySelectorAll(selector).forEach((element) => observer.observe(element));
  };
  whenSeen('[data-reveal], [data-words]', '10%');
  whenSeen('[data-count]', '20%', countUp);

  // ---- headings that light up with the scroll
  const scrubbed = [...document.querySelectorAll<HTMLElement>('[data-scrub]')].map((heading) => ({
    heading,
    words: [...heading.querySelectorAll<HTMLElement>('.word_inner')],
  }));
  const scrub = () => {
    for (const { heading, words } of scrubbed) {
      const { top, height } = heading.getBoundingClientRect();
      const from = innerHeight * 0.85;
      const to = innerHeight * 0.4 - height / 2;
      const progress = Math.min(Math.max((from - top) / (from - to), 0), 1) * (words.length + 2);
      words.forEach((word, index) => {
        word.style.opacity = String(0.16 + 0.84 * Math.min(Math.max((progress - index) / 2, 0), 1));
      });
    }
  };
  if (scrubbed.length) {
    scrub();
    lenis.on('scroll', scrub);
    addEventListener('resize', scrub);
  }
}
