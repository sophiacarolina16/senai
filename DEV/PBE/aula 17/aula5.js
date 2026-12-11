// Importa o módulo 'fs' (File System) para ler e verificar arquivos no disco
const fs = require('node:fs');

// Importa o módulo 'path' para montar o caminho do arquivo sem problemas de sistema operacional
const path = require('node:path');

// ATENÇÃO: Esta linha precisa estar DESCOMENTADA para que a função 'salvarMaquinas' funcione lá embaixo
const { salvarMaquinas } = require('./aula4');

// Guarda na constante 'lista' o caminho completo até o arquivo 'maquinas.json' na pasta atual
const lista = path.join(__dirname, 'maquinas.json');

// Função auxiliar que lê o arquivo JSON e retorna os dados atuais em formato de lista (array)
function carregarDados() {
    // Se o arquivo ainda não existir na pasta, retorna uma lista vazia
    if (!fs.existsSync(lista)) {
        return [];
    }
    // Lê o conteúdo do arquivo como texto puro
    const texto = fs.readFileSync(lista, 'utf-8');
    // Se o arquivo estiver vazio ou só com espaços em branco, retorna uma lista vazia
    if (!texto.trim()) {
        return [];
    }
    // Converte o texto JSON em uma lista/objeto real do JavaScript
    return JSON.parse(texto);
}

// Função principal que recebe um objeto 'novaMaquina' e só salva se o ID ainda não existir
function adicionarMaquinaComValidacao(novaMaquina) {
    // Carrega todas as máquinas que já estão salvas no arquivo para poder comparar
    const maquinas = carregarDados();

    // O método .some() verifica se PELO MENOS UM item da lista atende à condição (ID igual ao da nova máquina)
    // Retorna 'true' (verdadeiro) se achar um ID repetido, ou 'false' (falso) se o ID estiver livre
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    // Se o ID já existir, bloqueia o cadastro para evitar duplicidade
    if (idJaExiste) {
        // ATENÇÃO: No seu código original estava '${maquina.id}', mas a variável correta é '${novaMaquina.id}'
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}`);
        return false; // Encerra a função imediatamente e retorna 'false' indicando que falhou
    }

    // Se passou pela validação, o método .push() adiciona a 'novaMaquina' no final da lista em memória
    maquinas.push(novaMaquina);

    // Chama a função importada do 'aula4.js' para gravar a lista atualizada de volta no arquivo JSON
    salvarMaquinas(maquinas);

    // Exibe mensagem de confirmação no console e retorna 'true' indicando que deu certo
    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
    return true;
}

// Teste 1: Tenta cadastrar uma máquina com ID 1 (como o ID 1 já existe, deve cair no 'if' e cancelar)
adicionarMaquinaComValidacao({ id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"});

// Teste 2: Tenta cadastrar uma máquina com ID 5 (como é um ID novo, deve adicionar e salvar no JSON)
adicionarMaquinaComValidacao({ id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional"});
