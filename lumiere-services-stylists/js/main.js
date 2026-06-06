'use strict';

const menuButton = document.querySelector('.js-menu-button');
const globalNav = document.querySelector('.js-global-nav');
const navLinks = document.querySelectorAll('.global-nav__link');

const closeMenu = () => {
  document.body.classList.remove('is-menu-open');
  menuButton.classList.remove('is-active');
  globalNav.classList.remove('is-active');
  menuButton.setAttribute('aria-expanded', 'false');
};

if (menuButton && globalNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.classList.toggle('is-active');
    globalNav.classList.toggle('is-active', isOpen);
    document.body.classList.toggle('is-menu-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}
