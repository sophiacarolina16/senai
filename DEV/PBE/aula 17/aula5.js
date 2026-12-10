const { carregarDados, salvarMaquinas } = require("./aula1");

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados();

    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    if (idJaExiste) {
        console.error(`[ERRO] Operação cancelada: Já existe uma máquina com ID ${novaMaquina.id}.`);
        return false;
    }

    maquinas.push(novaMaquina);
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Máquina ${novaMaquina.nome} adicionada com sucesso!`);
    return true;
}

//Teste de gravação
adicionarMaquinaComValidacao({ id: 1, nome: "Torno", setor: "Usinagem", status: "operacional" }); //Deve Falhar
adicionarMaquinaComValidacao({ id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional" }); // Deve salvar