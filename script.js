// Получаем элементы со страницы
const authorContainer = document.getElementById('author-container');
const loadMoreBtn = document.getElementById('load-more-btn');

// Индексы для отображения по частям
let startingIndex = 0;
let endingIndex = 8;

// Массив для хранения данных авторов
let authorDataArr = [];

// Функция для отображения авторов
function displayAuthors(authors) {
  authors.forEach(({ author, image, url, bio }, index) => {
    const authorCard = `
      <div id="${index}" class="user-card">
        <img class="user-img" src="${image}" alt="${author} avatar" />
        <h2 class="author-name">${author}</h2>
        <a href="${url}" target="_blank" class="author-link">Перейти к профилю</a>
        <p class="bio">${bio ? bio.slice(0, 100) + '...' : 'Нет информации о биографии'}</p>
      </div>
    `;
    authorContainer.innerHTML += authorCard;
  });
}

// Загружаем данные авторов
fetch("https://cdn.freecodecamp.org/curriculum/news-author-page/authors.json")
  .then(res => res.json())          // Преобразуем Response в JSON
  .then(data => {
    authorDataArr = data;           // Сохраняем данные в массив

    // Отображаем первые 8 авторов
    displayAuthors(authorDataArr.slice(startingIndex, endingIndex));
  })
  .catch(err => {
    console.error(`Произошла ошибка: ${err}`);
  });

// Обработчик события для кнопки "Загрузить ещё авторов"
loadMoreBtn.addEventListener('click', () => {
  startingIndex += 8;
  endingIndex += 8;

  // Берём следующую порцию авторов
  const nextAuthors = authorDataArr.slice(startingIndex, endingIndex);

  // Отображаем их
  displayAuthors(nextAuthors);

  // Если больше авторов нет, скрываем кнопку
  if (startingIndex >= authorDataArr.length) {
    loadMoreBtn.style.display = 'none';
  }
});