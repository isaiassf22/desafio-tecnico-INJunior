import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

async function simulacaoDeFila() {
    const rl = readline.createInterface({ input, output });
    const fila = [];
 let rodando = true;
    while (rodando) {

        console.clear();

        if (fila.length === 0) {
            console.log('Nenhum cliente na fila.');

        } else {
            console.log('Clientes na fila:');
            fila.forEach((cliente, index) => {
                console.log(`${index + 1}° ${cliente}`);
            });
        }

        console.log("[1] Novo Cliente | [2] Atender Cliente | [3] Sair");
        const opcao = await rl.question('Escolha uma opção: ');

        switch (opcao) {
            case '1':
                const nomeCliente = await rl.question('Digite o nome do cliente: ');
                fila.push(nomeCliente);
                console.log(`Cliente ${nomeCliente} adicionado à fila.`);
                break;
            case '2':
                if (fila.length > 0) {
                    const clienteAtendido = fila.shift();
                    console.log(`Cliente ${clienteAtendido} atendido.`);
                     await new Promise(resolve => setTimeout(resolve, 2000));
                     
                } else {
                    console.log('Nenhum cliente para atender.');
                }
                break;
            case '3':
                rodando = false;
                console.log('Encerrando a simulação de fila.');
                await new Promise(resolve => setTimeout(resolve, 2000));
                break;
            default:
                console.log('Opção inválida. Tente novamente.');
                await new Promise(resolve => setTimeout(resolve, 2000));
                break;
        }
    }
    rl.close();
}

simulacaoDeFila();