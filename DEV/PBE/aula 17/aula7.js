
const fs = require('node:fs');
const path = require('node:path');
const lista = path.join(__dirname, 'maquinas.json');

function carregarDados() {

    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if (!texto.trim()) return [];
    return JSON.parse(texto);
}

function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Função atualiza vários dados de uma máquina de uma vez, assim o ID não é trocado
function atualizarMaquina(id, dadosAtualizados) {
    const maquinas = carregarDados();

    // findIndex procura a posição da maquina na lista em vez de devolver o objeto
    // ele retorna -1 se não encontrar nenhuma maquina com esse ID
    const indice = maquinas.findIndex((m) => m.id === id);

    // Se o índice for -1 significa que a máquina não existe na lista
    if (indice === -1) {
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`);
        return false; 
    }

    // Verifica se tentaram enviar um id diferente do original
    if ('id' in dadosAtualizados && dadosAtualizados.id !== id) {
        console.warn("[SEGURANCA] Tentativa de alterar o ID bloqueada. O ID original foi mantido.");
        // O operador delete apaga a propriedade id de dentro antes de mesclar
        delete dadosAtualizados.id;
    }

    // Usa o "..." para mesclar os dados antigos com os novos da lista:
    // copia todas as propriedades antigas do indice e reescreve apenas os que vieram em "dadosAtualizados"
    maquinas[indice] = {
        ...maquinas[indice],
        ...dadosAtualizados
    };


    salvarMaquinas(maquinas);


    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso:`, maquinas[indice]);
    return true; 
}


console.log("Teste de atualizacao seguro");

// Tenta atualizar a maquina ID 3, onde vai mudar setor e status mas vai ignorar o id 888
atualizarMaquina(3, {
    setor: "Estampagem Pesada",
    status: "manutencao",
    id: 888
});
