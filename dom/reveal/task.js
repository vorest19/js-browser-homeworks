const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  for (let i = 0; i < reveals.length; i++) {
    const elementTop = reveals[i].getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight) {
      reveals[i].classList.add('reveal_active');
    } else {
      reveals[i].classList.remove('reveal_active');
    }
  }
}

window.addEventListener('scroll', revealOnScroll);

revealOnScroll();
