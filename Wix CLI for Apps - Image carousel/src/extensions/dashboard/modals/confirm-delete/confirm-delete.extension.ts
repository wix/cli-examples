import { extensions } from '@wix/custom-extensions';
import { MODAL_IDS } from '../../shared/modal-contract.ts';

export default extensions.dashboardModal({
  id: MODAL_IDS.confirmDelete,
  title: 'Confirm delete',
  width: 480,
  height: 260,
  component: './extensions/dashboard/modals/confirm-delete/confirm-delete.tsx',
});
