import type { FC } from 'react';
import { Box, Button, Card, EmptyState, Image, Loader, Table, TableActionCell, Text, ToggleSwitch, IconButton } from '@wix/design-system';
import { Add, ChevronDown, ChevronUp, Delete, Edit } from '@wix/wix-ui-icons-common';
import type { CarouselItem, MoveDirection } from '../../../shared/types.ts';
import { toImageSrc } from '../../../shared/media.ts';
import { truncate } from './format.ts';

interface Props {
  items: CarouselItem[];
  loading: boolean;
  disabled: boolean;
  onAdd: () => void;
  onEdit: (item: CarouselItem) => void;
  onDelete: (item: CarouselItem) => void;
  onToggleActive: (item: CarouselItem, isActive: boolean) => void;
  onMove: (item: CarouselItem, direction: MoveDirection) => void;
}

type Row = CarouselItem & { id: string };

export const ItemsTab: FC<Props> = ({ items, loading, disabled, onAdd, onEdit, onDelete, onToggleActive, onMove }) => {
  const rows: Row[] = items.map((item) => ({ ...item, id: item._id }));

  const columns = [
    {
      title: 'Image',
      width: '96px',
      render: (row: Row) => (
        <Box borderRadius="6px" overflow="hidden" width="72px" height="40px">
          <Image src={toImageSrc(row.image)} alt={row.title} width="72px" height="40px" fit="cover" />
        </Box>
      ),
    },
    {
      title: 'Title',
      width: '30%',
      render: (row: Row) => (
        <Box direction="vertical">
          <Text weight="bold" ellipsis>{row.title}</Text>
          <Text size="small" secondary>{truncate(row.description, 64)}</Text>
        </Box>
      ),
    },
    {
      title: 'Button',
      width: '15%',
      render: (row: Row) => <Text size="small" secondary={row.buttonText === ''}>{row.buttonText || '—'}</Text>,
    },
    {
      title: 'Active',
      width: '80px',
      render: (row: Row) => (
        <ToggleSwitch
          size="small"
          checked={row.isActive}
          disabled={disabled}
          aria-label={`${row.title} active`}
          onChange={() => onToggleActive(row, !row.isActive)}
        />
      ),
    },
    {
      title: 'Order',
      width: '120px',
      render: (row: Row) => (
        <Box gap="SP1" verticalAlign="middle">
          <Text size="small" weight="bold">{row.sortOrder}</Text>
          <IconButton size="tiny" priority="tertiary" aria-label={`Move ${row.title} up`} disabled={disabled || row.sortOrder <= 1} onClick={() => onMove(row, 'up')}>
            <ChevronUp />
          </IconButton>
          <IconButton size="tiny" priority="tertiary" aria-label={`Move ${row.title} down`} disabled={disabled || row.sortOrder >= items.length} onClick={() => onMove(row, 'down')}>
            <ChevronDown />
          </IconButton>
        </Box>
      ),
    },
    {
      title: '',
      width: '120px',
      align: 'end' as const,
      render: (row: Row) => (
        <TableActionCell
          size="small"
          primaryAction={{ text: 'Edit', skin: 'standard', onClick: () => onEdit(row) }}
          secondaryActions={[
            { text: 'Edit', icon: <Edit />, onClick: () => onEdit(row) },
            { text: 'Delete', icon: <Delete />, onClick: () => onDelete(row) },
          ]}
          numOfVisibleSecondaryActions={0}
          moreActionsTooltipText="More actions"
        />
      ),
    },
  ];

  return (
    <Card hideOverflow>
      <Card.Header
        title="Items"
        subtitle="Slides are shown in this order. Only active items appear in the carousel."
        suffix={
          <Button size="small" prefixIcon={<Add />} disabled={disabled} onClick={onAdd}>
            Add item
          </Button>
        }
      />
      <Card.Divider />
      {loading ? (
        <Box align="center" padding="SP6"><Loader size="small" /></Box>
      ) : items.length === 0 ? (
        <Card.Content>
          <EmptyState
            skin="section"
            title="No items yet"
            subtitle="Add images to start building this carousel."
          >
            <Button size="small" prefixIcon={<Add />} onClick={onAdd}>Add item</Button>
          </EmptyState>
        </Card.Content>
      ) : (
        <Table data={rows} columns={columns} rowVerticalPadding="small">
          <Table.Content />
        </Table>
      )}
    </Card>
  );
};
