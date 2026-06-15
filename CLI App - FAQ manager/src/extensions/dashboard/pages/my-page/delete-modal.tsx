import type { FC } from 'react';
import { Modal, MessageModalLayout } from '@wix/design-system';

interface DeleteModalProps {
  isOpen: boolean;
  setName: string;
  onConfirm: () => void;
  onClose: () => void;
}

const DeleteModal: FC<DeleteModalProps> = ({
  isOpen,
  setName,
  onConfirm,
  onClose,
}) => (
  <Modal isOpen={isOpen} onRequestClose={onClose} shouldCloseOnOverlayClick={false}>
    <MessageModalLayout
      theme="destructive"
      title="Delete FAQ Set"
      primaryButtonText="Delete"
      primaryButtonOnClick={onConfirm}
      secondaryButtonText="Cancel"
      secondaryButtonOnClick={onClose}
      onCloseButtonClick={onClose}
    >
      Are you sure you want to delete <strong>{setName}</strong> and all of its
      questions? This action cannot be undone.
    </MessageModalLayout>
  </Modal>
);

export default DeleteModal;
