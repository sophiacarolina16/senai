<<<<<<< HEAD
const fs = require('node:fs');
const path = require("node:path");

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    // Gravação das informações no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.")
}
   
    // Dados para iniciar a gravação
const dadosIniciais = [
    {id: 1, nome: "Torno CNC", setor: 'Usinagem', status: "operacional"},
    {id: 2, nome: "Fresadora Ferramenteira", setor: 'Usinagem', status: "manutencao"},
    {id: 3, nome: "Prensa 50T", setor: 'Estamparia', status: "operacional"}
]


salvarMaquinas(dadosIniciais);

module.exports = {
    salvarMaquinas
=======
const fs = require('node:fs');
const path = require("node:path");

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    // Gravação das informações no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.")
}
   
    // Dados para iniciar a gravação
const dadosIniciais = [
    {id: 1, nome: "Torno CNC", setor: 'Usinagem', status: "operacional"},
    {id: 2, nome: "Fresadora Ferramenteira", setor: 'Usinagem', status: "manutencao"},
    {id: 3, nome: "Prensa 50T", setor: 'Estamparia', status: "operacional"}
]


salvarMaquinas(dadosIniciais);

module.exports = {
    salvarMaquinas
>>>>>>> 7e0791cbb54bd9c56076c95972bc32080f0670bb
}