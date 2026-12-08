import React, { useCallback, useEffect, useState } from 'react';
import type { FC } from 'react';
import { reactElements } from '@wix/editor';
import { httpClient } from '@wix/essentials';
import { Box, Button, Dropdown, FormField, Loader, SectionHelper, Text, WixDesignSystemProvider } from '@wix/design-system';
import '@wix/design-system/styles.global.css';
import { defaultProps } from './image-carousel.props';

interface CarouselOption {
  _id: string;
  title: string;
  isActive: boolean;
}

const origin = new URL(import.meta.url).origin;
const basePath = import.meta.env.WIX_SERVER_BASE_PATH || '/';

async function loadCarousels(): Promise<CarouselOption[]> {
  const res = await httpClient.fetchWithAuth(`${origin}${basePath}carousels`);
  if (!res.ok) throw new Error(`Failed to load carousels (${res.status}).`);
  const body = (await res.json()) as { carousels: CarouselOption[] };
  return [...body.carousels].sort((a, b) => a.title.localeCompare(b.title));
}

const readCarouselId = (data: unknown): string =>
  data && typeof data === 'object' && 'carouselId' in data && typeof data.carouselId === 'string'
    ? data.carouselId
    : '';

/** Settings panel: lets the site owner choose which carousel (from the CMS) this component displays. */
const Panel: FC = () => {
  const [carousels, setCarousels] = useState<CarouselOption[] | undefined>();
  const [failed, setFailed] = useState(false);
  const [selectedId, setSelectedId] = useState('');

  const load = useCallback(() => {
    setFailed(false);
    loadCarousels().then(setCarousels, () => setFailed(true));
  }, []);

  useEffect(load, [load]);

  // Keep the dropdown in sync with the component's data (also covers undo / redo).
  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    reactElements.getData().then((data) => {
      if (active) setSelectedId(readCarouselId(data));
    });
    reactElements
      .onChange((patch) => {
        if (patch.type === 'data') setSelectedId(readCarouselId(patch.value));
      })
      .then((unsub) => {
        if (active) unsubscribe = unsub;
        else unsub();
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const select = (id: string): void => {
    setSelectedId(id);
    void reactElements.setData({ carouselId: id });
  };

  /** Resets the component to its default (no carousel selected). */
  const clear = (): void => {
    setSelectedId('');
    void reactElements.setData({ carouselId: defaultProps.carouselId });
  };

  const selected = carousels?.find((c) => c._id === selectedId);
  const options = (carousels ?? []).map((c) => ({
    id: c._id,
    value: c.isActive ? c.title : `${c.title} (inactive)`,
  }));

  return (
    <WixDesignSystemProvider features={{ newColorsBranding: true }}>
      <Box direction="vertical" gap="SP4" padding="SP4">
        {!carousels && !failed && (
          <Box align="center">
            <Loader size="small" />
          </Box>
        )}

        {failed && (
          <SectionHelper appearance="danger" actionText="Try again" onAction={load}>
            Couldn&apos;t load your carousels.
          </SectionHelper>
        )}

        {carousels?.length === 0 && (
          <SectionHelper appearance="warning">
            You don&apos;t have any carousels yet. Create one in Gallery Manager from your site&apos;s dashboard, then come back
            here to select it.
          </SectionHelper>
        )}

        {carousels && carousels.length > 0 && (
          <>
            <FormField label="Carousel" infoContent="Choose which carousel to display here.">
              <Dropdown
                placeholder="Select a carousel"
                options={options}
                selectedId={selected ? selected._id : undefined}
                onSelect={(option) => select(String(option.id))}
              />
            </FormField>

            {selectedId && !selected && (
              <SectionHelper appearance="warning">
                The selected carousel no longer exists. Choose another one.
              </SectionHelper>
            )}
            {selected && !selected.isActive && (
              <SectionHelper appearance="warning">
                This carousel is inactive, so it won&apos;t show on your site. Activate it in Gallery Manager.
              </SectionHelper>
            )}
            <Text size="small" secondary>
              Slides, autoplay and timing are managed in Gallery Manager.
            </Text>
          </>
        )}

        {selectedId && (
          <Box>
            <Button size="small" priority="secondary" skin="destructive" onClick={clear}>
              Clear selection
            </Button>
          </Box>
        )}
      </Box>
    </WixDesignSystemProvider>
  );
};

export default Panel;
