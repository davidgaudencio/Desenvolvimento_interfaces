const botao = document.getElementById("calcular");

botao.addEventListener("click", function () {
  const nota1Campo = document.getElementById("nota1");
  const nota2Campo = document.getElementById("nota2");
  const nota3Campo = document.getElementById("nota3");
  const resultado = document.getElementById("resultado");

  if (
    nota1Campo.value.trim() === "" ||
    nota2Campo.value.trim() === "" ||
    nota3Campo.value.trim() === ""
  ) {
    resultado.textContent = "Preencha todas as três notas.";
    return;
  }

  const nota1 = Number(nota1Campo.value);
  const nota2 = Number(nota2Campo.value);
  const nota3 = Number(nota3Campo.value);

  const invalida =
    Number.isNaN(nota1) || nota1 < 0 || nota1 > 10 ||
    Number.isNaN(nota2) || nota2 < 0 || nota2 > 10 ||
    Number.isNaN(nota3) || nota3 < 0 || nota3 > 10;

  if (invalida) {
    resultado.textContent = "Digite notas válidas entre 0 e 10.";
    return;
  }

  const media = (nota1 + nota2 + nota3) / 3;
  resultado.textContent = `Média: ${media}`;
});