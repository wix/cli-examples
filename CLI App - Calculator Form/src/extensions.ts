import { app } from '@wix/astro/builders';
import myPage from './extensions/dashboard/pages/my-page/my-page.extension.ts';

import myCalculatorForm from './extensions/site/components/my-calculator-form/my-calculator-form.extension.ts';

export default app()
  .use(myPage).use(myCalculatorForm);
