<<<<<<< HEAD
const fs = require('node:fs');
const path = require("node:path");

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    try {
        if(!fs.existsSync(CAMINHO_ARQUIVO)) {
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            return [];
        }
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        if(!texto.trim()) {
            return [];
        
        }
        return JSON.parse(texto);
    } catch (erro) {
        console.error("Erro critico ao carregar dados:", erro.message);
        return [];
    }
}

const dados = carregarDados();
console.log("Maquinas carregadas com sucesso:", dados.length); 

module.exports = {
    carregarDados
=======
const fs = require('node:fs');
const path = require("node:path");

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    try {
        if(!fs.existsSync(CAMINHO_ARQUIVO)) {
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            return [];
        }
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        if(!texto.trim()) {
            return [];
        
        }
        return JSON.parse(texto);
    } catch (erro) {
        console.error("Erro critico ao carregar dados:", erro.message);
        return [];
    }
}

const dados = carregarDados();
console.log("Maquinas carregadas com sucesso:", dados.length); 

module.exports = {
    carregarDados
>>>>>>> 7e0791cbb54bd9c56076c95972bc32080f0670bb
}