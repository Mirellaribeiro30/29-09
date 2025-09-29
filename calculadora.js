// ===== PARTE 1: SELECIONANDO ELEMENTOS QUE JÁ EXISTEM NO HTML =====
const enunciadoPrincipal = document.querySelector(".enunciado-principal");
const botaoPrincipal = document.querySelector(".botao-principal");
const inputRange = document.querySelector("#input-range");
const labelRange = document.querySelector("#lenRange");
const inputRadioSim = document.querySelector("#radio-sim");
const inputRadioNao = document.querySelector("#radio-nao");
const labelRadioSim = document.querySelector("#label-radio-sim");
const labelRadioNao = document.querySelector("#label-radio-nao");
const imgResultado = document.querySelector(".img-planeta");
const textoResultado = document.querySelector(".qtd-planetas");

// ===== PARTE 2: CRIANDO NOVOS ELEMENTOS NO JAVASCRIPT =====
const inputNome = document.createElement("input");
const inputNumber = document.createElement("input");
const inputBox = document.createElement("div");
const divRadio1 = document.createElement("div");
const divRadio2 = document.createElement("div");
const divResultado = document.createElement("div");

// ===== PARTE 3: ADICIONANDO CLASSES CSS AOS ELEMENTOS =====
inputRange.classList.add("input-range");
inputBox.classList.add("input-box");
divResultado.classList.add("resultado-div");

// ===== PARTE 4: CONFIGURANDO PROPRIEDADES DOS INPUTS =====
inputNome.type = "text";
inputNumber.type = "number";
inputNumber.value = 1;
inputNumber.min = 1;

// ===== PARTE 5: VARIÁVEIS PARA CONTROLAR O QUESTIONÁRIO =====
const respostas = []; 
let paginaAtual = 0;
let resultadoFinal = 0; 
let qtdPlanetas = 0;
let nome = "";
let segundos = 0;
let atualizaTimer;
let timer;
const pontos = [];

// ===== PARTE 6: INICIANDO O QUESTIONÁRIO =====
seletorPagina();

// ===== PARTE 7: FUNÇÃO PARA CRIAR O TIMER =====
function criaTimer() {
  timer = new Date(segundos * 1000);
}

// ===== PARTE 8: PRIMEIRO EVENT LISTENER DO BOTÃO =====
botaoPrincipal.addEventListener("click", function (evento) {
  evento.preventDefault();

  if (paginaAtual === 1) {
    if (!atualizaTimer) {
      atualizaTimer = setInterval(() => {
        segundos++;
        criaTimer();
      }, 1000);
    }
  }

  if (paginaAtual === 6) {
    clearInterval(atualizaTimer);
    atualizaTimer = null; // evita múltiplos intervalos
  }
});

// ===== PARTE 9: SEGUNDO EVENT LISTENER DO BOTÃO (NAVEGAÇÃO) =====
botaoPrincipal.addEventListener("click", function (evento) {
  evento.preventDefault();

  paginaAtual++;

  if (paginaAtual === 8) {
    paginaAtual = 0;
  }

  if (!inputNome.value && paginaAtual === 2) {
    paginaAtual = 1;
    alert("Ops, informe o seu nome antes de continuar!");
  }

  // ===== COLETANDO AS RESPOSTAS =====
  if (paginaAtual === 3) respostas[0] = Number(inputRange.value);
  else if (paginaAtual === 4) respostas[1] = Number(inputRange.value);
  else if (paginaAtual === 5) respostas[2] = Number(inputNumber.value);
  else if (paginaAtual === 6) respostas[3] = inputRadioSim.checked ? 1 : 0;
  else if (paginaAtual === 7) respostas[4] = Number(inputRange.value);

  seletorPagina();
});

// ===== PARTE 10: ESCUTANDO MUDANÇAS NO CAMPO DO NOME =====
inputNome.addEventListener("change", () => {
  nome = inputNome.value.trim(); // remove espaços extras
});

// ===== PARTE 11: CONFIGURAÇÃO INICIAL DA BARRA =====
labelRange.textContent = inputRange.value + "%";

// ===== PARTE 12: ESCUTANDO MUDANÇAS NA BARRA =====
inputRange.addEventListener("input", () => {
  labelRange.textContent = `${inputRange.value}%`;
});

// ===== PARTE 13: FUNÇÃO PRINCIPAL - SELETOR DE PÁGINAS =====
function seletorPagina() {
  enunciadoPrincipal.innerHTML = ""; // limpa conteúdo inicial

  switch (paginaAtual) {
    case 0:
      resultadoFinal = 0;
      enunciadoPrincipal.textContent = "Olá! Vamos calcular sua pegada ecológica?";
      botaoPrincipal.textContent = "Iniciar";
      break;

    case 1:
      enunciadoPrincipal.appendChild(inputNome);
      inputNome.value = "";
      inputNome.classList.add("input-text");
      inputNome.setAttribute("placeholder", "Digite o seu nome:");
      botaoPrincipal.textContent = "Continuar";
      break;

    case 2:
      inputRange.value = 50;
      labelRange.textContent = "50%";
      enunciadoPrincipal.textContent = `${nome}, com que frequência você consome produtos de origem animal?`;
      enunciadoPrincipal.appendChild(inputRange);
      enunciadoPrincipal.appendChild(labelRange);
      botaoPrincipal.textContent = "Continuar";
      break;

    case 3:
      inputRange.value = 50;
      labelRange.textContent = "50%";
      enunciadoPrincipal.textContent = `${nome}, dos alimentos que consome, qual a porcentagem de comida não processada, não embalada ou cultivada localmente?`;
      enunciadoPrincipal.appendChild(inputRange);
      enunciadoPrincipal.appendChild(labelRange);
      botaoPrincipal.textContent = "Continuar";
      break;

    case 4:
      enunciadoPrincipal.textContent = `${nome}, quantas pessoas residem no teu agregado familiar?`;
      enunciadoPrincipal.appendChild(inputNumber);
      inputNumber.value = 1;
      inputNumber.classList.add("input-number");
      botaoPrincipal.textContent = "Continuar";
      break;

    case 5:
      enunciadoPrincipal.textContent = `${nome}, você tem energia elétrica em casa?`;
      enunciadoPrincipal.appendChild(inputBox);
      inputBox.appendChild(divRadio1);
      inputBox.appendChild(divRadio2);
      divRadio1.appendChild(inputRadioNao);
      divRadio1.appendChild(labelRadioNao);
      divRadio2.appendChild(inputRadioSim);
      divRadio2.appendChild(labelRadioSim);
      divRadio1.classList.add("radio");
      divRadio2.classList.add("radio");
      botaoPrincipal.textContent = "Continuar";
      break;

    case 6:
      inputRange.value = 50;
      labelRange.textContent = "50%";
      enunciadoPrincipal.textContent = `${nome}, com que frequência viaja de avião anualmente?`;
      enunciadoPrincipal.appendChild(inputRange);
      enunciadoPrincipal.appendChild(labelRange);
      botaoPrincipal.textContent = "Continuar";
      break;

    case 7:
      calculaResultado();
      enunciadoPrincipal.innerHTML = `<p class="descricao-resultado">Aqui está sua pegada ecológica, ${nome}!</p>`;
      enunciadoPrincipal.appendChild(divResultado);
      divResultado.appendChild(imgResultado);
      divResultado.appendChild(textoResultado);
      textoResultado.textContent = `${qtdPlanetas} planetas.`;
      enunciadoPrincipal.innerHTML += `<p class="descricao-resultado">Como seria se todos no mundo vivessem como você?</p>`;
      enunciadoPrincipal.innerHTML += `<p class="descricao-resultado">Você demorou ${adicionaZeroTempo(timer.getMinutes())}:${adicionaZeroTempo(timer.getSeconds())}s para responder esse questionário.</p>`;
      botaoPrincipal.textContent = "Refazer";
      enunciadoPrincipal.style.width = "100%";
      botaoPrincipal.style.marginBottom = "20px";
      break;
  }
}

// ===== PARTE 14: CALCULA RESULTADO =====
function calculaResultado() {
  resultadoFinal = 0; // reset antes de somar

  pontos[0] = Math.floor(respostas[0] / 20) * 5;
  pontos[1] = (5 - Math.floor(respostas[1] / 20)) * 5;

  if (respostas[2] <= 2) pontos[2] = 5;
  else if (respostas[2] <= 5) pontos[2] = 10;
  else pontos[2] = 20;

  pontos[3] = respostas[3] * 20;
  pontos[4] = Math.floor(respostas[4] / 20) * 5;

  for (let i = 0; i < pontos.length; i++) {
    resultadoFinal += pontos[i];
  }

  qtdPlanetas = Math.floor(resultadoFinal / 20);
}

// ===== PARTE 15: FORMATAR TEMPO =====
function adicionaZeroTempo(numero) {
  return numero < 10 ? `0${numero}` : numero;
}
