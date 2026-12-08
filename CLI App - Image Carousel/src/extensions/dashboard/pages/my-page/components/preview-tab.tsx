import { useMemo, type FC } from 'react';
import { Box, Card, EmptyState, Loader, SectionHelper } from '@wix/design-system';
import type { CarouselInput, CarouselItem } from '../../../shared/types.ts';
import { CarouselPreview } from './carousel-preview.tsx';

interface Props {
  draft: CarouselInput;
  dirty: boolean;
  items: CarouselItem[];
  loading: boolean;
}

export const PreviewTab: FC<Props> = ({ draft, dirty, items, loading }) => {
  const slides = useMemo(
    () => items.filter((i) => i.isActive).sort((a, b) => a.sortOrder - b.sortOrder),
    [items],
  );

  return (
    <Card>
      <Card.Header
        title="Preview"
        subtitle="Shows active items in order, using the current settings (including unsaved changes)."
      />
      <Card.Divider />
      <Card.Content>
        <Box direction="vertical" gap="SP3">
          {!draft.isActive && (
            <SectionHelper appearance="warning">
              This carousel is inactive, so it is not displayed on your site.
            </SectionHelper>
          )}
          {dirty && (
            <SectionHelper appearance="standard">
              Previewing unsaved settings. Save them in the Settings tab to apply.
            </SectionHelper>
          )}
          {loading ? (
            <Box align="center" padding="SP6"><Loader size="small" /></Box>
          ) : slides.length === 0 ? (
            <EmptyState
              skin="section"
              title="Nothing to preview"
              subtitle="Add at least one active item to see how this carousel looks."
            />
          ) : (
            <CarouselPreview slides={slides} autoplay={draft.autoplay} intervalSeconds={draft.interval} />
          )}
        </Box>
      </Card.Content>
    </Card>
  );
};
