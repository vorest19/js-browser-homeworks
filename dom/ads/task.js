const rotators = document.querySelectorAll('.rotator');

rotators.forEach(function(rotator) {
  const cases = rotator.querySelectorAll('.rotator__case');

  let activeCase = rotator.querySelector('.rotator__case_active');
  
  if (!activeCase) {
    activeCase = cases[0];
    activeCase.classList.add('rotator__case_active');
  }

  function rotate() {
    activeCase.classList.remove('rotator__case_active');

    let currentIndex = Array.from(cases).indexOf(activeCase);

    let nextIndex = (currentIndex + 1) % cases.length;
    let nextCase = cases[nextIndex];

    let speed = nextCase.dataset.speed || 1000;
    let color = nextCase.dataset.color || 'black';

    nextCase.classList.add('rotator__case_active');
    rotator.style.color = color;

    activeCase = nextCase;

    setTimeout(rotate, speed);
  }

  rotator.style.color = activeCase.dataset.color;

  let initialSpeed = activeCase.dataset.speed || 1000;
  
  setTimeout(rotate, initialSpeed);
});
