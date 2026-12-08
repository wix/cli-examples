import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { FC, KeyboardEvent, PointerEvent } from 'react';
import clsx from 'clsx';
import { EditorContext } from './image-carousel.context';
import { useCarousel } from './image-carousel.data';
import type { ImageCarouselProps } from './image-carousel.props';
import type { Slide } from '../../../../lib/slides-types';
import styles from './image-carousel.module.css';

const SWIPE_THRESHOLD_PX = 50;

/**
 * Shown (invisibly on the live site) until real slides are available. Rendering the full structure
 * keeps the layout stable while loading and lets the manifest generator see every element.
 */
const PLACEHOLDER_SLIDES: Slide[] = [
  { _id: 'placeholder', title: 'Title', description: 'Description', imageUrl: '', buttonText: 'Button', buttonUrl: '#' },
];

/** Only http(s), mailto, tel and relative links are allowed as button targets. */
function safeHref(value: string): string | undefined {
  const url = value.trim();
  if (!url) return undefined;
  if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
  if (/^(\/|#|\.\.?\/)/.test(url)) return url;
  return undefined;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent): void => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

const Arrow: FC<{ direction: 'prev' | 'next' }> = ({ direction }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
    <path
      d={direction === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ImageCarousel: FC<ImageCarouselProps> = ({ id, className, carouselId }) => {
  const { isEditor } = useContext(EditorContext);
  const state = useCarousel(carouselId);
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const swipeStart = useRef<number | null>(null);

  const data = state.status === 'loaded' && state.data.status === 'ok' ? state.data : undefined;
  const slides = data?.slides ?? PLACEHOLDER_SLIDES;
  const count = data ? slides.length : 0;
  const delayMs = Math.max(1, data?.interval ?? 5) * 1000;
  const autoplay = Boolean(data?.autoplay) && !reducedMotion;
  const paused = hovered || focused || pageHidden;

  // Start from the first slide whenever another carousel is selected or its slides change.
  useEffect(() => {
    setIndex(0);
  }, [carouselId, count]);

  useEffect(() => {
    const onVisibility = (): void => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (!autoplay || paused || count < 2) return undefined;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), delayMs);
    return () => window.clearInterval(timer);
  }, [autoplay, paused, count, delayMs]);

  const go = useCallback(
    (delta: number) => {
      if (count > 0) setIndex((i) => (i + delta + count) % count);
    },
    [count],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === 'ArrowLeft') go(-1);
    else if (event.key === 'ArrowRight') go(1);
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.pointerType !== 'mouse') swipeStart.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>): void => {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) go(delta < 0 ? 1 : -1);
  };

  const pending = state.status === 'unselected' || state.status === 'loading';
  let hint = '';
  if (!data) {
    if (state.status === 'unselected') hint = 'Select a carousel to display. Click Settings to choose one.';
    else if (state.status === 'loading') hint = 'Loading carousel…';
    else if (state.status === 'error') hint = 'Could not load the carousel. Try again later.';
    else if (state.status === 'loaded' && state.data.status === 'not-found')
      hint = 'The selected carousel no longer exists. Choose another one in Settings.';
    else if (state.status === 'loaded' && state.data.status === 'inactive')
      hint = 'The selected carousel is inactive. Activate it in Gallery Manager to show it on your site.';
    else hint = 'This carousel has no active items yet. Add items in Gallery Manager.';

    // Visitors never see setup problems (the component takes no space once it is known to be empty).
    if (!isEditor && !pending) return null;
  }

  return (
    <div
      id={id}
      className={clsx('image-carousel', styles.imageCarousel, !data && styles.pending, !data && !isEditor && styles.concealed, className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={data?.title ?? 'Image carousel'}
      tabIndex={data ? 0 : -1}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        swipeStart.current = null;
      }}
    >
      {slides.map((slide, i) => {
        const href = safeHref(slide.buttonUrl);
        const active = i === index;
        return (
          <div
            key={slide._id}
            className={clsx(styles.slide, active && styles.slideActive)}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!data || !active}
          >
            {slide.imageUrl && (
              <img
                className={styles.image}
                src={slide.imageUrl}
                alt={slide.title}
                loading={i === 0 ? 'eager' : 'lazy'}
                draggable={false}
              />
            )}
            <div className={styles.caption} aria-live={autoplay && !paused ? 'off' : 'polite'}>
              <h2 className={clsx('carousel-title', styles.title)}>{slide.title}</h2>
              {slide.description && (
                <p className={clsx('carousel-description', styles.description)}>{slide.description}</p>
              )}
              {slide.buttonText && href && (
                <a
                  className={clsx('carousel-button', styles.button)}
                  href={href}
                  tabIndex={data && active ? 0 : -1}
                  {...(/^https?:/i.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {slide.buttonText}
                </a>
              )}
            </div>
          </div>
        );
      })}

      {hint && <p className={styles.hint}>{hint}</p>}

      {count > 1 && (
        <>
          <button
            type="button"
            className={clsx(styles.arrow, styles.arrowPrev)}
            aria-label="Previous slide"
            onClick={() => go(-1)}
          >
            <Arrow direction="prev" />
          </button>
          <button
            type="button"
            className={clsx(styles.arrow, styles.arrowNext)}
            aria-label="Next slide"
            onClick={() => go(1)}
          >
            <Arrow direction="next" />
          </button>
          <div className={styles.dots}>
            {slides.map((slide, i) => (
              <button
                key={slide._id}
                type="button"
                className={clsx(styles.dot, i === index && styles.dotActive)}
                aria-label={`Go to slide ${i + 1}: ${slide.title}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageCarousel;
