import { app } from '@wix/custom-extensions';
import myPage from './extensions/dashboard/pages/my-page/my-page.extension.ts';
import carouselForm from './extensions/dashboard/modals/carousel-form/carousel-form.extension.ts';
import confirmDelete from './extensions/dashboard/modals/confirm-delete/confirm-delete.extension.ts';

import dataCollections from './extensions/backend/data-collections/data-collections.extension.ts';

import imageCarousel from './extensions/site/components/image-carousel/image-carousel.extension.ts';
import imageCarouselPanel from './extensions/site/components/image-carousel/panel.registration.ts';

export default app()
  .use(myPage)
  .use(carouselForm)
  .use(confirmDelete)
  .use(dataCollections)
  .use(imageCarousel)
  .use(imageCarouselPanel);
