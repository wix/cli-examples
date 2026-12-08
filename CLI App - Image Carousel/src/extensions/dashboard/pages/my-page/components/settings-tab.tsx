import { useState, type FC } from 'react';
import { Box, Button, Card, FormField, Input, NumberInput, Text, ToggleSwitch } from '@wix/design-system';
import type { CarouselInput } from '../../../shared/types.ts';
import { validateCarouselTitle, validateInterval } from '../../../shared/validation.ts';

interface Props {
  draft: CarouselInput;
  dirty: boolean;
  saving: boolean;
  /** Titles of the other carousels, for the unique-title check. */
  takenTitles: string[];
  onChange: (patch: Partial<CarouselInput>) => void;
  onReset: () => void;
  onSave: () => void;
}

const ToggleRow: FC<{ label: string; help: string; checked: boolean; onChange: (checked: boolean) => void }> = ({
  label,
  help,
  checked,
  onChange,
}) => (
  <Box gap="SP3" verticalAlign="middle">
    <ToggleSwitch checked={checked} aria-label={label} onChange={() => onChange(!checked)} />
    <Box direction="vertical">
      <Text weight="bold">{label}</Text>
      <Text size="small" secondary>{help}</Text>
    </Box>
  </Box>
);

export const SettingsTab: FC<Props> = ({ draft, dirty, saving, takenTitles, onChange, onReset, onSave }) => {
  const [touched, setTouched] = useState(false);
  const titleError = validateCarouselTitle(draft.title, takenTitles);
  const intervalError = validateInterval(draft.interval);
  const shownTitleError = (touched || dirty) && titleError ? titleError : undefined;
  const shownIntervalError = draft.autoplay && dirty && intervalError ? intervalError : undefined;
  const invalid = titleError !== null || (draft.autoplay && intervalError !== null);

  return (
    <Card>
      <Card.Header title="Carousel settings" subtitle="Control how this carousel is shown and played." />
      <Card.Divider />
      <Card.Content>
        <Box direction="vertical" gap="SP4" maxWidth="480px">
          <FormField label="Carousel title" required status={shownTitleError ? 'error' : undefined} statusMessage={shownTitleError}>
            <Input
              value={draft.title}
              status={shownTitleError ? 'error' : undefined}
              onBlur={() => setTouched(true)}
              onChange={(e) => onChange({ title: e.target.value })}
            />
          </FormField>
          <ToggleRow
            label="Active"
            help="Only active carousels are displayed on your site."
            checked={draft.isActive}
            onChange={(isActive) => onChange({ isActive })}
          />
          <ToggleRow
            label="Autoplay"
            help="Automatically move to the next slide."
            checked={draft.autoplay}
            onChange={(autoplay) => onChange({ autoplay })}
          />
          <FormField
            label="Slide duration"
            infoContent="How long each slide stays on screen when autoplay is on."
            infoIconAriaLabel="About slide duration"
            status={shownIntervalError ? 'error' : undefined}
            statusMessage={shownIntervalError}
          >
            <NumberInput
              value={Number.isFinite(draft.interval) ? draft.interval : ''}
              min={1}
              step={1}
              disabled={!draft.autoplay}
              suffix={<Box paddingRight="SP2"><Text size="small" secondary>seconds</Text></Box>}
              status={shownIntervalError ? 'error' : undefined}
              onChange={(value) => onChange({ interval: value ?? Number.NaN })}
            />
          </FormField>
          <Box gap="SP2">
            <Button disabled={!dirty || invalid || saving} onClick={onSave}>Save</Button>
            <Button priority="secondary" disabled={!dirty || saving} onClick={onReset}>Reset</Button>
          </Box>
        </Box>
      </Card.Content>
    </Card>
  );
};
