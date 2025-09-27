// script.js
const apiInput = document.querySelector('input[type="password"]');
const promptInput = document.querySelector('textarea');
const btn = document.querySelector('button');

btn.addEventListener('click', () => {
  const apiKey = apiInput.value.trim();
  const prompt = promptInput.value.trim();

  if (!apiKey || !prompt) {
    alert('Por favor, insira API Key e a pergunta.');
    return;
  }

  // Guardar no navegador (simples, só pra teste de curso)
  localStorage.setItem('zenith_apiKey', apiKey);
  localStorage.setItem('zenith_prompt', prompt);

  // Ir para tela de carregamento
  window.location.href = 'loading.html';
});
