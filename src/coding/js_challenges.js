// Banco expandido de desafios de JavaScript (Terminais & Merge Conflicts)
// Organizado por tópico, dificuldade, modalidade e efeito na arena.
// Validação 100% determinística e segura (sem eval / Function).

export const ARENA_EFFECT_TYPES = {
  filter_purge: {
    id: 'filter_purge',
    icon: '💥',
    label: '💥 Purga 4 Bugs Próximos',
    shortTag: 'PURGA BUGS',
    color: '#00e5ff',
  },
  async_overclock: {
    id: 'async_overclock',
    icon: '⚡',
    label: '⚡ +45% Cadência (10s)',
    shortTag: 'OVERCLOCK 10s',
    color: '#ffb020',
  },
  memory_gc: {
    id: 'memory_gc',
    icon: '🧲',
    label: '🧲 +35 HP & Ímã XP (12s)',
    shortTag: 'CURA + ÍMÃ',
    color: '#33ff88',
  },
  logic_firewall: {
    id: 'logic_firewall',
    icon: '🔥',
    label: '🔥 Pulso Firewall & +25% Dano (10s)',
    shortTag: 'FIREWALL + DANO',
    color: '#ff2d95',
  },
};

export const JS_SPEED_SNIPPETS = [
  {
    "id": "filter-alive",
    "topic": "arrays",
    "difficulty": "iniciante",
    "mode": "typing",
    "effectType": "filter_purge",
    "desc": "Qual método filtra elementos de um array criando um novo array?",
    "promptCode": "const vivos = jogadores.___(j => j.hp > 0);",
    "code": ".filter()",
    "options": [
      ".filter()",
      ".map()",
      ".forEach()",
      ".reduce()"
    ],
    "acceptedAliases": [
      ".filter()",
      ".filter",
      "filter",
      "const vivos = jogadores.filter(j => j.hp > 0);",
      "jogadores.filter(j => j.hp > 0)"
    ],
    "commitsReward": 180,
    "xpReward": 130,
    "explanation": "Qualquer elemento que retornar true no teste da função callback fará parte do novo array gerado por .filter()."
  },
  {
    "id": "map-damage",
    "topic": "arrays",
    "difficulty": "iniciante",
    "mode": "complete",
    "effectType": "logic_firewall",
    "desc": "Qual método transforma cada item do array retornando um novo array de mesmo tamanho?",
    "promptCode": "const dobro = numeros.___(n => n * 2);",
    "code": ".map()",
    "options": [
      ".map()",
      ".filter()",
      ".find()",
      ".every()"
    ],
    "acceptedAliases": [
      ".map()",
      ".map",
      "map",
      "const dobro = numeros.map(n => n * 2);",
      "numeros.map(n => n * 2)"
    ],
    "commitsReward": 175,
    "xpReward": 125,
    "explanation": ".map() mapeia e transforma cada item do array original em um novo item retornado pela função callback."
  },
  {
    "id": "find-boss",
    "topic": "arrays",
    "difficulty": "iniciante",
    "mode": "complete",
    "effectType": "filter_purge",
    "desc": "Qual método retorna o PRIMEIRO elemento que satisfaz a condição?",
    "promptCode": "const boss = inimigos.___(e => e.isBoss === true);",
    "code": ".find()",
    "options": [
      ".find()",
      ".filter()",
      ".some()",
      ".indexOf()"
    ],
    "acceptedAliases": [
      ".find()",
      ".find",
      "find",
      "const boss = inimigos.find(e => e.isBoss === true);",
      "inimigos.find(e => e.isBoss === true)"
    ],
    "commitsReward": 185,
    "xpReward": 135,
    "explanation": ".find() retorna diretamente o primeiro elemento encontrado ou undefined se nenhum elemento satisfizer a busca."
  },
  {
    "id": "some-low-hp",
    "topic": "arrays",
    "difficulty": "iniciante",
    "mode": "spot_bug",
    "effectType": "memory_gc",
    "desc": "Qual método verifica se pelo menos UM elemento do array atende à condição?",
    "promptCode": "const temCritico = squad.___(p => p.hp < 20);",
    "code": ".some()",
    "options": [
      ".some()",
      ".every()",
      ".includes()",
      ".all()"
    ],
    "acceptedAliases": [
      ".some()",
      ".some",
      "some",
      "const temCritico = squad.some(p => p.hp < 20);",
      "squad.some(p => p.hp < 20)"
    ],
    "commitsReward": 180,
    "xpReward": 130,
    "explanation": ".some() retorna true se pelo menos um elemento passar no teste da função callback booleana."
  },
  {
    "id": "every-ready",
    "topic": "arrays",
    "difficulty": "iniciante",
    "mode": "fix_code",
    "effectType": "filter_purge",
    "desc": "Qual método verifica se TODOS os elementos do array satisfazem à condição?",
    "promptCode": "const todosProntos = jogadores.___(p => p.ready);",
    "code": ".every()",
    "options": [
      ".every()",
      ".some()",
      ".filter()",
      ".find()"
    ],
    "acceptedAliases": [
      ".every()",
      ".every",
      "every",
      "const todosProntos = jogadores.every(p => p.ready);",
      "jogadores.every(p => p.ready)"
    ],
    "commitsReward": 190,
    "xpReward": 135,
    "explanation": ".every() retorna true apenas se todos os elementos do array passarem no teste da função."
  },
  {
    "id": "includes-item",
    "topic": "arrays",
    "difficulty": "iniciante",
    "mode": "typing",
    "effectType": "filter_purge",
    "desc": "Qual é o valor retornado pela expressão abaixo?",
    "promptCode": "[10, 20, 30].includes(20);",
    "code": "true",
    "options": [
      "true",
      "false",
      "1",
      "20"
    ],
    "acceptedAliases": [
      "true",
      "Boolean(true)"
    ],
    "commitsReward": 160,
    "xpReward": 110,
    "explanation": ".includes() retorna um valor booleano indicando se o array possui o elemento especificado."
  },
  {
    "id": "push-item",
    "topic": "arrays",
    "difficulty": "iniciante",
    "mode": "complete",
    "effectType": "logic_firewall",
    "desc": "Qual método adiciona um ou mais elementos no FINAL de um array?",
    "promptCode": "const fila = [1, 2];\nfila.___(3);",
    "code": ".push()",
    "options": [
      ".push()",
      ".pop()",
      ".shift()",
      ".unshift()"
    ],
    "acceptedAliases": [
      ".push()",
      ".push",
      "push",
      "fila.push(3);"
    ],
    "commitsReward": 165,
    "xpReward": 115,
    "explanation": ".push() insere novos itens no final do array e atualiza o seu comprimento total."
  },
  {
    "id": "pop-item",
    "topic": "arrays",
    "difficulty": "iniciante",
    "mode": "spot_bug",
    "effectType": "memory_gc",
    "desc": "Qual método remove o ÚLTIMO elemento de um array e o retorna?",
    "promptCode": "const ultimo = fila.___();",
    "code": ".pop()",
    "options": [
      ".pop()",
      ".shift()",
      ".slice()",
      ".splice()"
    ],
    "acceptedAliases": [
      ".pop()",
      ".pop",
      "pop",
      "fila.pop()"
    ],
    "commitsReward": 170,
    "xpReward": 120,
    "explanation": ".pop() remove e retorna o último elemento, enquanto .shift() remove o primeiro elemento."
  },
  {
    "id": "reduce-xp",
    "topic": "arrays",
    "difficulty": "intermediario",
    "mode": "typing",
    "effectType": "memory_gc",
    "desc": "Qual método acumula os itens de um array em um único valor final?",
    "promptCode": "const total = numeros.__((acc, cur) => acc + cur, 0);",
    "code": ".reduce()",
    "options": [
      ".reduce()",
      ".map()",
      ".filter()",
      ".concat()"
    ],
    "acceptedAliases": [
      ".reduce()",
      ".reduce",
      "reduce",
      "const total = numeros.reduce((acc, cur) => acc + cur, 0);",
      "numeros.reduce((acc, cur) => acc + cur, 0)"
    ],
    "commitsReward": 210,
    "xpReward": 150,
    "explanation": "Em .reduce((acc, item) => ..., 0), os elementos são combinados iterativamente a partir do valor inicial 0."
  },
  {
    "id": "set-unique",
    "topic": "arrays",
    "difficulty": "intermediario",
    "mode": "complete",
    "effectType": "filter_purge",
    "desc": "Qual estrutura nativa remove valores duplicados de uma coleção?",
    "promptCode": "const unicos = [...new ___(itens)];",
    "code": "Set",
    "options": [
      "Set",
      "Map",
      "WeakMap",
      "Array"
    ],
    "acceptedAliases": [
      "Set",
      "new Set",
      "[...new Set(itens)]"
    ],
    "commitsReward": 200,
    "xpReward": 140,
    "explanation": "A coleção Set armazena apenas valores únicos de qualquer tipo, eliminando duplicatas automaticamente."
  },
  {
    "id": "typeof-null",
    "topic": "condicoes",
    "difficulty": "iniciante",
    "mode": "typing",
    "effectType": "logic_firewall",
    "desc": "Qual é o retorno desta expressão clássica do JavaScript?",
    "promptCode": "typeof null;",
    "code": "\"object\"",
    "options": [
      "\"object\"",
      "\"null\"",
      "\"undefined\"",
      "\"boolean\""
    ],
    "acceptedAliases": [
      "\"object\"",
      "'object'",
      "object"
    ],
    "commitsReward": 175,
    "xpReward": 125,
    "explanation": "Por motivos históricos de retrocompatibilidade do JavaScript, typeof null retorna a string object."
  },
  {
    "id": "string-concat",
    "topic": "condicoes",
    "difficulty": "iniciante",
    "mode": "spot_bug",
    "effectType": "filter_purge",
    "desc": "Qual é o resultado da operação de soma com string abaixo?",
    "promptCode": "const res = \"5\" + 2;",
    "code": "\"52\"",
    "options": [
      "\"52\"",
      "7",
      "NaN",
      "TypeError"
    ],
    "acceptedAliases": [
      "\"52\"",
      "'52'",
      "52"
    ],
    "commitsReward": 170,
    "xpReward": 120,
    "explanation": "Com o operador +, havendo ao menos uma string, o JavaScript converte os demais operandos e faz concatenação textual."
  },
  {
    "id": "strict-equality",
    "topic": "condicoes",
    "difficulty": "iniciante",
    "mode": "typing",
    "effectType": "async_overclock",
    "desc": "Qual operador realiza comparação estrita (verifica valor E tipo)?",
    "promptCode": "if (res.status ___ 200) { /* ok */ }",
    "code": "===",
    "options": [
      "===",
      "==",
      "=",
      "=:="
    ],
    "acceptedAliases": [
      "===",
      "res.status === 200"
    ],
    "commitsReward": 165,
    "xpReward": 115,
    "explanation": "O operador === (igualdade estrita) compara valor e tipo sem coerção automática, diferente de ==."
  },
  {
    "id": "boolean-zero",
    "topic": "condicoes",
    "difficulty": "iniciante",
    "mode": "complete",
    "effectType": "memory_gc",
    "desc": "Qual é o valor retornado pela conversão booleana do número 0?",
    "promptCode": "Boolean(0);",
    "code": "false",
    "options": [
      "false",
      "true",
      "null",
      "undefined"
    ],
    "acceptedAliases": [
      "false",
      "Boolean(0) === false"
    ],
    "commitsReward": 160,
    "xpReward": 110,
    "explanation": "Em JavaScript, 0, string vazia, null, undefined e NaN são valores falsy, convertendo para false."
  },
  {
    "id": "nullish-coalescing",
    "topic": "condicoes",
    "difficulty": "intermediario",
    "mode": "complete",
    "effectType": "async_overclock",
    "desc": "Qual operador avalia o lado direito APENAS se o lado esquerdo for null ou undefined?",
    "promptCode": "const port = process.env.PORT ___ 8080;",
    "code": "??",
    "options": [
      "??",
      "||",
      "&&",
      "?:"
    ],
    "acceptedAliases": [
      "??",
      "const port = process.env.PORT ?? 8080;"
    ],
    "commitsReward": 195,
    "xpReward": 140,
    "explanation": "O operador ?? (Nullish Coalescing) preserva valores falsy válidos como 0 ou string vazia, disparando só em null e undefined."
  },
  {
    "id": "math-min",
    "topic": "condicoes",
    "difficulty": "intermediario",
    "mode": "fix_code",
    "effectType": "memory_gc",
    "desc": "Qual função garante que a vida do jogador nunca ultrapasse o valor máximo?",
    "promptCode": "player.hp = Math.___(player.maxHp, player.hp + 25);",
    "code": "Math.min",
    "options": [
      "Math.min",
      "Math.max",
      "Math.floor",
      "Math.round"
    ],
    "acceptedAliases": [
      "Math.min",
      "min",
      "player.hp = Math.min(player.maxHp, player.hp + 25);"
    ],
    "commitsReward": 190,
    "xpReward": 135,
    "explanation": "Math.min(a, b) retorna o menor número entre os dois, funcionando como teto para evitar ultrapassar player.maxHp."
  },
  {
    "id": "spread-clone",
    "topic": "objetos",
    "difficulty": "iniciante",
    "mode": "complete",
    "effectType": "logic_firewall",
    "desc": "Qual sintaxe espalha as propriedades de um objeto criando uma cópia rasa?",
    "promptCode": "const copia = { ___original, ativo: true };",
    "code": "...original",
    "options": [
      "...original",
      "*original",
      "&original",
      ""
    ],
    "acceptedAliases": [
      "...original",
      "const copia = { ...original, ativo: true };"
    ],
    "commitsReward": 180,
    "xpReward": 130,
    "explanation": "O operador spread (...) espalha todas as propriedades enumeráveis em um novo objeto literal independente."
  },
  {
    "id": "destructuring-obj",
    "topic": "objetos",
    "difficulty": "iniciante",
    "mode": "typing",
    "effectType": "async_overclock",
    "desc": "Como desestruturar as propriedades host e port do objeto config?",
    "promptCode": "const { host, port } = ___;",
    "code": "config",
    "options": [
      "config",
      "[config]",
      "(config)",
      "{config}"
    ],
    "acceptedAliases": [
      "config",
      "const { host, port } = config;"
    ],
    "commitsReward": 175,
    "xpReward": 125,
    "explanation": "A desestruturação de objetos (const { a, b } = obj;) descompacta propriedades diretamente em variáveis."
  },
  {
    "id": "optional-chaining",
    "topic": "objetos",
    "difficulty": "intermediario",
    "mode": "fix_code",
    "effectType": "filter_purge",
    "desc": "Qual operador acessa propriedades aninhadas sem lançar TypeError se o objeto for undefined?",
    "promptCode": "const tag = usuario.perfil___tag;",
    "code": "?.",
    "options": [
      "?.",
      "!.",
      "..",
      "?:"
    ],
    "acceptedAliases": [
      "?.",
      "usuario.perfil?.tag",
      "const tag = usuario.perfil?.tag;"
    ],
    "commitsReward": 195,
    "xpReward": 140,
    "explanation": "O operador ?. (Optional Chaining) interrompe a avaliação e retorna undefined de imediato se o alvo for nulo."
  },
  {
    "id": "object-values",
    "topic": "objetos",
    "difficulty": "intermediario",
    "mode": "complete",
    "effectType": "memory_gc",
    "desc": "Qual método estático retorna um array contendo apenas os VALORES das propriedades de um objeto?",
    "promptCode": "const precos = Object.___(tabela);",
    "code": "Object.values",
    "options": [
      "Object.values",
      "Object.keys",
      "Object.entries",
      "Object.assign"
    ],
    "acceptedAliases": [
      "Object.values",
      "values",
      "const precos = Object.values(tabela);"
    ],
    "commitsReward": 190,
    "xpReward": 135,
    "explanation": "Object.values(obj) retorna um array com os valores, enquanto Object.keys(obj) retorna apenas as chaves."
  },
  {
    "id": "object-has-own",
    "topic": "objetos",
    "difficulty": "avancado",
    "mode": "spot_bug",
    "effectType": "logic_firewall",
    "desc": "Qual método moderno seguro verifica se um objeto possui uma propriedade própria?",
    "promptCode": "const existe = Object.___(cache, \"token\");",
    "code": "Object.hasOwn",
    "options": [
      "Object.hasOwn",
      "Object.contains",
      "cache.hasKey",
      "cache.isOwn"
    ],
    "acceptedAliases": [
      "Object.hasOwn",
      "hasOwn",
      "Object.hasOwn(cache, \"token\")"
    ],
    "commitsReward": 220,
    "xpReward": 160,
    "explanation": "Object.hasOwn(obj, prop) é o método padronizado no ES2022 para checar propriedades próprias sem falhas de herança."
  },
  {
    "id": "param-undefined",
    "topic": "funcoes",
    "difficulty": "iniciante",
    "mode": "typing",
    "effectType": "async_overclock",
    "desc": "Qual é o valor padrão de um argumento de função não informado na chamada?",
    "promptCode": "function getVal(x) { return x; }\ngetVal();",
    "code": "undefined",
    "options": [
      "undefined",
      "null",
      "0",
      "NaN"
    ],
    "acceptedAliases": [
      "undefined",
      "void"
    ],
    "commitsReward": 170,
    "xpReward": 120,
    "explanation": "Parâmetros de função omitidos na chamada assumem por padrão o valor primitivo undefined."
  },
  {
    "id": "arrow-implicit-return",
    "topic": "funcoes",
    "difficulty": "avancado",
    "mode": "fix_code",
    "effectType": "logic_firewall",
    "desc": "Como fazer uma arrow function retornar um objeto literal { x, y } com retorno implícito?",
    "promptCode": "const criarPonto = (x, y) => ___;",
    "code": "({ x, y })",
    "options": [
      "({ x, y })",
      "{ x, y }",
      "[x, y]",
      "return { x, y }"
    ],
    "acceptedAliases": [
      "({ x, y })",
      "({ x, y });",
      "const criarPonto = (x, y) => ({ x, y });"
    ],
    "commitsReward": 215,
    "xpReward": 155,
    "explanation": "Envolver o objeto literal entre parênteses ({ ... }) evita que as chaves sejam interpretadas como bloco de código da função."
  },
  {
    "id": "rest-parameters",
    "topic": "funcoes",
    "difficulty": "intermediario",
    "mode": "complete",
    "effectType": "filter_purge",
    "desc": "Qual operador agrupa todos os argumentos restantes de uma função em um array?",
    "promptCode": "const somarTudo = (___nums) => nums.reduce((a, b) => a + b, 0);",
    "code": "...nums",
    "options": [
      "...nums",
      "*nums",
      "&nums",
      ""
    ],
    "acceptedAliases": [
      "...nums",
      "...",
      "const somarTudo = (...nums) => nums.reduce((a, b) => a + b, 0);"
    ],
    "commitsReward": 195,
    "xpReward": 140,
    "explanation": "Os parâmetros rest (...args) coletam múltiplos argumentos restantes dentro de uma instância real de Array."
  },
  {
    "id": "async-keyword",
    "topic": "async_await",
    "difficulty": "iniciante",
    "mode": "complete",
    "effectType": "async_overclock",
    "desc": "Qual palavra-chave é obrigatória antes de uma função para permitir o uso de await dentro dela?",
    "promptCode": "___ function buscarDados() { return await api.get(); }",
    "code": "async",
    "options": [
      "async",
      "await",
      "defer",
      "promise"
    ],
    "acceptedAliases": [
      "async",
      "async function",
      "async function buscarDados() { return await api.get(); }"
    ],
    "commitsReward": 185,
    "xpReward": 130,
    "explanation": "A palavra-chave async define uma função assíncrona, habilitando await em seu corpo e fazendo-a retornar uma Promise."
  },
  {
    "id": "promise-all",
    "topic": "promises",
    "difficulty": "intermediario",
    "mode": "typing",
    "effectType": "logic_firewall",
    "desc": "Qual método de Promise aguarda que TODAS as promises do array sejam resolvidas em paralelo?",
    "promptCode": "const [mapa, players] = await Promise.___([req1, req2]);",
    "code": "Promise.all",
    "options": [
      "Promise.all",
      "Promise.race",
      "Promise.any",
      "Promise.resolve"
    ],
    "acceptedAliases": [
      "Promise.all",
      "all",
      "Promise.all([req1, req2])"
    ],
    "commitsReward": 205,
    "xpReward": 150,
    "explanation": "Promise.all() resolve quando todas as promises forem cumpridas com sucesso, ou rejeita se qualquer uma falhar."
  },
  {
    "id": "promise-catch",
    "topic": "promises",
    "difficulty": "avancado",
    "mode": "fix_code",
    "effectType": "async_overclock",
    "desc": "Qual método encadeado captura falhas ou rejeições disparadas em uma Promise?",
    "promptCode": "buscarDados().___(erro => console.error(erro));",
    "code": ".catch()",
    "options": [
      ".catch()",
      ".then()",
      ".finally()",
      ".error()"
    ],
    "acceptedAliases": [
      ".catch()",
      ".catch",
      "catch",
      "buscarDados().catch(erro => console.error(erro));"
    ],
    "commitsReward": 220,
    "xpReward": 160,
    "explanation": ".catch(callback) registra o manipulador de rejeição para capturar exceções da Promise."
  }
];

export const JS_MERGE_CHALLENGES = [
  {
    id: 'bug-strict-equal',
    topic: 'condicoes',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #1: Atribuição Acidental no If',
    description: 'A função deveria verificar se `hp <= 0`, mas está atribuindo 0 e nunca detecta o Game Over corretamente!',
    buggyCode: `function isDead(player) {
  // BUG NA LINHA ABAIXO:
  if (player.hp = 0) {
    return true;
  }
  return false;
}`,
    options: [
      'if (player.hp <= 0) {',
      'if (player.hp = -1) {',
      'while (player.hp == 0) {',
      'if (player.hp => 0) {',
    ],
    correctAnswer: 'if (player.hp <= 0) {',
    acceptedAliases: [
      'if (player.hp <= 0) {',
      'if (player.hp === 0) {',
      'player.hp <= 0',
      'player.hp === 0',
    ],
    explanation: 'Um único `=` faz atribuição (`0` é falsy). Use `<= 0` ou `=== 0` para comparar valores.',
  },
  {
    id: 'bug-array-map',
    topic: 'arrays',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #2: Arrow Function Sem Return',
    description: 'O `.map()` está retornando `[undefined, undefined]` porque faltou retornar o valor dentro das chaves `{}`!',
    buggyCode: `function doubleScores(scores) {
  // BUG NA LINHA ABAIXO:
  return scores.map(s => { s * 2 });
}`,
    options: [
      'return scores.map(s => s * 2);',
      'return scores.forEach(s => s * 2);',
      'return scores.map(s => { s + 2 });',
      'return scores.filter(s => s * 2);',
    ],
    correctAnswer: 'return scores.map(s => s * 2);',
    acceptedAliases: [
      'return scores.map(s => s * 2);',
      'return scores.map(s => { return s * 2; });',
      'scores.map(s => s * 2)',
      'scores.map(s => { return s * 2; })',
    ],
    explanation: 'Em arrow functions, chaves `{}` exigem `return` explícito; sem chaves (`s => s * 2`), o retorno é implícito.',
  },
  {
    id: 'bug-async-await',
    topic: 'async_await',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #3: Método JSON Não Invocado no Fetch',
    description: 'A função retorna a referência do método em vez do JSON porque esqueceram os parênteses em `res.json()`!',
    buggyCode: `async function loadConfig(url) {
  const res = await fetch(url);
  // BUG NA LINHA ABAIXO:
  return res.json;
}`,
    options: [
      'return await res.json();',
      'return res.toString();',
      'await return res.json;',
      'return JSON.stringify(res);',
    ],
    correctAnswer: 'return await res.json();',
    acceptedAliases: ['return await res.json();', 'return res.json();', 'await res.json()', 'res.json()'],
    explanation: '`res.json()` é um método que retorna uma Promise com os dados parseados; sem `()`, nada é executado.',
  },
  {
    id: 'bug-off-by-one',
    topic: 'arrays',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #4: Loop Passando do Limite do Array',
    description: 'O loop acessa `items[items.length]` que é `undefined` e quebra o servidor! Corrija a condição do `for`:',
    buggyCode: `function sumDamage(items) {
  let total = 0;
  // BUG NA LINHA ABAIXO:
  for (let i = 0; i <= items.length; i++) {
    total += items[i].dmg;
  }
  return total;
}`,
    options: [
      'for (let i = 0; i < items.length; i++) {',
      'for (let i = 1; i <= items.length; i++) {',
      'for (let i = 0; i == items.length; i++) {',
      'for (let i = 0; i > items.length; i++) {',
    ],
    correctAnswer: 'for (let i = 0; i < items.length; i++) {',
    acceptedAliases: ['for (let i = 0; i < items.length; i++) {', 'i < items.length'],
    explanation: 'Como os índices vão de `0` até `length - 1`, a condição correta de parada é `i < items.length`.',
  },
  {
    id: 'bug-sort-numbers',
    topic: 'arrays',
    difficulty: 'intermediario',
    mode: 'fix_code',
    title: 'CONFLITO #5: Sort Ordenando Números como Strings',
    description: '`[10, 2, 30].sort()` em JS ordena em ordem alfabética (`[10, 2, 30]`). Passe o comparador numérico crescente:',
    buggyCode: `function rankScoresAsc(list) {
  // BUG NA LINHA ABAIXO:
  return list.sort();
}`,
    options: [
      'return list.sort((a, b) => a - b);',
      'return list.sort((a, b) => a && b);',
      'return list.split().sort();',
      'return list.sort(true);',
    ],
    correctAnswer: 'return list.sort((a, b) => a - b);',
    acceptedAliases: ['return list.sort((a, b) => a - b);', 'list.sort((a, b) => a - b)', '(a, b) => a - b'],
    explanation: 'Sem função de comparação, `.sort()` converte elementos para string UTF-16. `(a, b) => a - b` ordena numericamente.',
  },
  {
    id: 'bug-filter-mutating',
    topic: 'arrays',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #6: Filter Ignorando Retorno',
    description: '`.filter()` não altera o array original in-place! Atribua ou retorne o resultado filtrado:',
    buggyCode: `function removeDeadEnemies(enemies) {
  enemies.filter(e => e.hp > 0);
  // BUG NA LINHA ABAIXO:
  return enemies;
}`,
    options: [
      'return enemies.filter(e => e.hp > 0);',
      'return enemies.forEach(e => e.hp > 0);',
      'return enemies.push(e => e.hp > 0);',
      'return enemies.pop();',
    ],
    correctAnswer: 'return enemies.filter(e => e.hp > 0);',
    acceptedAliases: ['return enemies.filter(e => e.hp > 0);', 'enemies.filter(e => e.hp > 0)'],
    explanation: '`.filter()` é imutável e retorna um novo array; descartar seu retorno mantém o array antigo intacto.',
  },
  {
    id: 'bug-object-reference',
    topic: 'objetos',
    difficulty: 'intermediario',
    mode: 'fix_code',
    title: 'CONFLITO #7: Mutação Acidental do Estado Base',
    description: '`const copy = baseStats` copia apenas a referência! Crie uma cópia rasa independente com spread:',
    buggyCode: `function createPlayerStats(baseStats) {
  // BUG NA LINHA ABAIXO:
  const copy = baseStats;
  copy.hp = 100;
  return copy;
}`,
    options: [
      'const copy = { ...baseStats };',
      'const copy = [ ...baseStats ];',
      'const copy = baseStats.slice();',
      'const copy = Object.keys(baseStats);',
    ],
    correctAnswer: 'const copy = { ...baseStats };',
    acceptedAliases: [
      'const copy = { ...baseStats };',
      'const copy = Object.assign({}, baseStats);',
      'const copy = structuredClone(baseStats);',
      '{ ...baseStats }',
    ],
    explanation: 'Atribuir um objeto a outra variável compartilha a mesma referência na memória; `{ ...baseStats }` clona as propriedades de topo.',
  },
  {
    id: 'bug-nan-comparison',
    topic: 'condicoes',
    difficulty: 'intermediario',
    mode: 'fix_code',
    title: 'CONFLITO #8: Comparação Direta com NaN',
    description: 'Em JavaScript, `NaN === NaN` é sempre `false`! Use o método adequado para detectar `NaN`:',
    buggyCode: `function sanitizeDamage(dmg) {
  // BUG NA LINHA ABAIXO:
  if (dmg === NaN) {
    return 0;
  }
  return dmg;
}`,
    options: [
      'if (Number.isNaN(dmg)) {',
      'if (dmg == NaN) {',
      'if (typeof dmg === "NaN") {',
      'if (dmg instanceof NaN) {',
    ],
    correctAnswer: 'if (Number.isNaN(dmg)) {',
    acceptedAliases: ['if (Number.isNaN(dmg)) {', 'if (isNaN(dmg)) {', 'Number.isNaN(dmg)'],
    explanation: 'Pelo padrão IEEE 754, `NaN` nunca é igual a si mesmo. Use `Number.isNaN(valor)` para testar com segurança.',
  },
  {
    id: 'bug-async-forEach',
    topic: 'async_await',
    difficulty: 'avancado',
    mode: 'spot_bug',
    title: 'CONFLITO #9: forEach Não Aguarda Promises',
    description: '`.forEach()` dispara callbacks assíncronos sem esperar! Qual estrutura aguarda todas as Promises em paralelo?',
    buggyCode: `async function saveAllProfiles(users) {
  // BUG NA LINHA ABAIXO:
  users.forEach(async (u) => await saveUser(u));
  return "Salvo!";
}`,
    options: [
      'await Promise.all(users.map(u => saveUser(u)));',
      'await users.forEach(u => saveUser(u));',
      'users.filter(async u => await saveUser(u));',
      'Promise.resolve(users.forEach(saveUser));',
    ],
    correctAnswer: 'await Promise.all(users.map(u => saveUser(u)));',
    acceptedAliases: [
      'await Promise.all(users.map(u => saveUser(u)));',
      'Promise.all(users.map(u => saveUser(u)))',
      'for (const u of users) { await saveUser(u); }',
    ],
    explanation: '`.forEach()` ignora as Promises retornadas pelo callback. Use `await Promise.all(users.map(...))` ou `for...of`.',
  },
  {
    id: 'bug-reduce-initial',
    topic: 'arrays',
    difficulty: 'intermediario',
    mode: 'fix_code',
    title: 'CONFLITO #10: Reduce Quebrando com Array de Objetos',
    description: 'Sem o valor inicial `0`, o acumulador `acc` começa como o 1º objeto do array e concatena `[object Object]`:',
    buggyCode: `function totalCommits(players) {
  // BUG NA LINHA ABAIXO:
  return players.reduce((acc, p) => acc + p.commits);
}`,
    options: [
      'return players.reduce((acc, p) => acc + p.commits, 0);',
      'return players.reduce((acc, p) => acc * p.commits);',
      'return players.map((acc, p) => acc + p.commits, 0);',
      'return players.reduce(0, (acc, p) => acc + p.commits);',
    ],
    correctAnswer: 'return players.reduce((acc, p) => acc + p.commits, 0);',
    acceptedAliases: [
      'return players.reduce((acc, p) => acc + p.commits, 0);',
      'players.reduce((acc, p) => acc + p.commits, 0)',
    ],
    explanation: 'Ao somar propriedades de objetos com `.reduce()`, passe sempre `0` como segundo argumento (valor inicial do acumulador).',
  },
  {
    id: 'bug-string-replace-all',
    topic: 'funcoes',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #11: Replace Substituindo Apenas a 1ª Ocorrência',
    description: '`.replace(" ", "-")` troca apenas o primeiro espaço! Use o método que substitui todas as ocorrências:',
    buggyCode: `function slugifyRoom(name) {
  // BUG NA LINHA ABAIXO:
  return name.trim().replace(" ", "-");
}`,
    options: [
      'return name.trim().replaceAll(" ", "-");',
      'return name.trim().replaceMany(" ", "-");',
      'return name.trim().split("-").join(" ");',
      'return name.trim().indexOf(" ", "-");',
    ],
    correctAnswer: 'return name.trim().replaceAll(" ", "-");',
    acceptedAliases: [
      'return name.trim().replaceAll(" ", "-");',
      'name.trim().replaceAll(" ", "-")',
      'return name.trim().replace(/ /g, "-");',
    ],
    explanation: '`.replaceAll(busca, substituto)` (ou regex com flag `/g`) substitui todas as ocorrências na string.',
  },
  {
    id: 'bug-typeof-null',
    topic: 'objetos',
    difficulty: 'avancado',
    mode: 'fix_code',
    title: 'CONFLITO #12: Armadilha Clássica do typeof null',
    description: 'Em JS, `typeof null === "object"` é `true`! Garanta que `payload` não seja `null` antes de ler suas chaves:',
    buggyCode: `function isValidObject(payload) {
  // BUG NA LINHA ABAIXO:
  return typeof payload === "object";
}`,
    options: [
      'return payload !== null && typeof payload === "object";',
      'return typeof payload === "null";',
      'return payload === "object";',
      'return Object.isNull(payload);',
    ],
    correctAnswer: 'return payload !== null && typeof payload === "object";',
    acceptedAliases: [
      'return payload !== null && typeof payload === "object";',
      'return typeof payload === "object" && payload !== null;',
      'payload !== null && typeof payload === "object"',
    ],
    explanation: 'Por um legado histórico do JS, `typeof null` retorna `"object"`. Sempre verifique `payload !== null`.',
  },
  {
    id: 'bug-set-size',
    topic: 'objetos',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #13: Set Não Usa .length',
    description: 'Instâncias de `Set` e `Map` retornam `undefined` em `.length`! Use a propriedade correta para contar conexões:',
    buggyCode: `function countActivePeers(peerSet) {
  // BUG NA LINHA ABAIXO:
  return peerSet.length;
}`,
    options: [
      'return peerSet.size;',
      'return peerSet.count();',
      'return peerSet.total;',
      'return Object.keys(peerSet).length;',
    ],
    correctAnswer: 'return peerSet.size;',
    acceptedAliases: ['return peerSet.size;', 'peerSet.size'],
    explanation: 'Coleções ES6 (`Set` e `Map`) expõem a quantidade de elementos na propriedade `.size`, não `.length`.',
  },
  {
    id: 'bug-json-stringify-parse',
    topic: 'objetos',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #14: Parse vs Stringify Invertidos',
    description: 'Ao receber uma string JSON da rede WebRTC, usaram `JSON.stringify` em vez de converter para objeto:',
    buggyCode: `function decodePacket(rawString) {
  // BUG NA LINHA ABAIXO:
  return JSON.stringify(rawString);
}`,
    options: [
      'return JSON.parse(rawString);',
      'return JSON.decode(rawString);',
      'return JSON.toObject(rawString);',
      'return Object.fromJSON(rawString);',
    ],
    correctAnswer: 'return JSON.parse(rawString);',
    acceptedAliases: ['return JSON.parse(rawString);', 'JSON.parse(rawString)'],
    explanation: '`JSON.parse()` converte uma string JSON em objeto JS; `JSON.stringify()` faz o inverso (objeto para string).',
  },
  {
    id: 'bug-promise-reject-order',
    topic: 'promises',
    difficulty: 'intermediario',
    mode: 'fix_code',
    title: 'CONFLITO #15: Parâmetros Invertidos no Construtor da Promise',
    description: 'No executor `new Promise((resolve, reject) => ...)`, o 1º parâmetro sempre resolve a Promise!',
    buggyCode: `function waitMs(ms) {
  // BUG NA LINHA ABAIXO:
  return new Promise((reject, resolve) => setTimeout(resolve, ms));
}`,
    options: [
      'return new Promise((resolve) => setTimeout(resolve, ms));',
      'return new Promise(setTimeout(ms));',
      'return Promise.all(setTimeout(ms));',
      'return new Promise.resolve(ms);',
    ],
    correctAnswer: 'return new Promise((resolve) => setTimeout(resolve, ms));',
    acceptedAliases: [
      'return new Promise((resolve) => setTimeout(resolve, ms));',
      'return new Promise((resolve, reject) => setTimeout(resolve, ms));',
      'new Promise(resolve => setTimeout(resolve, ms))',
    ],
    explanation: 'O construtor `new Promise((resolve, reject) => ...)` passa `resolve` como primeiro argumento e `reject` como segundo.',
  },
  {
    id: 'bug-includes-index',
    topic: 'arrays',
    difficulty: 'iniciante',
    mode: 'fix_code',
    title: 'CONFLITO #16: indexOf Checando Truthy em Vez de !== -1',
    description: 'Se o admin estiver no índice `0`, `if (admins.indexOf(id))` dá `false` porque `0` é falsy!',
    buggyCode: `function isAdmin(admins, id) {
  // BUG NA LINHA ABAIXO:
  return Boolean(admins.indexOf(id));
}`,
    options: [
      'return admins.includes(id);',
      'return admins.indexOf(id) === 0;',
      'return admins.find(id);',
      'return admins.has(id);',
    ],
    correctAnswer: 'return admins.includes(id);',
    acceptedAliases: [
      'return admins.includes(id);',
      'admins.includes(id)',
      'return admins.indexOf(id) !== -1;',
      'return admins.indexOf(id) >= 0;',
    ],
    explanation: '`.includes(id)` retorna diretamente um booleano (`true`/`false`), evitando o bug do índice `0` ser falsy.',
  },
  {
    id: 'bug-default-destructuring',
    topic: 'objetos',
    difficulty: 'intermediario',
    mode: 'fix_code',
    title: 'CONFLITO #17: Valor Padrão na Desestruturação Usou Dois-Pontos',
    description: 'Em desestruturação, `:` renomeia a variável! Para definir um valor padrão (`100`), use `=`:',
    buggyCode: `function readShield(config) {
  // BUG NA LINHA ABAIXO:
  const { shield: 100 } = config;
  return shield;
}`,
    options: [
      'const { shield = 100 } = config;',
      'const { shield == 100 } = config;',
      'const { shield ?? 100 } = config;',
      'const [ shield = 100 ] = config;',
    ],
    correctAnswer: 'const { shield = 100 } = config;',
    acceptedAliases: ['const { shield = 100 } = config;', '{ shield = 100 } = config'],
    explanation: 'Na desestruturação de objetos, `{ prop = padrao }` define o valor padrão caso `prop` seja `undefined`.',
  },
  {
    id: 'bug-slice-end',
    topic: 'arrays',
    difficulty: 'iniciante',
    mode: 'complete',
    title: 'CONFLITO #18: Top 3 do Ranking Sem Mutar a Lista',
    description: '`.splice(0, 3)` arranca os elementos e altera o array original! Use o método imutável que fatia os 3 primeiros:',
    buggyCode: `function getTopThree(players) {
  // BUG NA LINHA ABAIXO:
  return players.splice(0, 3);
}`,
    options: [
      'return players.slice(0, 3);',
      'return players.split(0, 3);',
      'return players.shift(3);',
      'return players.pop(3);',
    ],
    correctAnswer: 'return players.slice(0, 3);',
    acceptedAliases: ['return players.slice(0, 3);', 'players.slice(0, 3)'],
    explanation: '`.slice(inicio, fim)` retorna uma cópia superficial da fatia sem modificar o array original (ao contrário de `.splice()`).',
  },
  {
    id: 'bug-async-return-await-try',
    topic: 'async_await',
    difficulty: 'avancado',
    mode: 'fix_code',
    title: 'CONFLITO #19: Try/Catch Não Captura Promise Sem Await',
    description: 'Dentro de um bloco `try/catch`, retornar uma Promise sem `await` faz a rejeição escapar do `catch` local!',
    buggyCode: `async function safeFetch(url) {
  try {
    // BUG NA LINHA ABAIXO:
    return fetchJson(url);
  } catch (err) {
    return { ok: false };
  }
}`,
    options: [
      'return await fetchJson(url);',
      'return Promise.reject(url);',
      'throw fetchJson(url);',
      'return async fetchJson(url);',
    ],
    correctAnswer: 'return await fetchJson(url);',
    acceptedAliases: ['return await fetchJson(url);', 'await fetchJson(url)'],
    explanation: 'Dentro de `try { ... } catch`, usar `return await promise` garante que uma rejeição seja capturada pelo `catch` local.',
  },
  {
    id: 'bug-logical-and-precedence',
    topic: 'condicoes',
    difficulty: 'intermediario',
    mode: 'fix_code',
    title: 'CONFLITO #20: Precedência Entre && e || no Permissão de Acesso',
    description: '`&&` tem precedência maior que `||`! Envolva a condição de cargo entre parênteses para exigir `isActive`:',
    buggyCode: `function canDeploy(user) {
  // BUG: admin inativo consegue fazer deploy!
  return user.isAdmin || user.isLead && user.isActive;
}`,
    options: [
      'return (user.isAdmin || user.isLead) && user.isActive;',
      'return user.isAdmin && user.isLead || user.isActive;',
      'return !(user.isAdmin || user.isLead) && user.isActive;',
      'return user.isAdmin ?? user.isLead && user.isActive;',
    ],
    correctAnswer: 'return (user.isAdmin || user.isLead) && user.isActive;',
    acceptedAliases: [
      'return (user.isAdmin || user.isLead) && user.isActive;',
      'return user.isActive && (user.isAdmin || user.isLead);',
      '(user.isAdmin || user.isLead) && user.isActive',
    ],
    explanation: 'Como `&&` é avaliado antes de `||`, os parênteses em `(user.isAdmin || user.isLead) && user.isActive` são indispensáveis.',
  },
];

export function normalizeCode(input) {
  return String(input || '').trim().replace(/\s+/g, ' ');
}

/**
 * Normalização estrutural de tokens JS sem usar eval() para aceitar soluções equivalentes:
 * - Unifica aspas simples e duplas
 * - Remove ponto-e-vírgula opcional no final
 * - Normaliza parênteses opcionais em parâmetro único de arrow function: `(x) =>` -> `x =>`
 * - Normaliza `{ return expr; }` em arrow function para `expr`
 * - Normaliza espaços ao redor de operadores e pontuação
 */
export function canonicalizeJsCode(input) {
  let s = String(input || '').trim();
  if (!s) return '';

  // Unifica aspas simples em aspas duplas para comparação
  s = s.replace(/'([^'\\]*)'/g, '"$1"');

  // Remove ponto-e-vírgula final repetido
  s = s.replace(/;+\s*$/g, '');

  // Simplifica bloco de arrow function de linha única `=> { return expr; }` para `=> expr`
  s = s.replace(/=>\s*\{\s*return\s+([^;{}]+?)\s*;?\s*\}/g, '=> $1');

  // Normaliza espaços ao redor de pontuação e operadores compostos/simples
  s = s.replace(/\s+/g, ' ');
  s = s.replace(/\(\s*([a-zA-Z_$][\w$]*)\s*\)\s*=>/g, '$1 =>');
  s = s.replace(/\s*(\.\.\.|===|!==|=>|<=|>=|==|!=|\?\?|\?\.|&&|\|\||[(){}[\],;:+*\-/<>=?])\s*/g, '$1');

  return s.trim();
}

export function isEquivalentJsAnswer(candidate, challengeOrSnippet) {
  if (!challengeOrSnippet) return false;
  const rawCandidate = String(candidate || '');
  if (!rawCandidate.trim()) return false;

  const targets = [
    challengeOrSnippet.code,
    challengeOrSnippet.correctAnswer,
    ...(challengeOrSnippet.acceptedAliases || []),
  ].filter(Boolean);

  const normCand = normalizeCode(rawCandidate);
  const canonCand = canonicalizeJsCode(rawCandidate);

  return targets.some(
    (t) => normalizeCode(t) === normCand || (canonCand.length > 0 && canonicalizeJsCode(t) === canonCand)
  );
}
