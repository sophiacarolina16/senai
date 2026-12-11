// Importa os módulos nativos do Node.js para manipular arquivos (fs) e caminhos de pastas (path)
const fs = require('node:fs');
const path = require('node:path');

// Cria o caminho completo até o arquivo 'maquinas.json' na mesma pasta onde o script está rodando
const lista = path.join(__dirname, 'maquinas.json');

// Função para ler e carregar os dados salvos no arquivo JSON
function carregarDados() {
    // Verifica se o arquivo existe; se não existir, retorna uma lista vazia para evitar erros
    if (!fs.existsSync(lista)) return [];

    // Lê o conteúdo do arquivo em formato de texto (utf-8)
    const texto = fs.readFileSync(lista, 'utf-8');

    // Se o arquivo estiver vazio ou só com espaços em branco, retorna uma lista vazia
    if (!texto.trim()) return [];

    // Converte o texto JSON em um array/objeto JavaScript e retorna os dados
    return JSON.parse(texto);
}

// Função para salvar ou atualizar a lista de máquinas no arquivo JSON
function salvarMaquinas(maquinas) {
    // Converte a lista para texto JSON formatado (com 2 espaços de recuo) e grava no arquivo
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Função principal para excluir uma máquina da lista usando o 'id' dela
function removerMaquina(id) {
    // Carrega todas as máquinas salvas no arquivo para a memória
    const maquinas = carregarDados();

    // Procura a posição (índice: 0, 1, 2...) da máquina que tem o 'id' informado
    // Se não achar nenhuma, o .findIndex() devolve -1
    const indice = maquinas.findIndex((m) => m.id === id);

    // Se o índice for -1, significa que a máquina não existe, então avisa e encerra a função
    if (indice === -1) {
        console.warn(`[aviso] nenhuma maquina encontrada com o id ${id}. Nada a ser removido`);
        return false; // Retorna 'false' indicando que nada foi apagado
    }
    
    // O método .splice(indice, 1) remove 1 item da lista exatamente na posição 'indice' encontrada
    // Ele devolve um array com os itens apagados; os colchetes [maquinaRemovida] (desestruturação)
    // já extraem esse único objeto apagado para podermos mostrar o nome e o ID dele na mensagem abaixo
    const [maquinaRemovida] = maquinas.splice(indice, 1);

    // Salva a lista atualizada (agora sem a máquina removida) de volta no arquivo JSON no disco
    salvarMaquinas(maquinas);

    // Exibe no console qual máquina foi excluída e retorna 'true' indicando sucesso
    console.log(`[sucesso] Maquina '${maquinaRemovida.nome}'(id: ${maquinaRemovida.id}) foi excluida`);
    return true;
}

// Bloco de testes
console.log("Teste - remover maquina");

// Teste 1: Procura e apaga a máquina com ID 5 (se existir no JSON, será removida)
removerMaquina(5);

// Teste 2: Tenta apagar o ID 999 (inexistente) para testar o aviso de segurança
removerMaquina(999);
