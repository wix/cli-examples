import { extensions } from '@wix/astro/builders';

export default extensions.embeddedScript({
  id: 'be46e334-9042-4a45-8615-8c5d2bbce1c5',
  name: 'testPopUp',
  placement: 'HEAD',
  scriptType: 'ESSENTIAL',
  source: './extensions/site/embedded-scripts/test-pop-up/test-pop-up.html',
});
