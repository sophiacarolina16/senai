
const { carregarDados } = require("./aula1");

// A função recebe a lista completa de maquinas e mostra um resumo organizado
function gerarRelatorioStatus (maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    // .filter() cria uma nova lista tendo apenas os itens que passarem na condição
    const emManutencao = maquinas.filter((m) => m.status === "manutencao");
    
    console.log(`Maquinas em manutencao (${emManutencao.length})`);
    
    // .forEach() percorre as máquina ('m') da lista filtrada e imprime o ID e o nome dela
    emManutencao.forEach((m) => console.log (` - ID ${m.id}: ${m.nome}`));

    // Cria outra lista filtrada pegando apenas as máquinas onde setor é igual a Usinagem
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');
    

    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);
}

const lista = carregarDados();

gerarRelatorioStatus(lista);
