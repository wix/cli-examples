import type { FC, KeyboardEvent, MouseEvent } from 'react';
import { Box, IconButton, PopoverMenu, Text } from '@wix/design-system';
import { Delete, Edit, More } from '@wix/wix-ui-icons-common';
import type { Carousel } from '../../../shared/types.ts';
import { autoplaySummary, pluralItems } from './format.ts';
import { StatusBadge } from './status-badge.tsx';

interface Props {
  carousel: Carousel;
  itemCount: number;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const CarouselListRow: FC<Props> = ({ carousel, itemCount, selected, disabled, onSelect, onEdit, onDelete }) => {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  };
  const stop = (event: MouseEvent): void => event.stopPropagation();

  return (
    <div
      role="option"
      aria-selected={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      style={{ cursor: 'pointer', outlineOffset: -2 }}
    >
      <Box
        padding="SP3"
        gap="SP2"
        borderRadius="6px"
        verticalAlign="middle"
        backgroundColor={selected ? 'B50' : undefined}
      >
        <Box direction="vertical" gap="SP1" flex="1" minWidth="0">
          <Box gap="SP2" verticalAlign="middle">
            <Text weight="bold" ellipsis>{carousel.title}</Text>
            <StatusBadge isActive={carousel.isActive} />
          </Box>
          <Text size="small" secondary>
            {pluralItems(itemCount)} · {autoplaySummary(carousel)}
          </Text>
        </Box>
        <span onClick={stop} onKeyDown={(e) => e.stopPropagation()}>
          <PopoverMenu
            placement="bottom-end"
            triggerElement={
              <IconButton size="small" priority="tertiary" disabled={disabled} aria-label={`Actions for ${carousel.title}`}>
                <More />
              </IconButton>
            }
          >
            <PopoverMenu.MenuItem text="Edit" prefixIcon={<Edit />} onClick={onEdit} />
            <PopoverMenu.MenuItem text="Delete" skin="destructive" prefixIcon={<Delete />} onClick={onDelete} />
          </PopoverMenu>
        </span>
      </Box>
    </div>
  );
};
