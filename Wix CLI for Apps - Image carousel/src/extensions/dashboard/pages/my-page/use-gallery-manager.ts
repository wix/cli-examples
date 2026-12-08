import { useCallback, useEffect, useRef, useState } from 'react';
import { dashboard } from '@wix/dashboard';
import * as service from '../../shared/carousel-service.ts';
import { confirmDelete, openCarouselForm } from '../../shared/modal-api.ts';
import type { ItemFormParams } from '../../shared/modal-contract.ts';
import type {
  Carousel,
  CarouselInput,
  CarouselItem,
  CarouselItemInput,
  MoveDirection,
} from '../../shared/types.ts';

const EMPTY_ITEM: CarouselItemInput = {
  title: '',
  image: '',
  description: '',
  buttonText: '',
  buttonUrl: '',
  isActive: true,
};

const NEW_CAROUSEL: CarouselInput = { title: '', isActive: true, autoplay: true, interval: 5 };

function toast(message: string, type: 'success' | 'error' = 'success'): void {
  dashboard.showToast({ message, type });
}

export function useGalleryManager() {
  const [carousels, setCarousels] = useState<Carousel[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [items, setItems] = useState<CarouselItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [itemsLoading, setItemsLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const selectedRef = useRef<string | null>(null);
  selectedRef.current = selectedId;

  /** The add/edit item form is an in-page dialog (see ItemFormDialog); `askItem` resolves when it closes. */
  const [itemDialog, setItemDialog] = useState<{
    params: ItemFormParams;
    resolve: (values: CarouselItemInput | null) => void;
  } | null>(null);

  const askItem = useCallback(
    (params: ItemFormParams): Promise<CarouselItemInput | null> =>
      new Promise((resolve) => {
        setItemDialog({
          params,
          resolve: (values) => {
            setItemDialog(null);
            resolve(values);
          },
        });
      }),
    [],
  );

  const reload = useCallback(async (preferredId?: string | null): Promise<void> => {
    const [list, itemCounts] = await Promise.all([service.listCarousels(), service.getItemCounts()]);
    const wanted = preferredId === undefined ? selectedRef.current : preferredId;
    const nextId = list.find((c) => c._id === wanted)?._id ?? list[0]?._id ?? null;
    setCarousels(list);
    setCounts(itemCounts);
    setSelectedId(nextId);
    setItems(nextId ? await service.listItems(nextId) : []);
  }, []);

  useEffect(() => {
    reload(null)
      .catch((error: unknown) => {
        console.error(error);
        toast('Could not load carousels.', 'error');
      })
      .finally(() => setLoading(false));
  }, [reload]);

  /** Runs a mutation, refreshes data, and reports success/failure with toasts. */
  const run = useCallback(
    async (
      action: () => Promise<string | null | undefined>,
      selectAfter?: () => string | undefined,
    ): Promise<boolean> => {
      setBusy(true);
      try {
        const message = await action();
        await reload(selectAfter?.());
        if (message) toast(message);
        return true;
      } catch (error: unknown) {
        console.error(error);
        toast(error instanceof Error ? error.message : 'Something went wrong. Please try again.', 'error');
        return false;
      } finally {
        setBusy(false);
      }
    },
    [reload],
  );

  const selectCarousel = useCallback(async (id: string): Promise<void> => {
    setSelectedId(id);
    setItemsLoading(true);
    try {
      setItems(await service.listItems(id));
    } catch (error: unknown) {
      console.error(error);
      toast('Could not load items.', 'error');
    } finally {
      setItemsLoading(false);
    }
  }, []);

  const createCarousel = useCallback(async (): Promise<void> => {
    const result = await openCarouselForm({
      mode: 'create',
      values: NEW_CAROUSEL,
      takenTitles: carousels.map((c) => c.title),
    });
    if (!result) return;
    let createdId: string | undefined;
    await run(
      async () => {
        createdId = (await service.createCarousel(result.values))._id;
        return 'Carousel created.';
      },
      () => createdId,
    );
  }, [carousels, run]);

  const editCarousel = useCallback(
    async (carousel: Carousel): Promise<void> => {
      const result = await openCarouselForm({
        mode: 'edit',
        values: {
          title: carousel.title,
          isActive: carousel.isActive,
          autoplay: carousel.autoplay,
          interval: carousel.interval,
        },
        takenTitles: carousels.filter((c) => c._id !== carousel._id).map((c) => c.title),
      });
      if (!result) return;
      await run(async () => {
        await service.updateCarousel(carousel._id, result.values);
        return 'Carousel updated.';
      });
    },
    [carousels, run],
  );

  const saveCarousel = useCallback(
    (id: string, patch: Partial<CarouselInput>, message: string | null = 'Changes saved.'): Promise<boolean> =>
      run(async () => {
        await service.updateCarousel(id, patch);
        return message;
      }),
    [run],
  );

  const deleteCarousel = useCallback(
    async (carousel: Carousel): Promise<void> => {
      const itemCount = counts[carousel._id] ?? 0;
      const confirmed = await confirmDelete({
        title: `Delete "${carousel.title}"?`,
        message:
          itemCount > 0
            ? `This carousel and its ${itemCount} item${itemCount === 1 ? '' : 's'} will be permanently deleted. This can't be undone.`
            : "This carousel will be permanently deleted. This can't be undone.",
        confirmLabel: 'Delete carousel',
      });
      if (!confirmed) return;
      await run(async () => {
        await service.deleteCarousel(carousel._id);
        return 'Carousel deleted.';
      });
    },
    [counts, run],
  );

  const addItem = useCallback(
    async (carousel: Carousel): Promise<void> => {
      const values = await askItem({ mode: 'create', values: EMPTY_ITEM, carouselTitle: carousel.title });
      if (!values) return;
      await run(async () => {
        await service.createItem(carousel._id, values);
        return 'Item added.';
      });
    },
    [askItem, run],
  );

  const editItem = useCallback(
    async (item: CarouselItem, carousel: Carousel): Promise<void> => {
      const values = await askItem({
        mode: 'edit',
        values: {
          title: item.title,
          image: item.image,
          description: item.description,
          buttonText: item.buttonText,
          buttonUrl: item.buttonUrl,
          isActive: item.isActive,
        },
        carouselTitle: carousel.title,
      });
      if (!values) return;
      await run(async () => {
        await service.updateItem(item._id, values);
        return 'Item updated.';
      });
    },
    [askItem, run],
  );

  const setItemActive = useCallback(
    (item: CarouselItem, isActive: boolean): Promise<boolean> =>
      run(async () => {
        await service.updateItem(item._id, { isActive });
        return null;
      }),
    [run],
  );

  const deleteItem = useCallback(
    async (item: CarouselItem): Promise<void> => {
      const confirmed = await confirmDelete({
        title: `Delete "${item.title}"?`,
        message: "This item will be permanently removed from the carousel. This can't be undone.",
        confirmLabel: 'Delete item',
      });
      if (!confirmed) return;
      await run(async () => {
        await service.deleteItem(item._id);
        return 'Item deleted.';
      });
    },
    [run],
  );

  const moveItem = useCallback(
    (item: CarouselItem, direction: MoveDirection): Promise<boolean> =>
      run(async () => {
        await service.moveItem(item._id, direction);
        return null;
      }),
    [run],
  );

  return {
    carousels,
    counts,
    items,
    selectedId,
    selected: carousels.find((c) => c._id === selectedId) ?? null,
    loading,
    itemsLoading,
    busy,
    itemDialog,
    selectCarousel,
    createCarousel,
    editCarousel,
    saveCarousel,
    deleteCarousel,
    addItem,
    editItem,
    setItemActive,
    deleteItem,
    moveItem,
  };
}

export type GalleryManager = ReturnType<typeof useGalleryManager>;
