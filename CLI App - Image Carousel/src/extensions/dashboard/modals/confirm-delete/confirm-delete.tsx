import type { FC } from 'react';
import { dashboard } from '@wix/dashboard';
import { Loader, MessageModalLayout, Text, WixDesignSystemProvider } from '@wix/design-system';
import '@wix/design-system/styles.global.css';
import { parseConfirmDeleteParams } from '../../shared/modal-contract.ts';
import { useModalParams } from '../../shared/use-modal-params.ts';

const ConfirmDeleteModal: FC = () => {
  const params = useModalParams(parseConfirmDeleteParams);

  return (
    <WixDesignSystemProvider features={{ newColorsBranding: true }}>
      {params ? (
        <MessageModalLayout
          theme="destructive"
          title={params.title}
          content={<Text>{params.message}</Text>}
          primaryButtonText={params.confirmLabel}
          primaryButtonOnClick={() => dashboard.closeModal(true)}
          secondaryButtonText="Cancel"
          secondaryButtonOnClick={() => dashboard.closeModal()}
          onCloseButtonClick={() => dashboard.closeModal()}
        />
      ) : (
        <Loader size="small" />
      )}
    </WixDesignSystemProvider>
  );
};

export default ConfirmDeleteModal;
