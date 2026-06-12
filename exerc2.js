//formula de Bhaskara

function calculaBhaskara(a, b, c) {
  a = Number(a);
  b = Number(b);
  c = Number(c);

  let x1,
    x2 = null;

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    return console.log("Retorne numeros validos");
  }
  const delta = b ** 2 - 4 * a * c;
  if (delta > 0) {
    x1 = (-b + Math.sqrt(delta)) / (2 * a);
    x2 = (-b - Math.sqrt(delta)) / (2 * a);
    return console.log(`as raizes x1 e x2 são respectivamente ${x1} e ${x2}`);
  } else if (delta === 0) {
    x1 = -b / (2 * a);
    return console.log(`como o delta vale 0, a raiz x é unica e vale ${x1}`);
  } else {
    return console.log("a equação nao possu raizes reais");
  }
}

calculaBhaskara(1, -5, 6);
