// This file is the Editor preview entry point for your component.
// Override or extend it when you need Editor-specific behavior or rendering
// (e.g. mock data, Editor-only interactions, or a different visual state).

import React from 'react';
import type { ComponentProps, FC } from 'react';
import {
  withDefaults,
  withFallbackPlaceholder,
} from '@wix/react-component-utils';
import Component from './image-carousel';
import { EditorContext } from './image-carousel.context';
import { defaultProps } from './image-carousel.props';

const editorValue = { isEditor: true };

// In the editor, setup problems (no carousel selected, inactive, empty) are explained
// with a hint inside the component. Visitors on the live site never see them.
const ImageCarouselPreview: FC<ComponentProps<typeof Component>> = (props) => {
  return (
    <EditorContext.Provider value={editorValue}>
      <Component {...props} />
    </EditorContext.Provider>
  );
};

const ImageCarouselPreviewWithFallback = withFallbackPlaceholder(ImageCarouselPreview, {
  requiredDataFields: ['carouselId'],
  rootClassName: 'image-carousel',
});

export default withDefaults(
  ImageCarouselPreviewWithFallback,
  defaultProps
);
