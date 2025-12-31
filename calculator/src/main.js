const inputA = document.getElementById('valA');
const inputB = document.getElementById('valB');
const btn = document.getElementById('calcBtn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  // Pobieramy wartości z inputów (string)
  let valA = Number(inputA.value);
  let valB = Number(inputB.value);

  // Teraz to są liczby
  let suma = valA + valB;

  result.innerHTML = 'Wynik: ' + suma;
});
