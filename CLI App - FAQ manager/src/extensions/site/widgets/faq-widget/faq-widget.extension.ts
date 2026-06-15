import { extensions } from '@wix/astro/builders';

export default extensions.customElement({
  id: 'd802fdcd-df20-465b-a88f-b8c82c651df6',
  name: 'FAQ Widget',
  width: {
    defaultWidth: 800,
    allowStretch: true,
  },
  height: {
    defaultHeight: 400,
  },
  installation: {
    autoAdd: true
  },
  presets: [
    {
      id: '3cdf17d3-b370-4a78-8b67-e42db65f1934',
      name: 'FAQ',
      thumbnailUrl: '{{BASE_URL}}/faq-widget-thumbnail.png',
    },
  ],
  tagName: 'faq-widget',
  element: './extensions/site/widgets/faq-widget/faq-widget.tsx',
  settings: './extensions/site/widgets/faq-widget/faq-widget.panel.tsx',
});
