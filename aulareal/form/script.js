// Validação customizada do formulário
const form = document.getElementById('advancedForm');
const inputs = form.querySelectorAll('input[required]');
// Mensagens de erro personalizadas
const errorMessages = {
valueMissing: 'Este campo é obrigatório',
typeMismatch: 'Por favor, insira um formato válido',
tooShort: 'O texto é muito curto',
patternMismatch: 'O formato não está correto'
};
// Validação em tempo real
inputs.forEach(input => {
input.addEventListener('blur', () => validateField(input));
input.addEventListener('input', () => {
if (input.classList.contains('error')) {
validateField(input);
}
});
});
function validateField(input) {
const errorSpan = input.nextElementSibling;
if (input.validity.valid) {

input.classList.remove('error');
errorSpan.textContent = '';
return true;
} else {
input.classList.add('error');
// Detecta o tipo de erro
for (let error in errorMessages) {
if (input.validity[error]) {
errorSpan.textContent = errorMessages[error];
break;
}
}
return false;
}
}
// Validação no envio
form.addEventListener('submit', (e) => {
e.preventDefault();
let isValid = true;
inputs.forEach(input => {
if (!validateField(input)) {
isValid = false;
}
});
if (isValid) {
// Simula envio
const formData = new FormData(form);
console.log('Dados do formulário:');
for (let [key, value] of formData.entries()) {
console.log(key + ': ' + value);
}
alert('Formulário enviado com sucesso!');
form.reset();
} else {
alert('Por favor, corrija os erros antes de enviar.');
}
});
// Máscara para telefone
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', (e) => {
let value = e.target.value.replace(/\D/g, '');
if (value.length <= 11) {

value = value.replace(/(\d{2})(\d)/, '($1) $2');
value = value.replace(/(\d{4,5})(\d{4})$/, '$1-$2');
e.target.value = value;
}
});