import { extensions } from '@wix/custom-extensions'
import { ACTIONS, LAYOUT } from '@wix/react-component-schema';
import { withEditorElementDefaults } from '@wix/react-component-utils';
import { deepmerge } from 'deepmerge-ts';
import { editorElement } from './image-carousel.generated';
import { defaultProps } from './image-carousel.props';
import { IMAGE_CAROUSEL_PANEL_ID } from './panel-id';
import componentUrl from './component.tsx?url';
import componentPreviewUrl from './component.preview.tsx?url';

const editorElementWithDefaults = withEditorElementDefaults(
  editorElement,
  defaultProps
);

export default extensions.editorReactComponent({
  id: 'ca0733b3-01d1-459e-aa57-e79737dbcf1b',
  // Must be `<your code identifier>.ImageCarousel` (see README, Quick Start).
  type: '<YOUR_CODE_IDENTIFIER>.ImageCarousel',
  displayName: "Image Carousel",
  description: "Image Carousel",
  editorElement: deepmerge(
    editorElementWithDefaults,
    {
      displayName: 'Image Carousel',
      layout: {
        resizeDirection: LAYOUT.RESIZE_DIRECTION.horizontalAndVertical,
        contentResizeDirection: LAYOUT.CONTENT_RESIZE_DIRECTION.vertical,
      },
      // Replaces the auto-generated Settings panel with a carousel picker.
      actions: {
        settings: {
          execution: {
            actionType: ACTIONS.ACTION_TYPE.panel,
            panel: {
              panelType: ACTIONS.PANEL_TYPE.panelId,
              panelId: IMAGE_CAROUSEL_PANEL_ID,
            },
          },
        },
      },
    }
  ),
  installation: {
    initialSize: {
      width: {
        sizingType: LAYOUT.SIZING_TYPE.pixels,
        pixels: 600,
      },
      height: {
        sizingType: LAYOUT.SIZING_TYPE.content,
      },
    },
  },
  resources: {
    client: {
      componentUrl,
    },
    editor: {
      componentUrl: componentPreviewUrl,
    },
  },
});
