// Click-to-zoom for the photos in <main>. Without JavaScript the photos simply stay as they are.
(function () {
  if (typeof HTMLDialogElement !== 'function') return;

  var nl = (document.documentElement.lang || '').slice(0, 2) === 'nl';
  var t = nl
    ? { open: 'Vergroot foto', close: 'Sluiten', prev: 'Vorige foto', next: 'Volgende foto', of: 'van' }
    : { open: 'Enlarge photo', close: 'Close', prev: 'Previous photo', next: 'Next photo', of: 'of' };

  var imgs = Array.prototype.filter.call(
    document.querySelectorAll('main picture img'),
    function (img) { return !img.closest('a, button'); }
  );
  if (!imgs.length) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'zoom-dialog';
  dialog.setAttribute('aria-label', t.open);
  dialog.innerHTML =
    '<figure class="zoom-figure"><img class="zoom-img" alt=""><figcaption class="zoom-caption"></figcaption></figure>' +
    '<button type="button" class="zoom-btn zoom-close" aria-label="' + t.close + '">&times;</button>' +
    '<button type="button" class="zoom-btn zoom-prev" aria-label="' + t.prev + '">&#8249;</button>' +
    '<button type="button" class="zoom-btn zoom-next" aria-label="' + t.next + '">&#8250;</button>';
  document.body.appendChild(dialog);

  var big = dialog.querySelector('.zoom-img');
  var caption = dialog.querySelector('.zoom-caption');
  var current = 0;
  var opener = null;

  function show(i) {
    current = (i + imgs.length) % imgs.length;
    var img = imgs[current];
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    caption.textContent = img.alt + ' (' + (current + 1) + ' ' + t.of + ' ' + imgs.length + ')';
  }

  function open(i, from) {
    opener = from;
    show(i);
    document.documentElement.classList.add('zoom-open');
    dialog.showModal();
  }

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('zoom-open');
    big.removeAttribute('src');
    if (opener) opener.focus();
  });

  // The image itself becomes the control, so the page layout around it stays exactly the same.
  imgs.forEach(function (img, i) {
    img.classList.add('zoomable');
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-haspopup', 'dialog');
    img.setAttribute('aria-label', t.open + ': ' + img.alt);
    img.addEventListener('click', function () { open(i, img); });
    img.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(i, img); }
    });
  });

  dialog.querySelector('.zoom-close').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('.zoom-prev').addEventListener('click', function () { show(current - 1); });
  dialog.querySelector('.zoom-next').addEventListener('click', function () { show(current + 1); });

  // Clicking the dark area around the photo closes the viewer.
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog || event.target.classList.contains('zoom-figure')) dialog.close();
  });

  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') { show(current - 1); event.preventDefault(); }
    if (event.key === 'ArrowRight') { show(current + 1); event.preventDefault(); }
  });

  // Swipe left or right on phones.
  var startX = null;
  dialog.addEventListener('touchstart', function (event) { startX = event.touches[0].clientX; }, { passive: true });
  dialog.addEventListener('touchend', function (event) {
    if (startX === null) return;
    var dx = event.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });
})();
