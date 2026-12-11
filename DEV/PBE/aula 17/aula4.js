// Importa o módulo 'fs' (File System) do Node.js, responsável por ler e gravar arquivos no computador
const fs = require('node:fs');

// Importa o módulo 'path' do Node.js, usado para montar caminhos de pastas e arquivos de forma segura
const path = require("node:path");

// Define o caminho completo até o arquivo 'maquinas.json' juntando a pasta atual (__dirname) com o nome do arquivo
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

// Declara a função que recebe uma lista de 'maquinas' e salva tudo dentro do arquivo JSON
function salvarMaquinas(maquinas) {
    // Converte o array/objeto JavaScript em texto no formato JSON
    // Os parâmetros (maquinas, null, 2) servem para formatar o texto de forma organizada, com 2 espaços de indentação
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    // Grava o texto JSON no disco de forma síncrona (espera terminar de salvar) usando codificação 'utf-8'
    // Atenção: se o arquivo 'maquinas.json' já existir, ele será sobrescrito pelo novo conteúdo
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    
    // Confirma no terminal que a gravação no arquivo foi concluída
    console.log("Base de dados atualizada no disco com sucesso.");
}
   
// Cria um array (lista) de objetos representando os dados iniciais das máquinas que serão gravados
const dadosIniciais = [
    {id: 1, nome: "Torno CNC", setor: 'Usinagem', status: "operacional"},
    {id: 2, nome: "Fresadora Ferramenteira", setor: 'Usinagem', status: "manutencao"},
    {id: 3, nome: "Prensa 50T", setor: 'Estamparia', status: "operacional"}
];

// Executa a função passando a lista 'dadosIniciais' para criar/atualizar o arquivo 'maquinas.json' no disco
salvarMaquinas(dadosIniciais);

// Exporta a função 'salvarMaquinas' para que outros arquivos do projeto possam importá-la e salvar alterações
module.exports = {
    salvarMaquinas
};
