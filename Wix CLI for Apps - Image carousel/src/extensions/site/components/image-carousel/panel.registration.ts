import { extensions } from '@wix/custom-extensions';
import { IMAGE_CAROUSEL_PANEL_ID } from './panel-id';
import panelUrl from './panel.tsx?url';

export default extensions.editorReactComponentPanel({
  id: IMAGE_CAROUSEL_PANEL_ID,
  displayName: 'Carousel settings',
  contentType: 'code',
  code: {
    bundleUrl: panelUrl,
  },
  size: {
    height: 360,
    width: 'MEDIUM',
  },
});
