let titulo = document.querySelector('h1');
titulo.innerText = 'Hora do desafio';
function exibirConsole() {
    console.log ('O botão foi pressionado');
}
function exibirAlert() {
    alert (' Eu amo JS');
}
function exibirPrompt() {
    let cidade = prompt ('Qual é a cidade?');
    alert (`Estive em ${cidade} e lembrei de você`);
} 
function realizarSoma (){
let numero1 = parseFloat(prompt( 'Digite o primeiro número:'));
let numero2 = parseFloat(prompt( 'Digite o segundo número:'));
let soma = numero1 + numero2;
alert (`A soma de ${numero1} e ${numero2} é igual a ${soma}`);
}