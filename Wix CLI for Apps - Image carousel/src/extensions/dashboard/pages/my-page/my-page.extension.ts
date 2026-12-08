import { extensions } from '@wix/custom-extensions';

export default extensions.dashboardPage({
  id: '391dbdd7-7783-47ee-99a4-5966a70977ba',
  title: 'Gallery Manager',
  routePath: '',
  component: './extensions/dashboard/pages/my-page/my-page.tsx',
  fullPage: false,
  metaData: {
    searchable: true,
    description: 'Manage My Page in your dashboard.',
  },
});
