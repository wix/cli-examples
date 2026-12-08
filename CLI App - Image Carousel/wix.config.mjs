// @ts-check
import { defineWixConfig } from '@wix/cli/config';
import customExtensions from '@wix/custom-extensions/flow';
import zeroConfig from '@wix/cli-zero-config-flow';

const appId = '<YOUR_APP_ID>';

export default defineWixConfig({
  flows: [
    customExtensions({
      appId,
      projectId: 'image-carousel',
      namespace: '<YOUR_APP_NAMESPACE>',
      codeIdentifier: 'identifier_image_carousel',
    }),
    zeroConfig({ appId }),
  ],
});
