import { useCallback, useMemo, useState, type FC } from 'react';
import { Box, Tabs } from '@wix/design-system';
import type { Carousel, CarouselInput } from '../../../shared/types.ts';
import type { GalleryManager } from '../use-gallery-manager.ts';
import { DetailHeader } from './detail-header.tsx';
import { ItemsTab } from './items-tab.tsx';
import { PreviewTab } from './preview-tab.tsx';
import { SettingsTab } from './settings-tab.tsx';

type TabId = 'items' | 'settings' | 'preview';

const TAB_ITEMS: { id: TabId; title: string }[] = [
  { id: 'items', title: 'Items' },
  { id: 'settings', title: 'Settings' },
  { id: 'preview', title: 'Preview' },
];

const FIELDS: (keyof CarouselInput)[] = ['title', 'isActive', 'autoplay', 'interval'];

interface Props {
  carousel: Carousel;
  manager: GalleryManager;
}

/** Rendered with `key={carousel._id}` so tab + unsaved edits reset when another carousel is selected. */
export const CarouselDetail: FC<Props> = ({ carousel, manager }) => {
  const [tab, setTab] = useState<TabId>('items');
  const [overrides, setOverrides] = useState<Partial<CarouselInput>>({});

  const draft: CarouselInput = useMemo(
    () => ({
      title: carousel.title,
      isActive: carousel.isActive,
      autoplay: carousel.autoplay,
      interval: carousel.interval,
      ...overrides,
    }),
    [carousel, overrides],
  );
  const dirty = FIELDS.some((field) => field in overrides && overrides[field] !== carousel[field]);
  const takenTitles = manager.carousels.filter((c) => c._id !== carousel._id).map((c) => c.title);

  const save = useCallback(async (): Promise<void> => {
    const ok = await manager.saveCarousel(carousel._id, { ...draft, title: draft.title.trim() });
    if (ok) setOverrides({});
  }, [carousel._id, draft, manager]);

  const toggleActive = useCallback(
    async (isActive: boolean): Promise<void> => {
      const ok = await manager.saveCarousel(carousel._id, { isActive }, `Carousel ${isActive ? 'activated' : 'deactivated'}.`);
      if (ok) setOverrides(({ isActive: _discarded, ...rest }) => rest);
    },
    [carousel._id, manager],
  );

  return (
    <Box direction="vertical" gap="SP3">
      <DetailHeader
        carousel={carousel}
        disabled={manager.busy}
        onToggleActive={toggleActive}
        onEdit={() => manager.editCarousel(carousel)}
        onDelete={() => manager.deleteCarousel(carousel)}
      />
      <Tabs
        type="compactSide"
        items={TAB_ITEMS}
        activeId={tab}
        onClick={(item) => setTab(TAB_ITEMS.find((t) => t.id === item.id)?.id ?? 'items')}
      />
      {tab === 'items' && (
        <ItemsTab
          items={manager.items}
          loading={manager.itemsLoading}
          disabled={manager.busy}
          onAdd={() => manager.addItem(carousel)}
          onEdit={(item) => manager.editItem(item, carousel)}
          onDelete={manager.deleteItem}
          onToggleActive={manager.setItemActive}
          onMove={manager.moveItem}
        />
      )}
      {tab === 'settings' && (
        <SettingsTab
          draft={draft}
          dirty={dirty}
          saving={manager.busy}
          takenTitles={takenTitles}
          onChange={(patch) => setOverrides((prev) => ({ ...prev, ...patch }))}
          onReset={() => setOverrides({})}
          onSave={save}
        />
      )}
      {tab === 'preview' && (
        <PreviewTab draft={draft} dirty={dirty} items={manager.items} loading={manager.itemsLoading} />
      )}
    </Box>
  );
};
