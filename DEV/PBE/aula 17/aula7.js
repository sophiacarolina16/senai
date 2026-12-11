// Importa o módulo 'fs' (File System) do Node.js para ler e gravar arquivos no disco
const fs = require('node:fs');

// Importa o módulo 'path' do Node.js para montar o caminho do arquivo de forma segura
const path = require('node:path');

// Define o caminho completo até o arquivo 'maquinas.json' juntando a pasta atual (__dirname) com o nome do arquivo
const lista = path.join(__dirname, 'maquinas.json');

// Função auxiliar que lê o arquivo JSON e retorna os dados convertidos em um array (lista)
function carregarDados() {
    // Se o arquivo ainda não existir, retorna uma lista vazia
    if (!fs.existsSync(lista)) return [];
    
    // Lê todo o conteúdo do arquivo como texto puro em formato UTF-8
    const texto = fs.readFileSync(lista, 'utf-8');

    // Se o arquivo estiver totalmente vazio ou só com espaços, retorna uma lista vazia
    if (!texto.trim()) return [];
    
    // Converte o texto JSON em uma lista/objeto real do JavaScript
    return JSON.parse(texto);
}

// Função auxiliar que recebe a lista atualizada e sobrescreve o arquivo 'maquinas.json' no disco
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Função principal que atualiza vários dados de uma máquina de uma vez, impedindo que o ID seja trocado
function atualizarMaquina(id, dadosAtualizados) {
    // Carrega todas as máquinas salvas no arquivo para a memória
    const maquinas = carregarDados();

    // O método .findIndex() procura a POSIÇÃO (0, 1, 2...) da máquina na lista em vez de devolver o objeto
    // Se não encontrar nenhuma máquina com esse ID, ele retorna -1
    const indice = maquinas.findIndex((m) => m.id === id);

    // Se o índice for -1, significa que a máquina não existe na lista
    if (indice === -1) {
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`);
        return false; // Encerra a função e retorna 'false'
    }

    // Trava de segurança: verifica se tentaram enviar um campo 'id' diferente do original
    // Nota: o ideal é usar "'id' in dadosAtualizados" (com 'id' entre aspas) para checar o nome da propriedade
    if ('id' in dadosAtualizados && dadosAtualizados.id !== id) {
        console.warn("[SEGURANCA] Tentativa de alterar o ID bloqueada. O ID original foi mantido.");
        // O operador 'delete' apaga a propriedade 'id' de dentro do objeto 'dadosAtualizados' antes de mesclar
        delete dadosAtualizados.id;
    }

    // Usa o operador Spread ('...') para mesclar os dados antigos com os novos naquela posição da lista:
    // 1º: copia todas as propriedades antigas de 'maquinas[indice]'
    // 2º: sobrescreve apenas os campos que vieram em 'dadosAtualizados' (mantendo o resto intacto)
    maquinas[indice] = {
        ...maquinas[indice],
        ...dadosAtualizados
    };

    // Salva a lista atualizada de volta no arquivo JSON no disco
    salvarMaquinas(maquinas);

    // Exibe a mensagem de confirmação e mostra como o objeto ficou após a atualização
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso:`, maquinas[indice]);
    return true; // Retorna 'true' indicando que deu tudo certo
}

// Bloco de teste
console.log("Teste de atualizacao seguro");

// Tenta atualizar a máquina ID 3: vai mudar 'setor' e 'status', mas vai bloquear e ignorar o 'id: 888'
atualizarMaquina(3, {
    setor: "Estampagem Pesada",
    status: "manutencao",
    id: 888
});
