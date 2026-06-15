import { type FC, useMemo, useState, useCallback } from 'react';
import {
  Badge,
  Box,
  Button,
  Card,
  EmptyState,
  Page,
  Search,
  Table,
  TableActionCell,
  TableToolbar,
  Text,
  WixDesignSystemProvider,
} from '@wix/design-system';
import { Add, Edit, Delete } from '@wix/wix-ui-icons-common';
import '@wix/design-system/styles.global.css';
import { useEffect } from 'react';
import type { FaqSet, FaqItem, FaqFormItem } from '../../../../types';
import FaqSetModal from './faq-set-modal';
import DeleteModal from './delete-modal';
import { httpClient } from '@wix/essentials';

const BASE_URL = new URL(import.meta.url).origin;

const DashboardPage: FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [faqSets, setFaqSets] = useState<FaqSet[]>([]);
  const [itemCounts, setItemCounts] = useState<Record<string, number>>({});
  const [editingItems, setEditingItems] = useState<FaqFormItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSet, setEditingSet] = useState<FaqSet | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingSet, setDeletingSet] = useState<FaqSet | null>(null);



  const filteredSets = useMemo(() => {
    if (!searchTerm.trim()) return faqSets;
    const term = searchTerm.toLowerCase();
    return faqSets.filter((s) => s.name.toLowerCase().includes(term));
  }, [faqSets, searchTerm]);


  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await httpClient.fetchWithAuth(`${BASE_URL}/api/faq-sets`);
      const data = await res.json();
      setFaqSets((data.sets ?? []) as FaqSet[]);
      setItemCounts(data.itemCounts ?? {});
    } catch (err) {
      console.error('Failed to fetch FAQ sets:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const fetchItemsForSet = useCallback(async (set: FaqSet) => {
    try {
      const res = await httpClient.fetchWithAuth(`${BASE_URL}/api/faq-items?set=${set._id}`);
      const data = await res.json();
      const items = (data.items ?? []) as FaqItem[];
      return items
        .sort((a, b) => a.order - b.order)
        .map((item) => ({
          _id: item._id,
          question: item.question,
          answer: item.answer,
          order: item.order,
          isPublished: item.isPublished,
          _isNew: false,
          _isDeleted: false,
        }));
    } catch (err) {
      console.error('Failed to fetch FAQ items:', err);
      return [];
    }
  }, []);

  const handleOpenCreate = useCallback(() => {
    setEditingSet(null);
    setEditingItems([]);
    setModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback(async (set: FaqSet) => {
    setEditingSet(set);
    setModalOpen(true);

    const items = await fetchItemsForSet(set);
    setEditingItems(items);
  }, [fetchItemsForSet]);



  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setEditingSet(null);
    setEditingItems([]);
  }, []);

  const handleOpenDelete = useCallback((set: FaqSet) => {
    setDeletingSet(set);
    setDeleteOpen(true);
  }, []);

  const handleCloseDelete = useCallback(() => {
    setDeleteOpen(false);
    setDeletingSet(null);
  }, []);

  const handleSave = useCallback(
    async (setName: string, items: FaqFormItem[]) => {
      const trimmedName = setName.trim();
      if (!trimmedName) return;
      let setId = editingSet?._id;
      try {
        if (setId) {
          await httpClient.fetchWithAuth(
            `${BASE_URL}/api/faq-sets/${setId}`,
            {
              method: 'PUT',
              body: JSON.stringify({ name: trimmedName }),
            }
          );
        } else {
          const res = await httpClient.fetchWithAuth(
            `${BASE_URL}/api/faq-sets`,
            {
              method: 'POST',
              body: JSON.stringify({ name: trimmedName }),
            }
          );
          const created = await res.json();
          setId = created._id ?? created.item?._id ?? created.id;
        }
        const activeItems = items.filter((item) => !item._isDeleted);
        const deletedItems = items.filter((i) => i._isDeleted && !i._isNew);
        const requests: Promise<Response>[] = [];
        for (const item of deletedItems) {
          requests.push(httpClient.fetchWithAuth(
            `${BASE_URL}/api/faq-items/${item._id}`,
            {
              method: 'DELETE',
            }
          ));
        }
        for (let index = 0; index < activeItems.length; index++) {
          const item = activeItems[index];
          const payload = {
            set: setId,
            question: item.question,
            answer: item.answer,
            order: index,
            isPublished: item.isPublished,
          };
          if (item._isNew) {
            requests.push(httpClient.fetchWithAuth(
              `${BASE_URL}/api/faq-items`,
              {
                method: 'POST',
                body: JSON.stringify(payload),
              }
            ));
          } else {
            requests.push(httpClient.fetchWithAuth(
              `${BASE_URL}/api/faq-items/${item._id}`,
              {
                method: 'PUT',
                body: JSON.stringify(payload),
              }
            ));
          }
        }
        await Promise.all(requests);
        handleCloseModal();
        await fetchData();
      } catch (err) {
        console.error('Failed to save FAQ set:', err);
      }
    }, [editingSet, handleCloseModal, fetchData]);


  const handleConfirmDelete = useCallback(async () => {
    if (!deletingSet?._id) return;

    try {
      await httpClient.fetchWithAuth(
        `${BASE_URL}/api/faq-sets/${deletingSet._id}`,
        {
          method: 'DELETE',
        }
      );

      handleCloseDelete();
      await fetchData();
    } catch (err) {
      console.error('Failed to delete FAQ set:', err);
    }
  }, [deletingSet, handleCloseDelete, fetchData]);

  const columns = [
    {
      title: 'Set Name',
      render: (row: FaqSet) => (
        <Text weight="bold" size="small">
          {row.name}
        </Text>
      ),
    },
    {
      title: 'Items',
      render: (row: FaqSet) => (
        <Badge size="small" skin="neutralLight">
          {itemCounts[row._id] || 0}
        </Badge>
      ),
      width: '100px',
    },
    {
      title: '',
      render: (row: FaqSet) => (
        <TableActionCell
          secondaryActions={[
            {
              text: 'Edit',
              icon: <Edit />,
              onClick: () => handleOpenEdit(row),
            },
            {
              text: 'Delete',
              icon: <Delete />,
              onClick: () => handleOpenDelete(row),
            },
          ]}
          numOfVisibleSecondaryActions={2}
        />
      ),
      width: '80px',
    },
  ];

  const renderToolbar = () => (
    <TableToolbar>
      <TableToolbar.ItemGroup position="start">
        <TableToolbar.Item>
          <TableToolbar.Label>
            {faqSets.length} {faqSets.length === 1 ? 'set' : 'sets'}
          </TableToolbar.Label>
        </TableToolbar.Item>
        <TableToolbar.Item>
          <Search
            size="small"
            placeholder="Search sets"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClear={() => setSearchTerm('')}
          />
        </TableToolbar.Item>
      </TableToolbar.ItemGroup>
      <TableToolbar.ItemGroup position="end">
        <TableToolbar.Item>
          <Button size="small" prefixIcon={<Add />} onClick={handleOpenCreate}>
            Add FAQ Set
          </Button>
        </TableToolbar.Item>
      </TableToolbar.ItemGroup>
    </TableToolbar>
  );

  const renderEmptyState = () => (
    <EmptyState
      title="No FAQ sets yet"
      subtitle="Create your first FAQ set to get started."
      theme="section"
    >
      <Button size="small" prefixIcon={<Add />} onClick={handleOpenCreate}>
        Add FAQ Set
      </Button>
    </EmptyState>
  );

  return (
    <WixDesignSystemProvider features={{ newColorsBranding: true }}>
      <Page>
        <Page.Header title="FAQ Manager" />
        <Page.Content>
          {loading ? (
            <Box align="center" padding="60px">
              <Text size="small">Loading...</Text>
            </Box>
          ) : (
            <Card>
              <Table
                data={filteredSets}
                columns={columns}
                rowVerticalPadding="medium"
              >
                {renderToolbar()}
                <Table.Content />
                {filteredSets.length === 0 && (
                  <Table.EmptyState>{renderEmptyState()}</Table.EmptyState>
                )}
              </Table>
            </Card>
          )}
        </Page.Content>
      </Page>

      <FaqSetModal
        isOpen={modalOpen}
        editingSet={editingSet}
        initialItems={editingItems}
        existingSetNames={faqSets.map((s) => s.name)}
        onSave={handleSave}
        onClose={handleCloseModal}
      />

      <DeleteModal
        isOpen={deleteOpen}
        setName={deletingSet?.name ?? ''}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseDelete}
      />
    </WixDesignSystemProvider>
  );
};

export default DashboardPage;