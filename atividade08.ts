import { resolve } from "dns";
import * as readline from "readline"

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

function validarQuantidade(quantidade: number): boolean {
    return (
        !Number.isNaN(quantidade) &&
        Number.isInteger(quantidade) &&
        quantidade >= 0
);
}

function validarPreco(preco: number): boolean {
    return !Number.isNaN(preco) && preco >= 0;
}

function calcularSubtotal(
    quantidade: number,
    precoUnitario: number
): number {
    return quantidade * precoUnitario; 
}

function calcularTotal(
    totalLanches: number,
    totalBebidas: number
): number {
    return totalLanches + totalBebidas;
}

function calcularValorPorPessoa(
    valorTotal: number,
    quantidadedePessoas: number
): number {
    return valorTotal / quantidadedePessoas;
}

function formatarDinheiro(valor: number): string {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

async function executar(): Promise<void> {
    console.log("===== PEDIDO DA TURMA =====\n");

    const quantidadedeLanches: number = Number(
        await perguntar("Quantidade de lanches: ")
    );

    const precoLanche: number = Number(
        await perguntar("Preço de cada Lanche: R$ ")
    );

    const quantidadedeBebidas: number = Number(
        await perguntar("Quantidade de lanches: ")
    );

    const precoBebida: number = Number(
        await perguntar("Preço das Bebidas: R$ ")
    );

    const quantidadedePessoas: number = Number(
        await perguntar("Quantidades de pessoas: ")
    );
    
    if (
        !validarQuantidade(quantidadedeLanches) ||
        !validarQuantidade(quantidadedeBebidas)
    ) {
        console.log (
            "\nErro: as quantidades devem ser números inteiros, não negativos."
        );
        leia.close();
        return;
    }

if (
    !validarPreco(precoLanche) ||
    !validarPreco(precoBebida)
) {
    console.log("\nErro: os preços não podem ser negativos.")
    leia.close();
    return;
}

if (
    !Number.isInteger(quantidadedePessoas) ||
    quantidadedePessoas <= 0
) {
    console.log(
        "\nErro a quantidade de Pessoas deve ser maior que zero."
    );
    leia.close();
    return;
}

const totalLanches: number = calcularSubtotal(
    quantidadedeLanches,
    precoLanche
);
const totalBebidas: number = calcularSubtotal(
    quantidadedeBebidas,
    precoBebida
);
const totalPedido: number = calcularTotal(
    totalLanches,
    totalBebidas
);
const valorPorPessoa: number = calcularValorPorPessoa(
    totalPedido,
    quantidadedePessoas
);

console.log("\n===== RESUMO DO PEDIDO =====");
console.log(
    `Total dos Lanches: ${formatarDinheiro(totalLanches)}`
);
console.log(
    `Total das Bebidas: ${formatarDinheiro(totalBebidas)}`
);
console.log(
    `Valor total: ${formatarDinheiro(totalPedido)}`
);
console.log(
    `Cada pessoa pagará: ${formatarDinheiro(valorPorPessoa)}`
);

leia.close();
} 

executar();