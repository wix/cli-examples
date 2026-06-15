import { app } from '@wix/astro/builders';
import myPage from './extensions/dashboard/pages/my-page/my-page.extension.ts';
import faqWidget from './extensions/site/widgets/faq-widget/faq-widget.extension.ts';
import testPopUp from './extensions/site/embedded-scripts/test-pop-up/test-pop-up.extension.ts';
import myModal from './extensions/dashboard/modals/my-modal/my-modal.extension.ts';
import dataCollections from './extensions/backend/data-collections/data-collections.extension.ts';

export default app()
  .use(myPage).use(faqWidget).use(testPopUp).use(myModal).use(dataCollections);
