(() => {
  const specCards = [...document.querySelectorAll('.mini-drone-grid article')];
  const openButtons = document.querySelectorAll('[data-specs-model]');
  if (!specCards.length || !openButtons.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'spec-viewer';
  dialog.setAttribute('aria-label', 'Full drone specifications');
  dialog.innerHTML = '<button class="spec-viewer-close" type="button" aria-label="Close specifications">×</button><div class="spec-viewer-layout"><img class="spec-viewer-image" alt=""><div class="spec-viewer-copy"><p class="section-index">DRONE SPECIFICATIONS</p><h2></h2><p class="spec-viewer-description"></p><dl class="model-specs"></dl></div></div>';
  document.body.append(dialog);

  const image = dialog.querySelector('.spec-viewer-image');
  const title = dialog.querySelector('h2');
  const description = dialog.querySelector('.spec-viewer-description');
  const list = dialog.querySelector('.model-specs');

  openButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const model = button.dataset.specsModel.toUpperCase();
      const card = specCards.find((item) => item.querySelector('h3')?.textContent.toUpperCase().includes(model));
      if (!card) return;

      const sourceImage = card.querySelector('img');
      image.src = sourceImage.currentSrc || sourceImage.src;
      image.alt = sourceImage.alt;
      title.textContent = card.querySelector('h3').textContent;
      description.textContent = card.querySelector(':scope > p')?.textContent ?? '';
      list.replaceChildren(...[...card.querySelectorAll('.model-specs > div')].map((row) => row.cloneNode(true)));
      dialog.showModal();
    });
  });

  dialog.querySelector('.spec-viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
