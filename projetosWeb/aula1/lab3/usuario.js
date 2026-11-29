// 1. Dados iniciais do laboratório
const nomeInicial = "Lucas Ferreira";
const emailInicial = "lucas@email.com";
let idade = 24;
let usuarioAtivo = true;

console.log("=== DADOS INICIAIS DO USUÁRIO ===");
console.log("Nome:", nomeInicial);
console.log("E-mail:", emailInicial);
console.log("Idade:", idade);
console.log("Usuário ativo:", usuarioAtivo);

// 2 e 3. Modificar os dados e registar o resultado
const nome = "David Gaudêncio";
const email = "david.gaudencio@exemplo.com";
idade = 22;
usuarioAtivo = false;

// 4. Estimar o ano de nascimento usando 2026 como referência
// Nota: a idade real pode depender de o aniversário já ter ocorrido em 2026
const anoReferencia = 2026;
const anoNascimento = anoReferencia - idade;

console.log("\n=== DADOS ATUALIZADOS ===");
console.log("Nome:", nome);
console.log("E-mail:", email);
console.log("Idade:", idade);
console.log("Ano de nascimento estimado (ref. 2026):", anoNascimento);
console.log("Usuário ativo:", usuarioAtivo);
console.log("Tipos (typeof):", typeof nome, typeof email, typeof idade, typeof usuarioAtivo);