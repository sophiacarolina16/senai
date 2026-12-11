// Importa o módulo nativo 'fs' (File System) do Node.js, usado para manipular arquivos (ler, verificar, criar)
const fs = require('node:fs');

// Importa o módulo nativo 'path' do Node.js, usado para lidar com caminhos de pastas e arquivos
const path = require("node:path");

// Cria o caminho completo até o arquivo 'maquinas.json' juntando a pasta atual (__dirname) com o nome do arquivo
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

// Declara a função que vai ler o arquivo JSON e devolver os dados prontos para uso
function carregarDados() {
    // Bloco 'try': tenta executar os comandos abaixo; se der erro, pula direto para o 'catch'
    try {
        // Verifica se o arquivo NÃO (!) existe na pasta. Se não existir, evita erro e devolve uma lista vazia
        if(!fs.existsSync(CAMINHO_ARQUIVO)) {
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            return [];
        }

        // Lê todo o conteúdo do arquivo como texto puro (string), usando 'utf-8' para manter acentos
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        // Remove espaços e quebras de linha (.trim()). Se o arquivo estiver totalmente vazio (!), devolve lista vazia
        if(!texto.trim()) {
            return [];
        }

        // Converte o texto lido do arquivo em uma lista/objeto real do JavaScript e retorna esse resultado
        return JSON.parse(texto);

    // Bloco 'catch': captura qualquer erro (como um JSON mal formatado) para o programa não travar
    } catch (erro) {
        console.error("Erro critico ao carregar dados:", erro.message);
        return []; // Devolve lista vazia por segurança em caso de falha
    }
}

// Chama a função imediatamente para testar e guarda o resultado na constante 'dados'
const dados = carregarDados();

// Mostra no console quantos itens (.length) foram carregados de dentro do arquivo
console.log("Maquinas carregadas com sucesso:", dados.length); 

// Exporta a função 'carregarDados' para que outros arquivos do projeto possam importá-la e usá-la
module.exports = {
    carregarDados
}
