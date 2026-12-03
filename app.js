const names = [...document.querySelectorAll('.service-list summary strong')];
const select = document.querySelector('#service');
names.forEach((name, index) => select.add(new Option(name.textContent, index)));

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => { select.value = link.dataset.service; });
});
document.querySelector('#quote').addEventListener('submit', event => {
  event.preventDefault();
  const uz = document.documentElement.lang === 'uz';
  const area = document.querySelector('#area').value;
  const notes = document.querySelector('#notes').value.trim();
  const message = [
    uz ? 'Assalomu alaykum! Tozalash narxini bilmoqchiman.' : 'Здравствуйте! Хочу рассчитать стоимость уборки.',
    (uz ? 'Xizmat: ' : 'Услуга: ') + select.selectedOptions[0].textContent,
    area && (uz ? 'Maydon: ' : 'Площадь: ') + area + ' м²',
    notes && (uz ? 'Tafsilotlar: ' : 'Детали: ') + notes
  ].filter(Boolean).join('\n');
  window.open('https://t.me/zerona_clean1?text=' + encodeURIComponent(message), '_blank', 'noopener');
});
