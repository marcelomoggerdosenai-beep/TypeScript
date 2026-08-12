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

async function Nome() {
  const nomeHeroi = await perguntar("Digite o nome do seu herói: ");
  const respostaNivel = await perguntar("Digite o nível atual do seu herói: ");
  
  let niveAtt = Number(respostaNivel);
  let expG = Number(await perguntar("Digite a experiencia ganha: "));

    while (isNaN(expG) || expG < 0) {
        console.log("O EXP não pode ser negativo, Digite novamente.")
        expG = Number(await perguntar("Digite a experiencia ganha: "))
    }
  let vida = 100;
  let forca = 20;
  let expAtt = 0;

  expAtt += expG;

  
  let niveisGanhos = 0;

  while (expAtt >= 100) {
    expAtt -= 100;   
    niveAtt += 1;     
    forca += 5;       
    vida += 20;       
    niveisGanhos++;   
  }

  if (niveisGanhos > 0) {
    console.log(`\n Parabéns! Você subiu ${niveisGanhos} nível/níveis!`);
  }

  console.log(`\n--- FICHA DO HERÓI ---`);
  console.log(`Herói: ${nomeHeroi}`);
  console.log(`Nível Atual: ${niveAtt}`);
  console.log(`Vida: ${vida}`);
  console.log(`Força: ${forca}`);
  console.log(`XP Sobrando: ${expAtt}/100`);
  console.log(`XP ganho: : ${expG}`)

  leia.close();
}

Nome();