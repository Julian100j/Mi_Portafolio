const form = document.querySelector('#quote-form');
const service = document.querySelector('#service');
const city = document.querySelector('#city');
const idea = document.querySelector('#idea');
const result = document.querySelector('#quote-result');
const description = document.querySelector('#quote-description');
const submitButton = form.querySelector('button[type="submit"]');

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
    result.hidden = true;
  });
});

form.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  result.hidden = true;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  city.setCustomValidity(city.value.trim() ? '' : 'Escribe la ciudad o el municipio.');
  idea.setCustomValidity(idea.value.trim().length >= 15 ? '' : 'Describe tu idea con al menos 15 caracteres.');
  if (!form.reportValidity()) return;

  description.textContent = `${service.value} en ${city.value.trim()}. ${idea.value.trim()}`;
  result.hidden = false;
});

submitButton.disabled = false;
