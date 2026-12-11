
const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');


function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if (!texto.trim()) return [];
    return JSON.parse(texto);
}

// Função que salva a lista no arquivo JSON
function salvarMaquinas(maquinas) {

    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Função para excluir uma máquina da lista usando o id dela
function removerMaquina(id) {
    const maquinas = carregarDados();

    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) {
        console.warn(`[aviso] nenhuma maquina encontrada com o id ${id}. Nada a ser removido`);
        return false; 
    }
    
    // O .splice(indice, 1) remove 1 item da lista exatamente na posição que ele foi encontrada e devolve um array com os itens excluidos 
    const [maquinaRemovida] = maquinas.splice(indice, 1);
    salvarMaquinas(maquinas);
    console.log(`[sucesso] Maquina '${maquinaRemovida.nome}'(id: ${maquinaRemovida.id}) foi excluida`);
    return true;
}


console.log("Teste - remover maquina");


removerMaquina(5);
removerMaquina(999);
