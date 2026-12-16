
import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-list';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'card-item';

    [...row.children].forEach((cell) => {
      const picture = cell.querySelector('picture');

      if (
        picture
        && cell.textContent.trim() === ''
      ) {
        cell.classList.add('cards-card-image');
      } else {
        cell.classList.add('cards-card-body');
      }

      li.append(cell);
    });

    ul.append(li);
  });

  // Optimize authored card images.
  ul.querySelectorAll('picture > img').forEach((img) => {
    const picture = img.closest('picture');

    picture.replaceWith(
      createOptimizedPicture(
        img.src,
        img.alt,
        false,
        [{ width: '750' }],
      ),
    );
  });

  // Apply CTA styling to authored links.
  ul.querySelectorAll('.cards-card-body a').forEach((link) => {
    link.classList.add('card-cta');
  });

  block.replaceChildren(ul);
}
