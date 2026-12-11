// Usa a desestruturação ({ carregarDados }) para importar diretamente apenas a função 'carregarDados' do arquivo 'aula1.js'
const { carregarDados } = require("./aula1");

// Declara a função que recebe a lista completa de máquinas e exibe um resumo organizado no terminal
function gerarRelatorioStatus (maquinas) {
    // Imprime um cabeçalho visual no console para separar o relatório
    console.log("=== RELATORIO DO SUPERVISOR ===");

    // Usa template string (`...`) com '${}' para inserir dentro do texto o total (.length) de máquinas na lista
    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    // O método .filter() cria uma NOVA lista contendo apenas os itens que passarem na condição (status igual a "manutencao")
    const emManutencao = maquinas.filter((m) => m.status === "manutencao");
    
    // Mostra quantas máquinas foram encontradas na nova lista filtrada
    console.log(`Maquinas em manutencao (${emManutencao.length})`);
    
    // O método .forEach() percorre cada máquina ('m') da lista filtrada e imprime o ID e o nome dela linha por linha
    emManutencao.forEach((m) => console.log (` - ID ${m.id}: ${m.nome}`));

    // Cria outra lista filtrada, desta vez pegando apenas as máquinas onde a propriedade 'setor' é igual a 'Usinagem'
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');
    
    // Exibe no console a quantidade total de máquinas encontradas nesse setor
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);
}

// Chama a função importada do 'aula1.js' para ler o arquivo JSON e guardar os dados na constante 'lista'
const lista = carregarDados();

// Executa a função passando a 'lista' carregada para gerar e imprimir o relatório no terminal
gerarRelatorioStatus(lista);
