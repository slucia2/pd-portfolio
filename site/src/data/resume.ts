import fs from 'node:fs';
import path from 'node:path';
import { navCta } from './home';

/** Resume link for the nav and footer. Null until the PDF is in site/public/. */
export const resumeHref = () =>
  navCta.resume && fs.existsSync(path.join(process.cwd(), 'public', navCta.resume)) ? navCta.resume : null;
