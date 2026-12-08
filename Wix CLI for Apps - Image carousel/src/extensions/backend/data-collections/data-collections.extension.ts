import { extensions } from '@wix/custom-extensions'

import carouselsCollection from './carousels';

import carouselItemsCollection from './carousel-items';

export default extensions.dataCollections({
  id: '1d69d261-9c01-4dcd-a311-3b41f2a9922e',
  name: 'Data Collections',
  collections: [carouselsCollection, carouselItemsCollection],
});
