import type { FC } from 'react';
import { Box, Button, Heading, Text, ToggleSwitch } from '@wix/design-system';
import { Delete, Edit } from '@wix/wix-ui-icons-common';
import type { Carousel } from '../../../shared/types.ts';
import { StatusBadge } from './status-badge.tsx';

interface Props {
  carousel: Carousel;
  disabled: boolean;
  onToggleActive: (isActive: boolean) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const DetailHeader: FC<Props> = ({ carousel, disabled, onToggleActive, onEdit, onDelete }) => (
  <Box gap="SP4" verticalAlign="middle" align="space-between" paddingBottom="SP2">
    <Box gap="SP2" verticalAlign="middle" minWidth="0">
      <Heading size="medium" ellipsis>{carousel.title}</Heading>
      <StatusBadge isActive={carousel.isActive} />
    </Box>
    <Box gap="SP3" verticalAlign="middle">
      <Box gap="SP2" verticalAlign="middle">
        <ToggleSwitch
          size="small"
          checked={carousel.isActive}
          disabled={disabled}
          onChange={() => onToggleActive(!carousel.isActive)}
          aria-label="Carousel active"
        />
        <Text size="small">Active</Text>
      </Box>
      <Button size="small" priority="secondary" prefixIcon={<Edit />} disabled={disabled} onClick={onEdit}>
        Edit
      </Button>
      <Button size="small" skin="destructive" priority="secondary" prefixIcon={<Delete />} disabled={disabled} onClick={onDelete}>
        Delete
      </Button>
    </Box>
  </Box>
);
