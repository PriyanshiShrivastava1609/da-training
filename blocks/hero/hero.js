export default function decorate(block) {
  const picture = block.querySelector('picture');
  const content = document.createElement('div');
  content.className = 'hero-content';

  const background = document.createElement('div');
  background.className = 'hero-background';

  if (picture) {
    background.append(picture);
  }

  const rows = [...block.children];

  rows.forEach((row) => {
    [...row.children].forEach((cell) => {
      while (cell.firstChild) {
        content.append(cell.firstChild);
      }
    });
  });

  // Remove empty paragraphs
  content.querySelectorAll('p').forEach((p) => {
    if (!p.textContent.trim() && !p.querySelector('img')) {
      p.remove();
    }
  });

  // Create CTA container
  const actions = document.createElement('div');
  actions.className = 'hero-actions';

  const links = [...content.querySelectorAll('a')];

  links.forEach((link, index) => {
    const parent = link.closest('p');

    link.className = index === 0
      ? 'hero-btn hero-btn-primary'
      : 'hero-btn hero-btn-secondary';

    actions.append(link);

    if (parent && !parent.textContent.trim()) {
      parent.remove();
    }
  });

  if (links.length) {
    content.append(actions);
  }

  block.replaceChildren(background, content);
}