import type { DataCollection } from '@wix/custom-extensions'

export const collectionIdSuffix = 'carousels';

export default {
  idSuffix: collectionIdSuffix,
  displayName: 'Carousels',
  fields: [
    {
      type: 'TEXT',
      displayName: 'Carousel Title',
      key: 'title',
      textOptions: { textValidation: {minLength: 1 }}
    },
    {
      type: 'BOOLEAN',
      displayName: 'Is Active',
      key: 'isActive',
    },
    {
      type: 'BOOLEAN',
      displayName: 'Autoplay',
      key: 'autoplay',
    },
    {
      type: 'NUMBER',
      displayName: 'Interval (seconds)',
      key: 'interval',
      numberOptions: { min: 1 },
    },
  ],
  displayField: 'title',
  dataPermissions: {
    itemInsert: 'CMS_EDITOR',
    itemRead: 'ANYONE',
    itemRemove: 'CMS_EDITOR',
    itemUpdate: 'CMS_EDITOR',
  },
  indexes: [
    { fields: [{ path: 'title', order: 'ASC' }], unique: true },
  ],
  initialData: [],
} satisfies DataCollection;
