
const fs = require('node:fs');
const path = require('node:path');
const { salvarMaquinas } = require('./aula4');
const lista = path.join(__dirname, 'maquinas.json');

// Função que le o arquivo JSON e retorna em formato de lista
function carregarDados() {
    // Se ainda não existir na pasta, retorna uma lista vazia
    if (!fs.existsSync(lista)) {
        return [];
    }

    const texto = fs.readFileSync(lista, 'utf-8');

    if (!texto.trim()) {
        return [];
    }
    // Converte o texto JSON em uma lista
    return JSON.parse(texto);
}

// Função que recebe um objeto da "novaMaquina" e salva se o ID ainda não existir
function adicionarMaquinaComValidacao(novaMaquina) {

    const maquinas = carregarDados();

    // .some() verifica se PELO MENOS UM item da lista tem o ID igual, e retorna "true" se achar um ID repetido, ou "false" se não tiver
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    // Se o ID já existir, ele bloqueia o cadastro para evitar repetição
    if (idJaExiste) {

        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}`);
        return false; 
    }

    // .push() empurra a nova maquina pra memoria
    maquinas.push(novaMaquina);


    salvarMaquinas(maquinas);


    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
    return true;
}

// Tenta cadastrar uma maquina com ID repetido
adicionarMaquinaComValidacao({ id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"});

// Tenta cadastrar uma maquina com ID novo
adicionarMaquinaComValidacao({ id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional"});
