import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';



let time = []

function adicionarJogador (nome,idade,posicao,pontuacao){

    time.push({
        nome: nome,
        idade: idade,
        posicao: posicao,
        pontuacao: pontuacao
    })
}

function buscarPorPosicao (posicaoBuscada){
    return time.filter( jogador =>{
      return jogador.posicao.toLowerCase() === posicaoBuscada.toLowerCase()
    })

}

function listarTime(){
    if (time.length === 0) {
        console.log("O time está vazio. Nenhum jogador cadastrado ainda.")
        return
    }
    console.log(" --- ELENCO --- \n")
    time.forEach((jogador, index) => {
       console.log(`${index + 1}. ${jogador.nome} | Idade: ${jogador.idade} | Posição: ${jogador.posicao} | Pontos: ${jogador.pontuacao}`)
    });
}

function calcularPontuacaoMedia() {
    if (time.length === 0) return 0

    let somaTotal = 0
    time.forEach(jogador => somaTotal += jogador.pontuacao)

    return somaTotal / time.length
}

async function sistemaGerenciamentoTime() {
    const rl = readline.createInterface({ input, output });
    let rodando = true;

    while (rodando) {
        console.clear()
        console.log("=== SISTEMA DE GERENCIAMENTO DE TIME ===\n")
        console.log("[1] - Adicionar jogador")
        console.log("[2] - Buscar por posição")
        console.log("[3] - Listar time")
        console.log("[4] - Calcular pontuação média")
        console.log("[5] - Sair")
        
        const opcao = await rl.question('\nEscolha uma das opções: ')

        switch (opcao) {
            case '1':
                console.clear()
                console.log(" --- CADASTRAR NOVO JOGADOR ---")
                
                const nome = await rl.question("Nome do jogador: ")
                const idade = Number(await rl.question("Idade: "))
                const posicao = await rl.question("Posição: ")
                const pontuacao = Number(await rl.question("Pontuação inicial: "))

                
                if (!nome || isNaN(idade) || !posicao || isNaN(pontuacao)) {
                    console.log("\n Erro: Dados inválidos. Idade e Pontuação precisam ser números.")
                } else {
                    adicionarJogador(nome, idade, posicao, pontuacao);
                    console.log(`\n ${nome} foi adicionado ao time com sucesso!`)
                }
                
                await new Promise(resolve => setTimeout(resolve, 2000));
                break

            case '2':
                console.clear();
                console.log("--- BUSCAR JOGADORES POR POSIÇÃO ---")
                const posicaoBuscada = await rl.question("Digite a posição que deseja buscar: ")
                
                const cadastradosNaPosicao = buscarPorPosicao(posicaoBuscada)

                if (cadastradosNaPosicao.length === 0) {
                    console.log(`\n Nenhum jogador encontrado na posição: "${posicaoBuscada}".`)
                } else {
                    console.log(`\n Jogadores encontrados (${posicaoBuscada}):`)
                    cadastradosNaPosicao.forEach(j => {
                        console.log(`- ${j.nome} | Idade: ${j.idade} | Pontos: ${j.pontuacao}`)
                    });
                }

                console.log("\nPressione Enter para voltar ao menu...")
                await rl.question('')
                break

            case '3':
                console.clear()
                listarTime()
                
                console.log("\nPressione Enter para voltar ao menu...")
                await rl.question('')
                break

            case '4':
                console.clear()
                console.log("--- MÉDIA DE PONTUAÇÃO DO TIME ---")
                const media = calcularPontuacaoMedia();
                
                console.log(`\nA pontuação média de todos os jogadores cadastrados é: ${media.toFixed(2)} pontos.`)
                
                console.log("\nPressione Enter para voltar ao menu...")
                await rl.question('')
                break

            case '5':
                rodando = false
                console.log('\nEncerrando o sistema do time. Boa sorte no campeonato! ')
                await new Promise(resolve => setTimeout(resolve, 2000));
                break

            default:
                console.log('\n Opção inválida! Escolha um número de 1 a 5.')
                await new Promise(resolve => setTimeout(resolve, 2000))
                break
        }
    }
    rl.close()
}


sistemaGerenciamentoTime()