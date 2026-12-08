import { useState, type FC } from 'react';
import { dashboard } from '@wix/dashboard';
import {
  Box,
  CustomModalLayout,
  FormField,
  Input,
  Loader,
  NumberInput,
  Text,
  ToggleSwitch,
  WixDesignSystemProvider,
} from '@wix/design-system';
import '@wix/design-system/styles.global.css';
import { parseCarouselFormParams, type CarouselFormParams } from '../../shared/modal-contract.ts';
import { useModalParams } from '../../shared/use-modal-params.ts';
import { validateCarouselTitle, validateInterval } from '../../shared/validation.ts';

const CarouselForm: FC<{ params: CarouselFormParams }> = ({ params }) => {
  const [title, setTitle] = useState(params.values.title);
  const [isActive, setIsActive] = useState(params.values.isActive);
  const [autoplay, setAutoplay] = useState(params.values.autoplay);
  const [interval, setIntervalSeconds] = useState<number | null>(params.values.interval);
  const [submitted, setSubmitted] = useState(false);

  const titleError = validateCarouselTitle(title, params.takenTitles);
  const intervalError = autoplay ? validateInterval(interval) : null;
  const showTitleError = submitted && titleError !== null;
  const showIntervalError = submitted && intervalError !== null;

  const close = (): void => dashboard.closeModal();

  const save = (): void => {
    setSubmitted(true);
    if (titleError !== null || intervalError !== null) return;
    dashboard.closeModal({
      values: {
        title: title.trim(),
        isActive,
        autoplay,
        interval: interval !== null && interval >= 1 ? interval : params.values.interval,
      },
    });
  };

  return (
    <CustomModalLayout
      width={540}
      title={params.mode === 'create' ? 'Create carousel' : 'Edit carousel'}
      subtitle="Set the name and playback behavior of this carousel."
      primaryButtonText={params.mode === 'create' ? 'Create' : 'Save'}
      primaryButtonOnClick={save}
      secondaryButtonText="Cancel"
      secondaryButtonOnClick={close}
      onCloseButtonClick={close}
      content={
        <Box direction="vertical" gap="SP4">
          <FormField label="Carousel title" required status={showTitleError ? 'error' : undefined} statusMessage={showTitleError ? titleError : undefined}>
            <Input
              value={title}
              placeholder="e.g. Homepage Hero"
              autoFocus
              status={showTitleError ? 'error' : undefined}
              onChange={(e) => setTitle(e.target.value)}
              onEnterPressed={save}
            />
          </FormField>
          <Box gap="SP2" verticalAlign="middle">
            <ToggleSwitch checked={isActive} onChange={() => setIsActive((v) => !v)} />
            <Box direction="vertical">
              <Text weight="bold">Active</Text>
              <Text size="small" secondary>Only active carousels are shown on your site.</Text>
            </Box>
          </Box>
          <Box gap="SP2" verticalAlign="middle">
            <ToggleSwitch checked={autoplay} onChange={() => setAutoplay((v) => !v)} />
            <Box direction="vertical">
              <Text weight="bold">Autoplay</Text>
              <Text size="small" secondary>Automatically advance to the next slide.</Text>
            </Box>
          </Box>
          <FormField
            label="Slide duration"
            infoContent="How long each slide is displayed before moving on."
            infoIconAriaLabel="About slide duration"
            status={showIntervalError ? 'error' : undefined}
            statusMessage={showIntervalError ? intervalError : undefined}
          >
            <NumberInput
              value={interval ?? ''}
              min={1}
              step={1}
              disabled={!autoplay}
              suffix={<Box paddingRight="SP2"><Text size="small" secondary>seconds</Text></Box>}
              status={showIntervalError ? 'error' : undefined}
              onChange={(value) => setIntervalSeconds(value)}
            />
          </FormField>
        </Box>
      }
    />
  );
};

const CarouselFormModal: FC = () => {
  const params = useModalParams(parseCarouselFormParams);
  return (
    <WixDesignSystemProvider features={{ newColorsBranding: true }}>
      {params ? <CarouselForm params={params} /> : <Loader size="small" />}
    </WixDesignSystemProvider>
  );
};

export default CarouselFormModal;
