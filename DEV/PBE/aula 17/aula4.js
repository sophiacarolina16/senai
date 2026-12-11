
const fs = require('node:fs');
const path = require("node:path");
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas) {
    // maquinas, null, 2 servem para formatar o texto de forma organizada, com 2 espaços
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    // Sincroniza o texto JSON no disco usando codificação utf-8
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    

    console.log("Base de dados atualizada no disco com sucesso.");
}
   
// Cria um array  de objetos apresentando os dados iniciais das máquinas que serão gravados
const dadosIniciais = [
    {id: 1, nome: "Torno CNC", setor: 'Usinagem', status: "operacional"},
    {id: 2, nome: "Fresadora Ferramenteira", setor: 'Usinagem', status: "manutencao"},
    {id: 3, nome: "Prensa 50T", setor: 'Estamparia', status: "operacional"}
];


salvarMaquinas(dadosIniciais);


module.exports = {
    salvarMaquinas
};
