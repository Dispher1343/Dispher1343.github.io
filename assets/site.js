const $ = selector => document.querySelector(selector);

const menu = $('#menu');
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('#nav').classList.toggle('open', open);
}
menu.onclick = () => showMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click', event => {
  if (!event.target.closest('#menu')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') showMenu(false);
});

const dialog = $('dialog');
const input = $('input[type=search]');
const results = $('#results');
function search() {
  const terms = input.value.trim().toLowerCase().split(/\s+/);
  results.replaceChildren();
  for (const article of articles) {
    const haystack = [article.title, article.text, article.tags, article.aliases, article.category, article.summary, article.date].join(' ').toLowerCase();
    if (!terms.every(term => haystack.includes(term))) continue;
    const link = document.createElement('a');
    link.href = article.url;
    link.textContent = article.title;
    const meta = document.createElement('small');
    meta.textContent = `${article.date} · ${article.category}`;
    link.append(meta);
    results.append(link);
  }
  if (!results.childElementCount) {
    const empty = document.createElement('p');
    empty.textContent = articles.length ? '没有找到匹配的文章。' : '暂无文章';
    results.append(empty);
  }
}
$('#search').onclick = () => {
  input.value = '';
  search();
  dialog.showModal();
};
input.oninput = search;
input.onkeydown = event => {
  if (event.key === 'Enter' && !event.isComposing) results.querySelector('a')?.click();
};
$('#close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
};
for (const element of document.querySelectorAll('.math')) {
  if (element.querySelector('.katex')) continue;
  window.katex?.render(element.textContent, element, {
    displayMode: element.dataset.display === '2', throwOnError: false,
    macros: {'\\frac': '\\cfrac'}
  });
}
