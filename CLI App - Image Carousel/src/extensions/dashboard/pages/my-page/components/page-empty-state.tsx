import type { FC } from 'react';
import { Button, Card, EmptyState } from '@wix/design-system';
import { Add } from '@wix/wix-ui-icons-common';

export const PageEmptyState: FC<{ onCreate: () => void }> = ({ onCreate }) => (
  <Card>
    <Card.Content>
      <EmptyState
        skin="page"
        title="Create your first carousel"
        subtitle="Carousels let you showcase images with titles, descriptions and buttons on your site."
      >
        <Button prefixIcon={<Add />} onClick={onCreate}>Create carousel</Button>
      </EmptyState>
    </Card.Content>
  </Card>
);
