export default function decorate(block) {
  const rows = [...block.children];

  if (!rows.length) return;

  const cols = rows[0].children.length;
  block.classList.add(`columns-${cols}-cols`);

  rows.forEach((row) => {
    row.classList.add('columns-row');

    [...row.children].forEach((col) => {
      const picture = col.querySelector('picture');
      const image = col.querySelector('img');

      if (picture || image) {
        col.classList.add('columns-img-col');
      } else {
        col.classList.add('columns-content-col');
      }

      // Apply consistent CTA classes
      col.querySelectorAll('a[href]').forEach((link) => {
        link.classList.remove('primary', 'secondary');
        link.classList.add('button', 'columns-cta');
      });
    });
  });
}