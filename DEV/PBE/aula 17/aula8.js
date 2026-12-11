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

//Script para exclusão de registros
function removerMaquina(id) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m)=>m.id === id);
    if(indice === -1){
        console.warn(`[aviso] nenhuma maquina encontrada com o id ${id}. Nada a ser removido`);
        return false;
    }
    
    //Remove 1 item a partir do indice encontrado

    const[maquinaRemovida] = maquinas.splice(indice,1);

    salvarMaquinas(maquinas);
    console.log(`[sucesso] Maquina '${maquinaRemovida.nome}'(id: ${maquinaRemovida.id}) foi excluida`);
    return true;
}

//teste
console.log("Teste - remover maquina")
removerMaquina(5); // Remove a maquina 5
removerMaquina(999); //teste 