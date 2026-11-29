// Digitinize Creative — progressive navigation and click tracking. No dependencies.
(function () {
  'use strict';

  var root = document.documentElement;
  var header = document.querySelector('.site-header');
  var button = document.querySelector('.menu-toggle');
  var panel = document.getElementById('nav-links');

  root.classList.add('is-js');

  function setMenu(open, returnFocus) {
    if (!header || !button || !panel) return;
    header.classList.toggle('nav-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) {
      var firstLink = panel.querySelector('a');
      if (firstLink) firstLink.focus();
    } else if (returnFocus) {
      button.focus();
    }
  }

  var mobileMenu = window.matchMedia('(max-width: 960px)');
  function syncMenuControl() {
    button.hidden = !mobileMenu.matches;
    if (!mobileMenu.matches) setMenu(false, false);
  }

  if (button && panel) {
    button.addEventListener('click', function () {
      setMenu(button.getAttribute('aria-expanded') !== 'true', false);
    });
    panel.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false, false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) setMenu(false, true);
    });
    document.addEventListener('click', function (event) {
      if (!header.contains(event.target) && header.classList.contains('nav-open')) setMenu(false, false);
    });
    mobileMenu.addEventListener('change', syncMenuControl);
    syncMenuControl();
  }

  // Click tracking hook. Pushes { event, location, link_text } to window.dataLayer.
  // No tracker is installed; nothing leaves the browser until a tag manager reads dataLayer.
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', function (event) {
    var element = event.target.closest ? event.target.closest('[data-track]') : null;
    if (!element) return;
    window.dataLayer.push({
      event: element.getAttribute('data-track'),
      location: element.getAttribute('data-location') || '',
      link_text: (element.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80)
    });
  });
})();
