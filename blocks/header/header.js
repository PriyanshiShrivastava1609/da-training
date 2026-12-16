import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

export default async function decorate(block) {
  const lang = window.location.pathname.startsWith('/ko')
    ? 'ko'
    : 'en';

  const navMeta = getMetadata('nav');

  const navPath = navMeta
    ? new URL(navMeta, window.location.href).pathname
    : `/${lang}/nav`;

  console.log('Current language:', lang);
  console.log('Loading navigation:', navPath);

  const fragment = await loadFragment(navPath);

  block.textContent = '';

  const nav = document.createElement('nav');
  nav.id = 'nav';

  const wrapper = document.createElement('div');
  wrapper.className = 'nav-wrapper';

  const brand = document.createElement('div');
  brand.className = 'nav-brand';

  const sections = document.createElement('div');
  sections.className = 'nav-sections';

  const tools = document.createElement('div');
  tools.className = 'nav-tools';

  const menuItems = [
    {
      text: lang === 'ko' ? '홈' : 'Home',
      href: `/${lang}/`,
    },
    {
      text: lang === 'ko' ? '솔루션' : 'Solutions',
      href: `/${lang}/solutions`,
    },
    {
      text: lang === 'ko' ? '회사 소개' : 'About Us',
      href: `/${lang}/about-us`,
    },
  ];

  const createLink = (text, href) => {
    const link = document.createElement('a');
    link.textContent = text;
    link.href = href;
    return link;
  };

  // Brand
  brand.append(
    createLink(
      lang === 'ko' ? 'EDS 교육' : 'EDS Training',
      `/${lang}/`,
    ),
  );

  // Read correctly structured navigation from DA
  if (fragment && fragment.children.length === 3) {
    const [brandSection, menuSection, toolsSection] =
      fragment.children;

    brand.replaceChildren(...brandSection.childNodes);
    sections.append(...menuSection.childNodes);
    tools.append(...toolsSection.childNodes);
  } else {
    // Fallback for missing or single-section DA navigation
    const ul = document.createElement('ul');

    menuItems.forEach((item) => {
      const li = document.createElement('li');
      li.append(createLink(item.text, item.href));
      ul.append(li);
    });

    sections.append(ul);

    const english = createLink('English', '/en/');
    const korean = createLink('한국어', '/ko/');

    english.classList.toggle('active', lang === 'en');
    korean.classList.toggle('active', lang === 'ko');

    tools.append(english, korean);
  }

  // Mobile navigation
  const hamburger = document.createElement('button');

  hamburger.className = 'nav-hamburger';
  hamburger.type = 'button';
  hamburger.textContent = '☰';
  hamburger.setAttribute('aria-label', 'Toggle navigation');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-controls', 'nav');

  hamburger.addEventListener('click', () => {
    const expanded = nav.classList.toggle('menu-open');

    hamburger.setAttribute('aria-expanded', expanded);
    hamburger.textContent = expanded ? '✕' : '☰';
  });

  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      nav.classList.remove('menu-open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.textContent = '☰';
      hamburger.focus();
    }
  });

  nav.append(brand, hamburger, sections, tools);
  wrapper.append(nav);
  block.append(wrapper);
}