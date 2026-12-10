function gerarRelatorioStatus(maquinas) {
    console.log("===RELATORIO DO SUPERVISOR===");
    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    //Aplicação de filtro por status
    const emManutencao = maquinas.filter((m) =>m.status ==="manutencao");
    console.log(`Maquinas em manutencao (${emManutencao.length}):`);
    emManutencao.forEach((m)=>console.log(`- ID ${m.id}: ${m.nome}`));

    //Por setor
    const setorUsinagem = maquinas.filter((m)=> m.setor ==='Usinagem');
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);


}

const lista = carregarDados();
gerarRelatorioStatus(lista);

