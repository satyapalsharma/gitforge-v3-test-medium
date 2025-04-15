document.addEventListener('DOMContentLoaded', function () {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('header__nav--open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
    });
  }
});
