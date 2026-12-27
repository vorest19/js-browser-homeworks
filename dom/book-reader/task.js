const book = document.getElementById('book');

const fontSizes = document.querySelectorAll('.font-size');

fontSizes.forEach(function(fontSize) {
  fontSize.addEventListener('click', function(event) {
    event.preventDefault();

    fontSizes.forEach(function(item) {
      item.classList.remove('font-size_active');
    });

    fontSize.classList.add('font-size_active');

    book.classList.remove('book_fs-small', 'book_fs-big');

    const size = fontSize.dataset.size;
    if (size) {
      book.classList.add('book_fs-' + size);
    }
  });
});

const textColors = document.querySelectorAll('[data-text-color]');

textColors.forEach(function(textColor) {
  textColor.addEventListener('click', function(event) {
    event.preventDefault();

    textColors.forEach(function(item) {
      item.classList.remove('color_active');
    });

    textColor.classList.add('color_active');

    book.classList.remove('book_color-black', 'book_color-gray', 'book_color-whitesmoke');

    const color = textColor.dataset.textColor;
    if (color) {
      book.classList.add('book_color-' + color);
    }
  });
});

const backgroundColors = document.querySelectorAll('[data-bg-color]');

backgroundColors.forEach(function(backgroundElement) {
  backgroundElement.addEventListener('click', function(event) {
    event.preventDefault();

    backgroundColors.forEach(function(item) {
      item.classList.remove('color_active');
    });

    backgroundElement.classList.add('color_active');

    book.classList.remove('book_bg-black', 'book_bg-gray', 'book_bg-white');

    const backgroundColor = backgroundElement.dataset.bgColor;
    if (backgroundColor) {
      book.classList.add('book_bg-' + backgroundColor);
    }
  });
});
