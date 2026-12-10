document.addEventListener('DOMContentLoaded', () => {
  const article = document.querySelector('#article-content');
  const readingTime = document.querySelector('#reading-time');
  if (article && readingTime) {
    const words = article.innerText.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    readingTime.textContent = minutes + ' min read';
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
});