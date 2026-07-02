import { extensions } from '@wix/astro/builders';
import { LAYOUT } from '@wix/react-component-schema';
import { withEditorElementDefaults } from '@wix/react-component-utils';
import { editorElement } from './my-calculator-form.generated';
import { defaultProps } from './my-calculator-form';
import componentUrl from './component.tsx?url';

export default extensions.editorReactComponent({
  id: '29162caa-787b-4458-8b59-08711209cc8f',
  type: '<CODE_IDENTIFIER>.CalculatorForm',
  displayName: 'Calculator Form',
  description: 'A calculator form that sums numeric inputs and displays the total.',
  editorElement: withEditorElementDefaults({
    ...editorElement,
    layout: {
      resizeDirection: LAYOUT.RESIZE_DIRECTION.horizontalAndVertical,
      contentResizeDirection: LAYOUT.CONTENT_RESIZE_DIRECTION.vertical,
    },
  }, defaultProps),
  installation: {
    staticContainer: 'HOMEPAGE',
    initialSize: {
      width: {
        sizingType: LAYOUT.SIZING_TYPE.pixels,
        pixels: 360,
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
  },
});
