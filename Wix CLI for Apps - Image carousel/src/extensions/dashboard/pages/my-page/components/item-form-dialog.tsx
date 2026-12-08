import { useState, type FC } from 'react';
import { dashboard } from '@wix/dashboard';
import {
  Box,
  Button,
  CustomModalLayout,
  FormField,
  Image,
  Input,
  InputArea,
  Loader,
  Modal,
  Text,
  ToggleSwitch,
} from '@wix/design-system';
import { Image as ImageIcon } from '@wix/wix-ui-icons-common';
import { pickImageFromMediaManager, toImageSrc } from '../../../shared/media.ts';
import type { ItemFormParams } from '../../../shared/modal-contract.ts';
import type { CarouselItemInput } from '../../../shared/types.ts';
import { hasErrors, isValidImageUrl, validateItem } from '../../../shared/validation.ts';

interface Props {
  params: ItemFormParams;
  /** Called with the final values on save, or `null` when the dialog is cancelled. */
  onClose: (values: CarouselItemInput | null) => void;
}

/**
 * Add/edit item form.
 *
 * It is rendered inside the page (not as a separate dashboard modal) on purpose: the dashboard
 * cannot open the Media Manager from within a dashboard modal, but it opens it fine on top of the
 * page, so the form stays open underneath while the user picks an image.
 */
export const ItemFormDialog: FC<Props> = ({ params, onClose }) => {
  const initial = params.values;
  const [title, setTitle] = useState(initial.title);
  const [image, setImage] = useState(initial.image);
  const [description, setDescription] = useState(initial.description);
  const [buttonText, setButtonText] = useState(initial.buttonText);
  const [buttonUrl, setButtonUrl] = useState(initial.buttonUrl);
  const [isActive, setIsActive] = useState(initial.isActive);
  const [submitted, setSubmitted] = useState(false);
  const [picking, setPicking] = useState(false);

  const errors = validateItem({ title, image, buttonText, buttonUrl });
  const err = <K extends keyof typeof errors>(key: K) => (submitted ? errors[key] : undefined);
  const cancel = (): void => onClose(null);

  const chooseImage = async (): Promise<void> => {
    setPicking(true);
    try {
      const url = await pickImageFromMediaManager();
      if (url) setImage(url);
    } catch (error: unknown) {
      console.error('Could not open the Media Manager.', error);
      dashboard.showToast({ message: 'Could not open the Media Manager.', type: 'error' });
    } finally {
      setPicking(false);
    }
  };

  const hasImage = isValidImageUrl(image);
  const uploadButton = (
    <Button
      size="small"
      priority="secondary"
      prefixIcon={picking ? <Loader size="tiny" /> : <ImageIcon />}
      disabled={picking}
      onClick={chooseImage}
    >
      Upload image
    </Button>
  );

  const save = (): void => {
    setSubmitted(true);
    if (hasErrors(errors)) return;
    onClose({
      title: title.trim(),
      image: image.trim(),
      description: description.trim(),
      buttonText: buttonText.trim(),
      buttonUrl: buttonUrl.trim(),
      isActive,
    });
  };

  return (
    <Modal isOpen shouldCloseOnOverlayClick={false} onRequestClose={cancel} screen="desktop">
      <CustomModalLayout
        width={600}
        title={params.mode === 'create' ? 'Add item' : 'Edit item'}
        subtitle={`Slide in "${params.carouselTitle}"`}
        primaryButtonText={params.mode === 'create' ? 'Add item' : 'Save'}
        primaryButtonOnClick={save}
        secondaryButtonText="Cancel"
        secondaryButtonOnClick={cancel}
        onCloseButtonClick={cancel}
        content={
          <Box direction="vertical" gap="SP4">
            <FormField label="Title" required status={err('title') ? 'error' : undefined} statusMessage={err('title')}>
              <Input value={title} autoFocus status={err('title') ? 'error' : undefined} onChange={(e) => setTitle(e.target.value)} />
            </FormField>
            <FormField label="Image" required status={err('image') ? 'error' : undefined} statusMessage={err('image')}>
              {hasImage ? (
                <div style={{ position: 'relative', height: 160, borderRadius: 8, overflow: 'hidden', background: '#f0f4f7' }}>
                  <Image src={toImageSrc(image)} alt="Image preview" width="100%" height="160px" fit="cover" />
                  <div style={{ position: 'absolute', right: 12, bottom: 12 }}>
                    {uploadButton}
                  </div>
                </div>
              ) : (
                <Box
                  height="160px"
                  borderRadius="8px"
                  backgroundColor="D80"
                  border={`1px dashed ${err('image') ? '#DF3131' : '#AEBBC8'}`}
                  direction="vertical"
                  gap="SP2"
                  align="center"
                  verticalAlign="middle"
                >
                  <Text size="small" secondary>No image selected yet</Text>
                  {uploadButton}
                </Box>
              )}
            </FormField>
            <FormField label="Description">
              <InputArea value={description} rows={3} maxLength={300} hasCounter onChange={(e) => setDescription(e.target.value)} />
            </FormField>
            <Box gap="SP3">
              <Box flex="1">
                <FormField label="Button text" status={err('buttonText') ? 'error' : undefined} statusMessage={err('buttonText')}>
                  <Input value={buttonText} placeholder="e.g. Shop now" status={err('buttonText') ? 'error' : undefined} onChange={(e) => setButtonText(e.target.value)} />
                </FormField>
              </Box>
              <Box flex="1">
                <FormField label="Button URL" status={err('buttonUrl') ? 'error' : undefined} statusMessage={err('buttonUrl')}>
                  <Input value={buttonUrl} placeholder="https://..." status={err('buttonUrl') ? 'error' : undefined} onChange={(e) => setButtonUrl(e.target.value)} />
                </FormField>
              </Box>
            </Box>
            <Box gap="SP2" verticalAlign="middle">
              <ToggleSwitch checked={isActive} onChange={() => setIsActive((v) => !v)} />
              <Box direction="vertical">
                <Text weight="bold">Active</Text>
                <Text size="small" secondary>Inactive items are hidden from the carousel.</Text>
              </Box>
            </Box>
          </Box>
        }
      />
    </Modal>
  );
};
