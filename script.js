const cards = document.querySelectorAll('.promise-card');
const answerMessage = document.querySelector('#answer-message');
const confetti = document.querySelector('#confetti');

cards.forEach((card) => {
  card.addEventListener('click', () => {
    const isOpen = card.classList.toggle('is-open');
    card.setAttribute('aria-pressed', String(isOpen));
  });
});

document.querySelector('.promise-answer').addEventListener('click', (event) => {
  const button = event.currentTarget;
  button.classList.add('is-promised');
  button.textContent = 'I will. ♡';
  answerMessage.textContent = 'And I will keep choosing you, protecting your heart, and proving it every single day. 🌸';
  makeHearts();
  setTimeout(() => button.classList.remove('is-promised'), 800);
});

function makeHearts() {
  const icons = ['♡', '🌸', '✦', '🤍', '💗'];
  for (let index = 0; index < 24; index += 1) {
    const piece = document.createElement('i');
    piece.textContent = icons[index % icons.length];
    piece.style.left = `${42 + Math.random() * 16}vw`;
    piece.style.top = '62vh';
    piece.style.setProperty('--x', `${(Math.random() - .5) * 60}vw`);
    piece.style.animationDelay = `${Math.random() * .25}s`;
    confetti.append(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal-on-scroll').forEach((item) => observer.observe(item));
