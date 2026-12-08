import type { FC } from 'react';
import { Box, Button, Cell, Layout, Loader, Page, WixDesignSystemProvider } from '@wix/design-system';
import '@wix/design-system/styles.global.css';
import { Add } from '@wix/wix-ui-icons-common';
import { CarouselDetail } from './components/carousel-detail.tsx';
import { CarouselList } from './components/carousel-list.tsx';
import { ItemFormDialog } from './components/item-form-dialog.tsx';
import { PageEmptyState } from './components/page-empty-state.tsx';
import { useGalleryManager } from './use-gallery-manager.ts';

const GalleryManagerPage: FC = () => {
  const manager = useGalleryManager();
  const { loading, carousels, selected } = manager;

  return (
    <WixDesignSystemProvider features={{ newColorsBranding: true }}>
      <Page>
        <Page.Header
          title="Gallery Manager"
          subtitle="Create carousels, manage their items and preview how they look."
          actionsBar={
            <Button prefixIcon={<Add />} disabled={loading || manager.busy} onClick={manager.createCarousel}>
              Create carousel
            </Button>
          }
        />
        <Page.Content>
          {loading ? (
            <Box align="center" padding="SP12"><Loader text="Loading carousels..." /></Box>
          ) : carousels.length === 0 ? (
            <PageEmptyState onCreate={manager.createCarousel} />
          ) : (
            <Layout gap="24px">
              <Cell span={4}>
                <CarouselList
                  carousels={carousels}
                  counts={manager.counts}
                  selectedId={manager.selectedId}
                  disabled={manager.busy}
                  onSelect={manager.selectCarousel}
                  onEdit={manager.editCarousel}
                  onDelete={manager.deleteCarousel}
                />
              </Cell>
              <Cell span={8}>
                {selected && <CarouselDetail key={selected._id} carousel={selected} manager={manager} />}
              </Cell>
            </Layout>
          )}
        </Page.Content>
      </Page>
      {manager.itemDialog && (
        <ItemFormDialog params={manager.itemDialog.params} onClose={manager.itemDialog.resolve} />
      )}
    </WixDesignSystemProvider>
  );
};

export default GalleryManagerPage;
