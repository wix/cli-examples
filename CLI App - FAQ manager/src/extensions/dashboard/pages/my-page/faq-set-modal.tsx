import { type FC, type DragEvent, useState, useRef, useEffect } from 'react';
import {
  Modal,
  CustomModalLayout,
  Box,
  Input,
  Text,
  Button,
  SectionHelper,
  Layout,
  Cell,
  Divider,
} from '@wix/design-system';
import { Add } from '@wix/wix-ui-icons-common';
import type { FaqSet, FaqFormItem } from '../../../../types';
import FaqItemRow from './faq-item-row';

interface FaqSetModalProps {
  isOpen: boolean;
  editingSet: FaqSet | null;
  initialItems: FaqFormItem[];
  existingSetNames: string[];
  onSave: (setName: string, items: FaqFormItem[]) => Promise<void>;
  onClose: () => void;
}

function createEmptyItem(order: number): FaqFormItem {
  return {
    _id: crypto.randomUUID(),
    question: '',
    answer: '',
    order,
    isPublished: false,
    _isNew: true,
    _isDeleted: false,
  };
}

const FaqSetModal: FC<FaqSetModalProps> = ({
  isOpen,
  editingSet,
  initialItems,
  existingSetNames,
  onSave,
  onClose,
}) => {
  const [setName, setSetName] = useState('');
  const [formItems, setFormItems] = useState<FaqFormItem[]>([]);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const dragIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const normalizedItems =
      initialItems.length > 0
        ? initialItems.map((item) => ({
          ...item,
          _isNew: item._isNew ?? false,
          _isDeleted: false,
        }))
        : [createEmptyItem(0)];

    if (editingSet) {
      setSetName(editingSet.name);
      setFormItems(normalizedItems);
      setExpandedIds(new Set([normalizedItems[0]._id]));
    } else {
      const firstItem = createEmptyItem(0);
      setSetName('');
      setFormItems([firstItem]);
      setExpandedIds(new Set([firstItem._id]));
    }

    setError('');
    setSaving(false);
  }, [isOpen, editingSet, initialItems]);

  const activeItems = formItems.filter((item) => !item._isDeleted);

  const handleItemChange = (id: string, updates: Partial<FaqFormItem>) => {
    setFormItems((prev) =>
      prev.map((item) => (item._id === id ? { ...item, ...updates } : item))
    );
  };

  const handleAddItem = () => {
    const newItem = createEmptyItem(activeItems.length);
    setFormItems((prev) => [...prev, newItem]);
    setExpandedIds((prev) => new Set(prev).add(newItem._id));
  };

  const handleDeleteItem = (id: string) => {
    setFormItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, _isDeleted: true } : item
      )
    );

    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleToggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDragStart = (e: DragEvent<HTMLDivElement>, idx: number) => {
    dragIndexRef.current = idx;
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (_e: DragEvent<HTMLDivElement>, dropIdx: number) => {
    const dragIdx = dragIndexRef.current;
    if (dragIdx === null || dragIdx === dropIdx) return;

    setFormItems((prev) => {
      const active = prev.filter((item) => !item._isDeleted);
      const deleted = prev.filter((item) => item._isDeleted);

      const draggedItem = active[dragIdx];
      const reordered = [...active];

      reordered.splice(dragIdx, 1);
      reordered.splice(dropIdx, 0, draggedItem);

      const updated = reordered.map((item, index) => ({
        ...item,
        order: index,
      }));

      return [...updated, ...deleted];
    });
  };

  const handleDragEnd = () => {
    dragIndexRef.current = null;
  };

  const handleSave = async () => {
    const trimmedName = setName.trim();
    if (!trimmedName) return;

    const isDuplicate = existingSetNames.some(
      (name) =>
        name.toLowerCase() === trimmedName.toLowerCase() &&
        (!editingSet ||
          editingSet.name.toLowerCase() !== trimmedName.toLowerCase())
    );

    if (isDuplicate) {
      setError(`A set named "${trimmedName}" already exists.`);
      return;
    }

    setSaving(true);
    setError('');

    try {
      const finalItems = formItems.map((item, index) =>
        item._isDeleted ? item : { ...item, order: index }
      );

      await onSave(trimmedName, finalItems);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to save. Please try again.'
      );
      setSaving(false);
    }
  };

  const isValid = setName.trim().length > 0;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      shouldCloseOnOverlayClick={false}
    >
      <CustomModalLayout
        width="720px"
        title={editingSet ? 'Edit FAQ Set' : 'Create FAQ Set'}
        primaryButtonText={saving ? 'Saving…' : 'Save'}
        primaryButtonProps={{ disabled: !isValid || saving }}
        primaryButtonOnClick={handleSave}
        secondaryButtonText="Cancel"
        secondaryButtonOnClick={onClose}
        onCloseButtonClick={onClose}
        content={
          <Box direction="vertical" gap="24px">
            {error && <SectionHelper appearance="danger">{error}</SectionHelper>}

            <Layout>
              <Cell span={12}>
                <Box direction="vertical" gap="6px">
                  <Text size="small" weight="bold">
                    Set Name <Text size="small" skin="error">*</Text>
                  </Text>
                  <Input
                    size="medium"
                    placeholder="Enter set name"
                    value={setName}
                    onChange={(e) => {
                      setSetName(e.target.value);
                      if (error) setError('');
                    }}
                  />
                </Box>
              </Cell>
            </Layout>

            <Divider />

            <Box direction="vertical" gap="12px">
              <Box align="space-between" verticalAlign="middle">
                <Text size="small" weight="bold">
                  Questions & Answers ({activeItems.length})
                </Text>
                <Button
                  size="small"
                  priority="secondary"
                  prefixIcon={<Add />}
                  onClick={handleAddItem}
                >
                  Add Question
                </Button>
              </Box>

              {activeItems.map((item, idx) => (
                <FaqItemRow
                  key={item._id}
                  item={item}
                  index={idx}
                  isExpanded={expandedIds.has(item._id)}
                  canDelete={activeItems.length > 1}
                  onToggleExpand={() => handleToggleExpand(item._id)}
                  onChange={(updates) => handleItemChange(item._id, updates)}
                  onDelete={() => handleDeleteItem(item._id)}
                  onDragStart={(e) => handleDragStart(e, idx)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, idx)}
                  onDragEnd={handleDragEnd}
                />
              ))}
            </Box>
          </Box>
        }
      />
    </Modal>
  );
};

export default FaqSetModal;