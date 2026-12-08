import { extensions } from '@wix/custom-extensions';
import { MODAL_IDS } from '../../shared/modal-contract.ts';

export default extensions.dashboardModal({
  id: MODAL_IDS.carouselForm,
  title: 'Carousel',
  width: 540,
  height: 480,
  component: './extensions/dashboard/modals/carousel-form/carousel-form.tsx',
});
