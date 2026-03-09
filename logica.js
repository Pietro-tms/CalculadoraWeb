const VISOR = document.querySelector('#tela');

function inserir(valor){
    VISOR.innerHTML += valor;
}

function ac(){
    VISOR.innerHTML = '';
}

function c(){
    if(VISOR.textContent){
        let aux = VISOR.innerHTML
        VISOR.innerHTML = aux.slice(0, aux.length - 1);
    }
}

function calcular(){
    let result = eval(VISOR.innerHTML);
    VISOR.innerHTML = result;
}