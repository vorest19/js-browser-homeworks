const form = document.getElementById('form');
const progress = document.getElementById('progress');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const formData = new FormData(form);
  const xhr = new XMLHttpRequest();

  xhr.open('POST', 'http://localhost:3333/upload');

  xhr.upload.onprogress = function(event) {
    if (event.lengthComputable) {
      progress.value = event.loaded / event.total;
    }
  };

  xhr.onload = function() {
    if (xhr.status === 200) {
      console.log('Файл успешно загружен на сервер');
      progress.value = 1.0;
    }
  };

  xhr.onerror = function() {
    console.error('Произошла ошибка при загрузке файла');
  };

  xhr.send(formData);
});
