import { extensions } from '@wix/astro/builders';
import config from './my-modal.config.ts';

export default extensions.dashboardModal({
  id: '28978c5e-f18b-4807-8e1d-a08af09291e4',
  title: config.title,
  width: config.width,
  height: config.height,
  component: './extensions/dashboard/modals/my-modal/my-modal.tsx',
});
