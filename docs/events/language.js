// Both guides and their links remain readable without JavaScript.
const languages = document.querySelector('nav');
const guides = document.querySelectorAll('article');
function selectLanguage(lang) {
  for (const guide of guides) {
    guide.hidden = guide.lang !== lang;
    if (!guide.hidden) {
      document.documentElement.lang = guide.lang;
      document.title = `${guide.querySelector('h1').textContent} | ${document.querySelector('.brand').textContent.trim()}`;
    }
  }
  for (const button of languages.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.lang === lang));
  }
  languages.setAttribute('aria-label', lang === 'de-DE' ? 'Sprache' : 'Language');
}
for (const button of languages.querySelectorAll('button')) {
  button.addEventListener('click', () => selectLanguage(button.lang));
}
selectLanguage(/^de(-|$)/i.test(navigator.language) ? 'de-DE' : 'en-US');
languages.hidden = false;
