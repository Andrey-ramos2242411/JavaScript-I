let numeroSecreto = 0;
let intentsMaxims = 0;
let intentsFets = 0;

const inputIntents = document.querySelector('header input');
const btnGuardar = document.querySelectorAll('.btn')[0];
const btnReiniciar = document.querySelectorAll('.btn')[1];
const inputGuess = document.querySelector('.guess');
const btnProva = document.querySelectorAll('.btn')[2];
const pIntents = document.querySelector('.zona-joc p');
const missatge = document.querySelector('.zona-missatge');
const body = document.body;

function guardarIntents() {
  intentsMaxims = Number(inputIntents.value);
  if (intentsMaxims <= 0) {
    missatge.textContent = 'Els intents han de ser més grans que 0';
    return;
  }
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  intentsFets = 0;
  pIntents.textContent = `Intents restants: ${intentsMaxims}`;
  missatge.textContent = 'Partida iniciada!';
  body.style.backgroundColor = '#222';
}

function jugar() {
  const numeroUsuari = Number(inputGuess.value);
  if (numeroUsuari < 1 || numeroUsuari > 100) {
    missatge.textContent = 'Introdueix un número entre 1 i 100';
    return;
  }
  intentsFets++;
  const intentsRestants = intentsMaxims - intentsFets;
  pIntents.textContent = `Intents restants: ${intentsRestants}`;

  if (numeroUsuari === numeroSecreto) {
    missatge.textContent = 'Correcte! Has endevinat el número';
    body.style.backgroundColor = 'green';
    return;
  }

  if (intentsRestants === 0) {
    missatge.textContent = `Has perdut! El número era ${numeroSecreto}`;
    body.style.backgroundColor = 'red';
    return;
  }

  if (numeroUsuari > numeroSecreto) {
    missatge.textContent = 'El número secret és més PETIT';
  } else {
    missatge.textContent = 'El número secret és més GRAN';
  }
}

function reiniciar() {
  inputGuess.value = '';
  inputIntents.value = '';
  pIntents.textContent = 'Intents restants: 0';
  missatge.textContent = 'Comencem la partida!!';
  body.style.backgroundColor = '#222';
  intentsFets = 0;
  intentsMaxims = 0;
  numeroSecreto = 0;
}

btnGuardar.addEventListener('click', guardarIntents);
btnProva.addEventListener('click', jugar);
btnReiniciar.addEventListener('click', reiniciar);
