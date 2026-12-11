// Importa o arquivo anterior ('aula1.js') e guarda o que foi exportado dentro da constante 'busca'
const busca = require('./aula1');

// Declara uma função que recebe a lista completa de 'maquinas' e o 'id' que você quer encontrar
function buscarPorId(maquinas, id) {
    // O método .find() percorre a lista item por item (chamando cada um de 'm')
    // e para no primeiro item onde o 'm.id' for exatamente igual (===) ao 'id' procurado
    const encontrada = maquinas.find((m) => m.id === id);

    // O operador '??' (Nullish Coalescing) verifica se 'encontrada' veio vazio (undefined)
    // Se achou a máquina, retorna ela; se não achou nada, retorna 'null' (nulo)
    return encontrada ?? null;
}

// Chama a função 'carregarDados()' que veio lá do arquivo 'aula1.js' e guarda o array na constante 'lista'
const lista = busca.carregarDados();

// Testa a busca procurando pela máquina com ID 2 dentro da 'lista'
const busca1 = buscarPorId(lista, 2);

// Usa o operador ternário (? :) para decidir o que exibir:
// Se 'busca1' existir (não for null), mostra 'busca1.nome'; senão, mostra "Maquina nao encontrada."
console.log("Buscar ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");

// Testa a busca procurando por um ID inexistente (99) para validar o retorno nulo
const busca2 = buscarPorId(lista, 99);

// Exibe o resultado da segunda busca no console (como retornou null, vai cair na segunda mensagem)
console.log("Buscar ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada.");
