import * as readline from "readline";

const leia = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta: string): Promise<string> {
  return new Promise((resolve) => {
    leia.question(pergunta, (resposta: string) => {
      resolve(resposta);
    });
  });
}

async function notaFilme() {
  const nomeFilme = await perguntar("Digite o nome do filme/jogo avaliado: ");
  
  const todasNotas: number[] = []; 
  const notasBaixas: number[] = [];
  const notasAltas: number[] = [];
  let soma = 0;
  const totalNotas = 5;

  for (let i = 1; i <= totalNotas; i++) {
    let nota = Number(await perguntar(`Digite a nota ${i} para o filme/jogo: `));

    while (isNaN(nota) || nota < 0 || nota > 10) {
      console.log("Por favor, digite uma nota válida entre 0 e 10!");
      nota = Number(await perguntar(`Digite a nota ${i} novamente: `));
    }

    todasNotas.push(nota); 

    if (nota >= 8) {
      notasAltas.push(nota);
    }
    if (nota <= 6) {
      notasBaixas.push(nota);
    }
    
    
    soma += nota;
  }

  const media = soma / totalNotas;
  const menorNota = Math.min(...todasNotas);
  const maiorNota = Math.max(...todasNotas);
  let classificacao = ""

  if (media < 5 ) {
    classificacao = "Fraca"
  }
  else if (media >= 5 && media < 7) {
    classificacao = "Regular"
  }
  else if (media >= 7 && media < 9) {
    classificacao = "Muito Bom"
  }
  else if (media >= 9 ) {
    classificacao = "Excelente"
  };
  
  console.log(`\n--- AVALIAÇÃO DO FILME/JOGO: ${nomeFilme} ---`);
  console.log(`A soma das notas é: ${soma}`);
  console.log(`A média é: ${media.toFixed(1)}`);
  console.log(`O total de notas é: ${todasNotas.join(", ")}`)
  console.log(`Maior nota: ${maiorNota}`);
  console.log(`Menor nota: ${menorNota}`);
  console.log(`Notas altas (>= 8): ${notasAltas.join(", ")} (Total: ${notasAltas.length})`);
  console.log(`Notas baixas (<= 6): ${notasBaixas.join(", ")} (Total: ${notasBaixas.length})`);
  console.log(`A classificação do Filme/Jogo: ${classificacao}`)

  leia.close();
}

notaFilme();