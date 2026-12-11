// Importa o módulo 'fs' (File System) do Node.js para ler e gravar arquivos no disco
const fs = require('node:fs');

// Importa o módulo 'path' do Node.js para montar o caminho do arquivo de forma segura
const path = require('node:path');

// Monta o caminho completo até 'maquinas.json' na pasta atual
// ATENÇÃO: Use dois underlines em '__dirname' (no seu estava com um só '_dirname', o que dá erro)
const lista = path.join(__dirname, 'maquinas.json');

// Função base que lê o arquivo JSON e devolve os dados convertidos em um array (lista)
function carregarDados(){
    // Se o arquivo ainda não existir na pasta, devolve uma lista vazia para não quebrar o código
    if (!fs.existsSync(lista)) return [];
    // Lê o conteúdo do arquivo como texto puro em formato UTF-8
    const texto = fs.readFileSync(lista, 'utf-8');
    // Se o arquivo estiver totalmente em branco, devolve uma lista vazia
    if (!texto.trim()) return [];
    // Converte o texto JSON em uma lista/objeto real do JavaScript
    return JSON.parse(texto);
}

// Função base que recebe a lista atualizada e sobrescreve o arquivo 'maquinas.json' no disco
// JSON.stringify(maquinas, null, 2) formata o texto JSON com 2 espaços de recuo para ficar legível
function salvarMaquinas(maquinas){
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Função principal que busca uma máquina pelo 'id' e troca o status dela para 'novoStatus'
function atualizarStatus(id, novoStatus) {
    // Carrega todas as máquinas salvas no arquivo para a memória
    const maquinas = carregarDados();

    // O método .find() procura na lista a primeira máquina ('m') que tenha o mesmo 'id' informado
    // Importante: como objetos em JS são passados por referência, alterar 'maquina' altera o item dentro de 'maquinas'
    const maquina = maquinas.find((m) => m.id === id);

    // Se nenhuma máquina com esse ID for encontrada ('maquina' será undefined), exibe aviso e encerra
    if (!maquina) {
        console.warn(`[aviso] maquina com id ${id} não foi encontrada`);
        return false; // Retorna 'false' indicando que a atualização não aconteceu
    }

    // Guarda o status antigo em uma variável apenas para mostrar na mensagem de log depois
    const statusAnterior = maquina.status;
    
    // Altera a propriedade 'status' do objeto encontrado diretamente na memória
    maquina.status = novoStatus;

    // Salva a lista completa (já com o item modificado) de volta no arquivo JSON no disco
    salvarMaquinas(maquinas);
    
    // Mostra no terminal a confirmação da mudança (de qual status foi para qual)
    console.log(`[sucesso] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`);
    return true; // Retorna 'true' indicando que deu tudo certo
}

// Bloco de testes
console.log("=== Teste exercicio 6: Atualizar Status ===");

// Teste 1: Procura a máquina de ID 2 e muda o status dela para "operacional"
atualizarStatus(2, "operacional");

// Teste 2: Tenta atualizar o ID 999 (inexistente) para confirmar se o tratamento de aviso funciona
atualizarStatus(999, "operacional");
