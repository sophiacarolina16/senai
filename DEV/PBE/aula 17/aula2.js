// Ele chama o arquivo anterior ('./aula1.js') e guarda o que foi exportado dentro da constante "busca"
const busca = require('./aula1');

// Cria uma função que recebe a lista completa de 'maquinas' e o 'id' 
function buscarPorId(maquinas, id) {
     // O método .find() percorre a lista item por item se utilizando um apelido(m),  e para no primeiro item onde o 'm.id' for exatamente igual ao "id" que ele procura
    const encontrada = maquinas.find((m) => m.id === id);

    // '??' serve para verificar se o arquivo esta definido ou não, se achou ele retorna ela, não ele a da o valor nulo
    return encontrada ?? null;
}
//Chama a função
const lista = busca.carregarDados();

// Testa a busca procurando pela máquina com ID2 dentro da lista do JSON
const busca1 = buscarPorId(lista, 2);

//se a busca1 existir ela mostra seu nome, se não, mostra "maquina não encontrada"
console.log("Buscar ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");

// Procura por um ID inexistente para testar o retorno nulo
const busca2 = buscarPorId(lista, 99);

console.log("Buscar ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada.");
