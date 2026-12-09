(function () {
  var root = document.documentElement;
  var button = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  root.classList.add('js');
  if (!button || !nav) return;

  function setOpen(open) {
    root.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', String(open));
  }

  button.addEventListener('click', function () {
    setOpen(!root.classList.contains('menu-open'));
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && root.classList.contains('menu-open')) {
      setOpen(false);
      button.focus();
    }
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.top')) setOpen(false);
  });
})();
