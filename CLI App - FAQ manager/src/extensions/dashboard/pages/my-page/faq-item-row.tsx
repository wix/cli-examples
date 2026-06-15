import { type FC, type DragEvent, useRef } from 'react';
import {
  Box,
  IconButton,
  Input,
  RichTextInputArea,
  Text,
  ToggleSwitch,
  Badge,
  Divider,
} from '@wix/design-system';
import { Move, Delete, ChevronDown, ChevronUp } from '@wix/wix-ui-icons-common';
import type { FaqFormItem } from '../../../../types';

interface FaqItemRowProps {
  item: FaqFormItem;
  index: number;
  isExpanded: boolean;
  canDelete: boolean;
  onToggleExpand: () => void;
  onChange: (updates: Partial<FaqFormItem>) => void;
  onDelete: () => void;
  onDragStart: (e: DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onDrop: (e: DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
}

const FaqItemRow: FC<FaqItemRowProps> = ({
  item,
  index,
  isExpanded,
  canDelete,
  onToggleExpand,
  onChange,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}) => {
  const dragRef = useRef<HTMLDivElement>(null);

  const questionLabel = item.question?.trim()
    ? item.question
    : `Question ${index + 1}`;

  return (
    <div
      ref={dragRef}
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      style={{
        border: '1px solid #dfe5eb',
        borderRadius: '6px',
        marginBottom: '6px',
        background: '#fff',
      }}
    >
      {/* Collapsed header */}
      <div
        onClick={onToggleExpand}
        style={{ cursor: 'pointer', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Box verticalAlign="middle" gap="12px" style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{ cursor: 'grab', flexShrink: 0, display: 'flex' }}
            onClick={(e) => e.stopPropagation()}
          >
            <Move />
          </div>
          <Text
            weight="bold"
            size="small"
            ellipsis
            style={{ minWidth: 0 }}
          >
            {questionLabel}
          </Text>
          {!item.isPublished && (
            <Badge size="small" skin="warning">
              Draft
            </Badge>
          )}
        </Box>
        <Box verticalAlign="middle" gap="6px" style={{ flexShrink: 0 }}>
          {canDelete && (
            <IconButton
              size="small"
              skin="inverted"
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                onDelete();
              }}
            >
              <Delete />
            </IconButton>
          )}
          <IconButton size="small" skin="inverted">
            {isExpanded ? <ChevronUp /> : <ChevronDown />}
          </IconButton>
        </Box>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <>
          <Divider />
          <Box direction="vertical" padding="18px" gap="18px">
            <Input
              size="medium"
              placeholder="Enter question"
              value={item.question}
              onChange={(e) => onChange({ question: e.target.value })}
            />
            <RichTextInputArea
              key={`rta-${item._id}`}
              initialValue={item.answer}
              onChange={(val) => onChange({ answer: val })}
              minHeight="120px"
              placeholder="Enter answer"
            />
            <Box verticalAlign="middle" gap="12px">
              <ToggleSwitch
                size="small"
                checked={item.isPublished}
                onChange={() =>
                  onChange({ isPublished: !item.isPublished })
                }
              />
              <Text size="small">Published</Text>
            </Box>
          </Box>
        </>
      )}
    </div>
  );
};

export default FaqItemRow;
