const vocab = [
  { word: 'Haus', translation: 'house' },
  { word: 'Baum', translation: 'tree' },
  { word: 'Wasser', translation: 'water' },
  { word: 'Feuer', translation: 'fire' }
];

function renderFlashcards() {
  const container = document.getElementById('flashcards');
  container.innerHTML = '';
  vocab.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'relative bg-white shadow rounded p-6 mb-4 text-center cursor-pointer perspective h-32';
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-front text-xl font-semibold">${item.word}</div>
        <div class="flip-card-back text-xl">${item.translation}</div>
      </div>
    `;
    card.addEventListener('click', () => {
      card.querySelector('.flip-card-inner').classList.toggle('rotate');
    });
    container.appendChild(card);
  });
}

function setupQuiz() {
  const wordEl = document.getElementById('quiz-word');
  const answerEl = document.getElementById('answer');
  const resultEl = document.getElementById('result');
  const checkBtn = document.getElementById('check');
  let current;

  function nextQuestion() {
    current = vocab[Math.floor(Math.random() * vocab.length)];
    wordEl.textContent = current.word;
    answerEl.value = '';
    resultEl.textContent = '';
  }

  checkBtn.addEventListener('click', () => {
    const userAnswer = answerEl.value.trim().toLowerCase();
    if (userAnswer === current.translation.toLowerCase()) {
      resultEl.textContent = 'Richtig!';
      resultEl.className = 'text-green-600';
    } else {
      resultEl.textContent = `Falsch, richtige Antwort: ${current.translation}`;
      resultEl.className = 'text-red-600';
    }
    setTimeout(nextQuestion, 1000);
  });

  nextQuestion();
}

function main() {
  renderFlashcards();
  setupQuiz();
}

if (document.readyState !== 'loading') {
  main();
} else {
  document.addEventListener('DOMContentLoaded', main);
}
