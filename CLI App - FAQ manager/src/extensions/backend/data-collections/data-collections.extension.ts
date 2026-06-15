import { extensions } from '@wix/astro/builders';
import faqCollection from './faq';

export default extensions.dataCollections({
  id: '5fbe591d-2ccb-427a-ae0d-033bf487a0bb',
  name: 'Data Collections',
  collections: faqCollection,
});
