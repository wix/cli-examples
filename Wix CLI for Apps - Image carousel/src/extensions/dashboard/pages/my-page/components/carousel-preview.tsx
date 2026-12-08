import { useEffect, useState, type FC } from 'react';
import { Badge, Box, Button, Heading, IconButton, Text } from '@wix/design-system';
import { ChevronLeft, ChevronRight } from '@wix/wix-ui-icons-common';
import { toImageSrc } from '../../../shared/media.ts';
import type { CarouselItem } from '../../../shared/types.ts';

interface Props {
  slides: CarouselItem[];
  autoplay: boolean;
  intervalSeconds: number;
}

const arrowStyle = (side: 'left' | 'right') => ({
  position: 'absolute' as const,
  top: '50%',
  transform: 'translateY(-50%)',
  [side]: 12,
});

export const CarouselPreview: FC<Props> = ({ slides, autoplay, intervalSeconds }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const current = slides[index] ?? slides[0];
  const delayMs = Math.max(1, Number.isFinite(intervalSeconds) ? intervalSeconds : 1) * 1000;

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [count, index]);

  useEffect(() => {
    if (!autoplay || paused || count < 2) return undefined;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), delayMs);
    return () => window.clearInterval(timer);
  }, [autoplay, paused, count, delayMs]);

  if (!current) return null;
  const go = (delta: number): void => setIndex((i) => (i + delta + count) % count);

  return (
    <Box direction="vertical" gap="SP2">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Carousel preview"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{ position: 'relative', width: '100%', aspectRatio: '2 / 1', borderRadius: 12, overflow: 'hidden', background: '#162d3d' }}
      >
        <img
          key={current._id}
          src={toImageSrc(current.image)}
          alt={current.title}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          aria-live={autoplay && !paused ? 'off' : 'polite'}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            padding: '48px 60px 42px',
            background: 'linear-gradient(to top, rgba(22, 45, 61, 0.85), rgba(22, 45, 61, 0))',
          }}
        >
          <Box direction="vertical" gap="SP2" align="left">
            <Heading size="large" light>{current.title}</Heading>
            {current.description && <Text light>{current.description}</Text>}
            {current.buttonText && (
              <Box paddingTop="SP1">
                <Button size="small" skin="light">{current.buttonText}</Button>
              </Box>
            )}
          </Box>
        </div>
        {count > 1 && (
          <>
            <span style={arrowStyle('left')}>
              <IconButton skin="light" size="small" aria-label="Previous slide" onClick={() => go(-1)}><ChevronLeft /></IconButton>
            </span>
            <span style={arrowStyle('right')}>
              <IconButton skin="light" size="small" aria-label="Next slide" onClick={() => go(1)}><ChevronRight /></IconButton>
            </span>
          </>
        )}
        <div style={{ position: 'absolute', bottom: 12, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 8 }}>
          {slides.map((slide, i) => (
            <button
              key={slide._id}
              type="button"
              aria-label={`Go to slide ${i + 1}: ${slide.title}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              style={{
                width: i === index ? 24 : 8,
                height: 8,
                padding: 0,
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer',
                background: i === index ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                transition: 'width 0.2s',
              }}
            />
          ))}
        </div>
      </div>
      <Box gap="SP2" verticalAlign="middle">
        <Badge size="small" skin="neutral" type="outlined">Slide {index + 1} of {count}</Badge>
        <Text size="small" secondary>
          {autoplay
            ? paused
              ? 'Autoplay paused while hovering.'
              : `Advances every ${intervalSeconds}s. Hover to pause.`
            : 'Autoplay is off. Use the arrows or dots to navigate.'}
        </Text>
      </Box>
    </Box>
  );
};
