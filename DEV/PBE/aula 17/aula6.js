
const fs = require('node:fs');

const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

function carregarDados(){
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if (!texto.trim()) return [];
    return JSON.parse(texto);
}

// Função que recebe a lista atualizada e substitui o arquivo "maquinas.json"
function salvarMaquinas(maquinas){
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Busca uma maquina pelo id e troca o status dela para novoStatus
function atualizarStatus(id, novoStatus) {
    const maquinas = carregarDados();
    const maquina = maquinas.find((m) => m.id === id);

    // Se nenhuma maquina com esse ID for encontrada ela exibe aviso e encerra
    if (!maquina) {
        console.warn(`[aviso] maquina com id ${id} não foi encontrada`);
        return false;
    }

    // Guarda o status antigo em uma variável
    const statusAnterior = maquina.status;
    
    // Altera o status encontrado diretamente na memoria
    maquina.status = novoStatus;
    salvarMaquinas(maquinas);
    
    console.log(`[sucesso] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`);
    return true; 
}


console.log("=== Teste exercicio 6: Atualizar Status ===");

atualizarStatus(2, "operacional");
atualizarStatus(999, "operacional");
