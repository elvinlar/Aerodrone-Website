(() => {
  const images = document.querySelectorAll(
    '.drone-lineup-card img, .other-sale-grid article > img, .sale-image img, .inclusion-item img, .mini-drone-grid img'
  );

  if (!images.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'image-lightbox';
  dialog.setAttribute('aria-label', 'Full-screen image preview');
  dialog.innerHTML = '<button class="image-lightbox-close" type="button" aria-label="Close image preview">×</button><img class="image-lightbox-photo" alt=""><p class="image-lightbox-caption"></p>';
  document.body.append(dialog);

  const preview = dialog.querySelector('.image-lightbox-photo');
  const caption = dialog.querySelector('.image-lightbox-caption');
  const closeButton = dialog.querySelector('.image-lightbox-close');

  function openPreview(image) {
    preview.src = image.currentSrc || image.src;
    preview.alt = image.alt;
    caption.textContent = image.alt;
    dialog.showModal();
  }

  images.forEach((image) => {
    image.classList.add('image-lightbox-trigger');
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', `View ${image.alt || 'image'} full screen`);
    image.addEventListener('click', (event) => {
      event.preventDefault();
      openPreview(image);
    });
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPreview(image);
      }
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
