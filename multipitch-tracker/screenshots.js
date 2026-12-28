const viewer = document.querySelector('#image-viewer');
if (typeof viewer.showModal === 'function') {
  const preview = viewer.querySelector('img');
  for (const link of document.querySelectorAll('figure a')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.src = link.href;
      preview.alt = link.querySelector('img').alt;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
}

const featureMenu = document.querySelector('.feature-menu');
const menuToggle = featureMenu.querySelector('summary');

featureMenu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && featureMenu.open) {
    featureMenu.open = false;
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!featureMenu.contains(event.target) || event.target.closest('.feature-menu a')) {
    featureMenu.open = false;
  }
});
