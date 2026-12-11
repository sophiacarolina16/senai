const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(_dirname, 'maquinas.json');
//trecho base para carregamento do array json ↓
function carregarDados(){
    if (!fs.existsSync(lista))return[];
    const texto = fs.readFileSync(lista,'utf-8');
    if(!texto.trim())return[];
    return JSON.parse(texto);
}

function salvarMaquinas(maquinas){
    fs.writeFileSync(lista, JSON.stringify(maquinas,null,2), 'utf-8');
}
//trecho de atualização 

function atualizarStatus(id,novoStatus) {

    const maquinas=carregarDados();

    const maquina = maquinas.find((m)=> m.id ===id);

    if(!maquina) {
        console.warn(`[aviso]maquina com id${id}não foi encontrada`);
        return false;
    }

    const statusAnterior = maquina.status;
    maquina.status = novoStatus; //Faz a alteração na memoria

    salvarMaquinas(maquinas);
    console.log(`[sucesso]Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`);
    return true;

}
//Teste
console.log("===Teste exercicio 6:Atualizar Status===");
atualizarStatus(2,"operacional"); //Atualiza a maquina ID 2
atualizarStatus(999,"operacional"); //Testa um ID não existente


