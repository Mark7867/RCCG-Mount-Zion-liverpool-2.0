let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const navbar = document.querySelector('.navbar');
  
  if (scrollTop > lastScrollTop) {
    // Scrolling DOWN
    navbar.classList.add('hide');
  } else {
    // Scrolling UP
    navbar.classList.remove('hide');
  }
  
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});