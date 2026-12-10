const preview = document.querySelector('#product-preview');
const controls = preview.querySelector('.preview-controls');
const screenshot = preview.querySelector('img');
const imageLink = screenshot.closest('a');
const originalLink = preview.querySelector('.preview-original');
const buttons = controls.querySelectorAll('button');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const path = `assets/${button.dataset.image}-v1.5.png`;
    const label = `查看${button.textContent}原图`;

    screenshot.src = path;
    screenshot.alt = button.dataset.description;
    imageLink.href = path;
    imageLink.setAttribute('aria-label', label);
    originalLink.href = path;
    originalLink.setAttribute('aria-label', label);

    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
  });
}

controls.hidden = false;
preview.querySelector('.preview-caption').hidden = true;
