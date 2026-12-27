const items = document.getElementById('items');
const loader = document.getElementById('loader');

function renderCourses(data) {
  items.innerHTML = '';

  const currencies = data.response.Valute;
  
  Object.values(currencies).forEach(function(currency) {
    const item = document.createElement('div');
    item.classList.add('item');

    item.innerHTML = `
      <div class="item__code">${currency.CharCode}</div>
      <div class="item__value">${currency.Value}</div>
      <div class="item__currency">руб.</div>
    `;

    items.appendChild(item);
  });
}

function loadCourses() {
  fetch('http://localhost:3333/slow-get-courses')
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      renderCourses(data);
      localStorage.setItem('cachedCourses', JSON.stringify(data));
    })
    .catch(function(error) {
      console.error('Ошибка при загрузке данных:', error);
    })
    .finally(function() {
      loader.classList.remove('loader_active');
    });
}

const cachedData = localStorage.getItem('cachedCourses');
if (cachedData) {
  renderCourses(JSON.parse(cachedData));
}

loadCourses();
