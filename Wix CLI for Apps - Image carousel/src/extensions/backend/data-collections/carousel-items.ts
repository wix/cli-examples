import type { DataCollection } from '@wix/custom-extensions'
import { collectionIdSuffix as carouselsCollectionIdSuffix } from './carousels';

export const collectionIdSuffix = 'carousel-items';

export default {
  idSuffix: collectionIdSuffix,
  displayName: 'Carousel Items',
  fields: [
    {
      type: 'TEXT',
      displayName: 'Title',
      key: 'title',
    },
    {
      type: 'IMAGE',
      displayName: 'Image',
      key: 'image',
    },
    {
      type: 'TEXT',
      displayName: 'Description',
      key: 'description',
    },
    {
      type: 'TEXT',
      displayName: 'Button Text',
      key: 'buttonText',
    },
    {
      type: 'URL',
      displayName: 'Button URL',
      key: 'buttonUrl',
    },
    {
      type: 'NUMBER',
      displayName: 'Sort Order',
      key: 'sortOrder',
      numberOptions: { min: 1 },
    },
    {
      type: 'BOOLEAN',
      displayName: 'Is Active',
      key: 'isActive',
    },
    {
      type: 'REFERENCE',
      displayName: 'Carousel',
      key: 'carousel',
      referenceOptions: {
        referencedCollectionId: carouselsCollectionIdSuffix,
      }
    }
  ],
  displayField: 'title',
  dataPermissions: {
    itemInsert: 'CMS_EDITOR',
    itemRead: 'ANYONE',
    itemRemove: 'CMS_EDITOR',
    itemUpdate: 'CMS_EDITOR',
  },
  indexes: [],
  initialData: [],
} satisfies DataCollection;
