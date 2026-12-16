
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

export default async function decorate(block) {
  const locale = window.location.pathname.split('/')[1];
  const language = locale === 'ko' ? 'ko' : 'en';

  const footerMeta = getMetadata('footer');

  const footerPath = footerMeta
    ? new URL(footerMeta, window.location.href).pathname
    : `/${language}/fragments/footer`;

  const fragment = await loadFragment(footerPath);

  if (!fragment) {
    console.warn('Footer fragment not found:', footerPath);
    return;
  }

  const footerContent = document.createElement('div');
  footerContent.className = 'footer-content';

  const columns = document.createElement('div');
  columns.className = 'footer-columns';

  const bottom = document.createElement('div');
  bottom.className = 'footer-bottom';

  let currentColumn = null;

  const wrappers = fragment.querySelectorAll(
    '.default-content-wrapper',
  );

  wrappers.forEach((wrapper) => {
    [...wrapper.children].forEach((element) => {
      const tag = element.tagName;

      // Copyright content
      if (element.textContent.trim().startsWith('©')) {
        bottom.append(element);
        return;
      }

      // Ignore horizontal separators
      if (tag === 'HR') return;

      // Create a new column for every heading
      if (/^H[1-6]$/.test(tag)) {
        currentColumn = document.createElement('div');
        currentColumn.className = 'footer-column';
        columns.append(currentColumn);
      }

      if (!currentColumn) {
        currentColumn = document.createElement('div');
        currentColumn.className = 'footer-column';
        columns.append(currentColumn);
      }

      currentColumn.append(element);
    });
  });

  footerContent.append(columns);

  if (bottom.childElementCount) {
    footerContent.append(bottom);
  }

  block.replaceChildren(footerContent);
}
