import type { FC } from 'react';
import { Badge } from '@wix/design-system';

export const StatusBadge: FC<{ isActive: boolean }> = ({ isActive }) => (
  <Badge skin={isActive ? 'success' : 'neutral'} type="outlined" size="small">
    {isActive ? 'Active' : 'Inactive'}
  </Badge>
);
