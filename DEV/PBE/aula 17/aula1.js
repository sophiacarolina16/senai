//Importa os módulos nativos fs e Path, fs manuseia os arquivos, os lendo e os verificando, já o path monta os caminhos entre as pastas e arquivos
const fs = require('node:fs');
const path = require("node:path");


const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

// Declara a função que vai ler o arquivo JSON e devolver os dados prontos para uso
function carregarDados() {
    // Tenta executar os comandos, caso de erro ele pula para o catch mensagem
    try {
        // Verifica se o arquivo contem !diferença, ele devolve pra lista se não tiver, para uma lista vazia
        if(!fs.existsSync(CAMINHO_ARQUIVO)) {
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            return [];
        }

        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        // Remove espaços e quebras de linha (!texto.trim())
        if(!texto.trim()) {
            return [];
        }

        // Converte o texto lido do arquivo em uma lista e objeto real do JS e retorna uma mensagem
        return JSON.parse(texto);

    } catch (erro) {
        console.error("Erro critico ao carregar dados:", erro.message);
        return []; 
    }
}

// Chama a função testando e guardando o resultado na constante "dados"
const dados = carregarDados();

// Mostra no console quantos itens (dados.length) foram carregados de dentro do arquivo
console.log("Maquinas carregadas com sucesso:", dados.length); 

// Ele exporta a função carregarDados para que outros arquivos possam utiliza-lo
module.exports = {
    carregarDados
}
