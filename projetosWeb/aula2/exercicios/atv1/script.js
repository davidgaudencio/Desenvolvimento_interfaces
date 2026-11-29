const botao = document.getElementById("calcular");
const saida = document.getElementById("resultado");

function notaForaDaFaixa(nota) {
  // Garante número finito e dentro do intervalo [0, 10]
  return !Number.isFinite(nota) || nota < 0 || nota > 10;
}

botao.addEventListener("click", function () {
  // 1. Lê os textos dos três campos
  const t1 = document.getElementById("n1").value.trim();
  const t2 = document.getElementById("n2").value.trim();
  const t3 = document.getElementById("n3").value.trim();

  // 2. Rejeita campos vazios antes da conversão numérica
  if (t1 === "" || t2 === "" || t3 === "") {
    saida.textContent = "Erro: campo vazio";
    return;
  }

  // 3. Converte os valores para número
  const n1 = Number(t1);
  const n2 = Number(t2);
  const n3 = Number(t3);

  // 4. Valida cada nota e identifica qual campo está inválido (Exercício 6)
  const camposInvalidos = [];
  if (notaForaDaFaixa(n1)) camposInvalidos.push("Nota 1");
  if (notaForaDaFaixa(n2)) camposInvalidos.push("Nota 2");
  if (notaForaDaFaixa(n3)) camposInvalidos.push("Nota 3");

  if (camposInvalidos.length > 0) {
    saida.textContent = `Erro: nota fora da faixa em ${camposInvalidos.join(", ")}.`;
    return;
  }

  // 5. Calcula a média e classifica conforme a regra da Aula 2 (>= 6 Aprovado)
  const media = (n1 + n2 + n3) / 3;
  const situacao = media >= 6 ? "Aprovado" : "Recuperação";

  // 6. Exibe o resultado com duas casas decimais
  saida.textContent = `Média ${media.toFixed(2)} - ${situacao}`;
});
