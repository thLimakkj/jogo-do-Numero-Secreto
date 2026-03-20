let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroSecreto();
let tentativa = 1;
console.log('Veio olhar o console pq? achou que ia achar algum erro ou a resposta do Número Secreto?');
console.log('Patético');

function exibirTextoNaTela(tag ,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.5; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirTextoInicial(){
    exibirTextoNaTela('h1' ,'Jogo do Número Secreto');
    exibirTextoNaTela('p' ,'Escolha um número de 1 a 10');
}
exibirTextoInicial();
exibirTextoInicial();

function verificarChute(){
    let chute = document.querySelector('input').value;
    let palavraTentativa = tentativa > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativa = `Você descobriu o Número Secreto com ${tentativa} ${palavraTentativa}`;
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1' ,'Você Acertou!');
        exibirTextoNaTela('p' ,mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(chute > numeroSecreto){
            exibirTextoNaTela('p' ,'O Número Secreto é menor');
        }else {
            exibirTextoNaTela('p' ,'O Número Secreto é maior');
        }limparCampo();
    }tentativa++;
}

function gerarNumeroSecreto(){
    let numeroEscolhido = parseInt(Math.random()* numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    
    if(quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if(listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroSecreto();
    }else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroSecreto();
    chute.value = '';
    tentativa = 1;
    exibirTextoInicial();
    document.getElementById('reiniciar').setAttribute('disabled' ,true);
}