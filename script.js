function insert(valor) {
  let display = document.getElementById("resultado");
  let atual = display.innerText;

  
  if (atual === "0") {
    atual = "";
  }

  display.innerText = atual + valor;
}

function limpar() {
  document.getElementById("resultado").innerText = "0";
}

function calcular() {
  let display = document.getElementById("resultado");
  let expressao = display.innerText;

 
  expressao = expressao.replace(/x/g, '*');

  try {
    let resultado = eval(expressao);

    
    display.innerText = resultado;
  } catch (e) {
    display.innerText = "Erro";
  }
}
