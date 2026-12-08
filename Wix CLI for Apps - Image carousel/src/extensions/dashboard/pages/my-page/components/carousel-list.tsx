import { useMemo, useState, type FC } from 'react';
import { Box, Card, Divider, Search, Text } from '@wix/design-system';
import type { Carousel } from '../../../shared/types.ts';
import { CarouselListRow } from './carousel-list-row.tsx';

interface Props {
  carousels: Carousel[];
  counts: Record<string, number>;
  selectedId: string | null;
  disabled: boolean;
  onSelect: (id: string) => void;
  onEdit: (carousel: Carousel) => void;
  onDelete: (carousel: Carousel) => void;
}

export const CarouselList: FC<Props> = ({ carousels, counts, selectedId, disabled, onSelect, onEdit, onDelete }) => {
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? carousels.filter((c) => c.title.toLowerCase().includes(q)) : carousels;
  }, [carousels, query]);

  return (
    <Card>
      <Card.Header title="Carousels" subtitle={`${carousels.length} total`} />
      <Card.Divider />
      <Card.Content size="medium">
        <Box direction="vertical" gap="SP2">
          <Search
            value={query}
            placeholder="Search carousels"
            aria-label="Search carousels"
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery('')}
          />
          {visible.length === 0 ? (
            <Box padding="SP4" align="center">
              <Text size="small" secondary>No carousels match "{query}".</Text>
            </Box>
          ) : (
            <Box direction="vertical" role="listbox" aria-label="Carousels">
              {visible.map((carousel, index) => (
                <Box key={carousel._id} direction="vertical">
                  {index > 0 && <Divider />}
                  <CarouselListRow
                    carousel={carousel}
                    itemCount={counts[carousel._id] ?? 0}
                    selected={carousel._id === selectedId}
                    disabled={disabled}
                    onSelect={() => onSelect(carousel._id)}
                    onEdit={() => onEdit(carousel)}
                    onDelete={() => onDelete(carousel)}
                  />
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Card.Content>
    </Card>
  );
};
