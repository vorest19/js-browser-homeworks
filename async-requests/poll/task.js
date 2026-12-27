const pollTitle = document.getElementById('poll__title');
const pollAnswers = document.getElementById('poll__answers');

let currentPollId = null;

function loadPoll() {
  fetch('http://localhost:3333/poll')
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      currentPollId = data.id;
      renderPoll(data.data);
    })
    .catch(function(error) {
      console.error('Ошибка при загрузке опроса:', error);
    });
}

function renderPoll(pollData) {
  pollTitle.textContent = pollData.title;
  pollAnswers.innerHTML = '';

  pollData.answers.forEach(function(answer, index) {
    const button = document.createElement('button');
    button.classList.add('poll__answer');
    button.textContent = answer;

    button.addEventListener('click', function() {
      alert('Спасибо, ваш голос засчитан!');
      sendVote(currentPollId, index);
    });

    pollAnswers.appendChild(button);
  });
}

function sendVote(id, answerIndex) {
  const requestData = 'vote=' + id + '&answer=' + answerIndex;

  fetch('http://localhost:3333/poll', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: requestData
  })
    .then(function(response) {
      return response.json();
    })
    .then(function(result) {
      renderResults(result.stat);
    })
    .catch(function(error) {
      console.error('Ошибка при отправке голоса:', error);
    });
}

function renderResults(stat) {
  pollAnswers.innerHTML = '';

  stat.forEach(function(item) {
    const resultItem = document.createElement('div');
    resultItem.classList.add('poll__answer'); 
    
    resultItem.textContent = item.answer + ' - ' + item.votes + ' голосов';

    pollAnswers.appendChild(resultItem);
  });
}

loadPoll();
