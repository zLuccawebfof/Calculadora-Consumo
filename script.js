const input = {
  combustivel: document.querySelectorAll(".inputCombustivel"),
  consumo: document.querySelector("#consumo"),
  velocidade: document.querySelector("#velocidade"),
  duracao: document.querySelector("#duracao"),
};

const elemento = {
  formulario: document.querySelector("form"),
  paragrafo: document.querySelector("p"),
};

const veiculo = {
  modelo: "Argo",
  consumoMedio: 8.5,
};

const viagem = {
  velocidadeMedia: "",
  duracao: "",
  percurso: "",
  consumoLitros: "",
  custoEmReais: "",
};

const combustivel = {
  tipo: "",
  precoEtanol: 3.899,
  precoGasolina: 5.999,
};

input.combustivel.forEach((radio) => {
  radio.addEventListener("change", () => {
    combustivel.tipo = radio.value;
  });
});

elemento.formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  viagem.duracao = input.duracao.value;
  viagem.velocidadeMedia = input.velocidade.value;

  let hora = +viagem.duracao.slice(0, 2);
  let minuto= Number(viagem.duracao.slice(3))


  let distanciaPercorrida = (viagem.velocidadeMedia * ((hora *60 + minuto)/60)).toFixed(1);

  console.log(distanciaPercorrida.replace(".", ",") + ' KM ')
});

viagem.percurso = viagem.duracao * viagem.velocidadeMedia;

viagem.consumoLitros = Math.round(viagem.percurso / veiculo.consumoMedio);
