// ===== 1. БУРГЕР-МЕНЮ =====
// Находим кнопку-бургер и меню по их id из HTML
const burger = document.getElementById('burger');
const menu = document.getElementById('main-nav');

// При клике добавляем/убираем у меню класс "is-open".
// В CSS написано: .main-nav.is-open { display: block; } — поэтому меню появляется.
burger.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', isOpen); // для экранных читалок
});

// Закрываем меню, когда нажали на любую ссылку внутри него
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', false);
  });
});

// ===== 2. СЛАЙДЕР ОТЗЫВОВ =====
// Список отзывов. Чтобы добавить новый — просто допиши ещё один объект в массив.
const reviews = [
  {
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
    name: 'Rusmin Islam',
    job: 'Designer',
  },
  {
    text: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature, making it over 2000 years old.',
    name: 'Anna Smith',
    job: 'Photographer',
  },
  {
    text: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour or randomised words.',
    name: 'Kate Brown',
    job: 'Marketing Manager',
  },
];

let current = 0; // номер текущего отзыва (счёт с нуля)

const commentEl = document.getElementById('review-comment');
const nameEl = document.getElementById('review-name');
const jobEl = document.getElementById('review-job');
const prevBtn = document.getElementById('review-prev');
const nextBtn = document.getElementById('review-next');

// Показывает отзыв с номером current и включает/выключает стрелки
function showReview() {
  commentEl.textContent = reviews[current].text;
  nameEl.textContent = reviews[current].name;
  jobEl.textContent = reviews[current].job;

  prevBtn.disabled = current === 0; // на первом отзыве "назад" не работает
  nextBtn.disabled = current === reviews.length - 1; // на последнем — "вперёд"
}

prevBtn.addEventListener('click', () => {
  current--;
  showReview();
});

nextBtn.addEventListener('click', () => {
  current++;
  showReview();
});

// ===== 3. ФОРМА ПОДПИСКИ =====
// Отправлять пока некуда (нет сервера), поэтому просто показываем сообщение.
const form = document.getElementById('subscribe-form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // не перезагружать страницу
  alert('Thank you for subscribing!');
  form.reset(); // очистить поле
});
