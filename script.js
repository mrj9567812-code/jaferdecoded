const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const filterButtons = document.querySelectorAll('.category-pill');
const articleCards = document.querySelectorAll('.article-card');
const searchInput = document.querySelector('#article-search');
const noResults = document.querySelector('#no-results');
let activeCategory = 'all';

function filterArticles() {
  const searchTerm = (searchInput?.value || '').trim().toLowerCase();
  let visibleCount = 0;

  articleCards.forEach((card) => {
    const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
    const searchableText = (card.dataset.search || '') + ' ' + card.textContent;
    const matchesSearch = searchableText.toLowerCase().includes(searchTerm);
    const isVisible = matchesCategory && matchesSearch;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (noResults) noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    activeCategory = button.dataset.filter || 'all';
    filterArticles();
  });
});

searchInput?.addEventListener('input', filterArticles);

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
