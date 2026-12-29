const texto = document.querySelector("#texto");
const entrada = document.querySelector("#entrada");
const reiniciar = document.querySelector("#reiniciar");
const resultado = document.querySelector("#resultado");
const historico = document.querySelector("#historico");
const alternarTematBtn= document.querySelector("#alternarTemaBtn");

const textos =[
    "exemplo para digitar algo 1",
    "exemplo para digitar algo 2",
    "exemplo para digitar algo 3",
    "exemplo para digitar algo 4",
];

function novoTexto() {
    const index = Math.floor(Math.random() *textos.length)
    texto.textContent = textos[index]; 
};

function atualizarTeste(){
    iniciar();

    if(entrada.value === texto.textContent){
        verificar();
    }
}

function iniciar(){
    const statusDoTeste = JSON.parse (localStorage.getItem("testeEmAndamento"));


    if(!statusDoTeste){
        localStorage.setItem("tempoInicial", new Date().getTime())
        localStorage.setItem("testeEmAndamento", true)
    }
}

function verificar(){
    const tempoFinal = new Date().getTime()
    const tempoInicial = parseInt(localStorage.getItem("tempo inical"));
    const tempoGasto = (tempoFinal - tempoGasto) /1000 ;//mil é porque o valor puxado é em milisegundos
    
    resultado.textContent =`Parabéns você levou ${tempoGasto} segundos!`;
    
    localStorage.getItem("testeEmAndamento",false);
    entrada.value = "";
    novoTexto();
}

entrada.addEventListener("keyup", atualizarTeste);

novotexto();
