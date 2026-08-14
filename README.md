# Atividade10

Mini ambiente de TDD para treinar funcoes de backend que recebem, validam e transformam JSON.

## Como rodar

```bash
npm test
```

Para rodar em modo observacao:

```bash
npm run test:watch
```

## Fluxo sugerido de TDD

1. Rode `npm test` e veja o primeiro teste falhar.
2. Abra `src/jsonBackend.js`.
3. Implemente somente o necessario para passar o teste atual.
4. Rode `npm test` de novo.
5. Repita ate todos os testes ficarem verdes.

## Onde implementar

As funcoes ficam em:

```text
src/jsonBackend.js
```

Os testes que definem o comportamento esperado ficam em:

```text
test/jsonBackend.test.js
```

## Exemplo resolvido: ok

A funcao `ok(data, status = 200)` ja esta pronta. Ela representa uma resposta comum de backend quando uma operacao deu certo.

Entrada:

```js
ok({ id: 1 });
```

Saida desejada:

```js
{
  status: 200,
  body: { id: 1 },
  error: null
}
```

## Exercicio 1: parseJsonPayload

Implemente `parseJsonPayload(payload)`.

Essa funcao simula o recebimento de um payload em uma API. Em backend, um JSON pode chegar como string ou como objeto ja convertido.

Caso 1: quando receber uma string JSON valida.

Entrada:

```js
parseJsonPayload('{"name":"Ana","age":29}');
```

Saida desejada:

```js
{
  ok: true,
  data: { name: "Ana", age: 29 },
  error: null
}
```

Caso 2: quando receber um objeto ja parseado.

Entrada:

```js
const payload = { id: 10, active: true };
parseJsonPayload(payload);
```

Saida desejada:

```js
{
  ok: true,
  data: payload,
  error: null
}
```

Importante: nesse caso, `data` deve apontar para o mesmo objeto recebido.

Caso 3: quando receber uma string JSON invalida.

Entrada:

```js
parseJsonPayload('{"name": "Ana"');
```

Saida desejada:

```js
{
  ok: false,
  data: null,
  error: "Payload JSON invalido"
}
```

O que treina:

- `JSON.parse`;
- `try/catch`;
- tratamento de erro sem quebrar a aplicacao;
- retorno padronizado de sucesso ou falha.

## Exercicio 2: normalizeUser

Implemente `normalizeUser(payload)`.

Essa funcao simula a limpeza de dados recebidos de uma API antes de salvar no banco ou devolver para outro servico.

Caso 1: usuario com campos sujos.

Entrada:

```js
normalizeUser({
  id: "42",
  name: "  Rafael Maciel  ",
  email: "  RAFAEL@EXEMPLO.COM ",
  roles: [" admin ", "USER", ""]
});
```

Saida desejada:

```js
{
  id: 42,
  name: "Rafael Maciel",
  email: "rafael@exemplo.com",
  roles: ["admin", "user"]
}
```

Regras:

- `id` deve virar numero;
- `name` deve perder espacos no comeco e no fim;
- `email` deve perder espacos e ficar em minusculo;
- cada item de `roles` deve perder espacos e ficar em minusculo;
- roles vazias devem ser removidas.

Caso 2: usuario sem `roles`.

Entrada:

```js
normalizeUser({
  id: 7,
  name: "Lucas",
  email: "lucas@exemplo.com"
});
```

Saida desejada para `roles`:

```js
[]
```

O que treina:

- conversao de tipos;
- `trim`;
- `toLowerCase`;
- `map`;
- `filter`;
- valor padrao quando um campo opcional nao vem no JSON.

## Exercicio 3: filterActiveUsers

Implemente `filterActiveUsers(users)`.

Essa funcao recebe uma lista de usuarios e deve retornar somente os usuarios ativos.

Entrada:

```js
filterActiveUsers([
  { id: 1, active: true },
  { id: 2, active: false },
  { id: 3, active: true },
  { id: 4 }
]);
```

Saida desejada:

```js
[
  { id: 1, active: true },
  { id: 3, active: true }
]
```

Regra:

- somente usuarios com `active === true` devem entrar na resposta;
- usuario sem campo `active` nao deve ser considerado ativo.

O que treina:

- `Array.prototype.filter`;
- comparacao estrita com `true`;
- cuidado com campos ausentes em objetos JSON.

## Exercicio 4: groupOrdersByCustomer

Implemente `groupOrdersByCustomer(orders)`.

Essa funcao recebe uma lista de pedidos e deve agrupar esses pedidos pelo `customerId`.

Entrada:

```js
groupOrdersByCustomer([
  { id: "o1", customerId: "c1", total: 50 },
  { id: "o2", customerId: "c2", total: 20 },
  { id: "o3", customerId: "c1", total: 30 }
]);
```

Saida desejada:

```js
{
  c1: [
    { id: "o1", customerId: "c1", total: 50 },
    { id: "o3", customerId: "c1", total: 30 }
  ],
  c2: [
    { id: "o2", customerId: "c2", total: 20 }
  ]
}
```

Regra:

- cada chave do objeto final deve ser um `customerId`;
- cada valor deve ser um array com os pedidos daquele cliente;
- a ordem dos pedidos deve ser preservada.

O que treina:

- agrupamento de arrays;
- `reduce`;
- criacao dinamica de chaves em objetos;
- transformacao de JSON de lista para JSON agrupado.

## Exercicio 5: summarizeOrders

Implemente `summarizeOrders(orders)`.

Essa funcao recebe uma lista de pedidos e deve retornar um resumo com quantidade, receita total e ticket medio.

Caso 1: lista com pedidos.

Entrada:

```js
summarizeOrders([
  { id: "o1", total: 100 },
  { id: "o2", total: 40 },
  { id: "o3", total: 10 }
]);
```

Saida desejada:

```js
{
  totalOrders: 3,
  totalRevenue: 150,
  averageTicket: 50
}
```

Caso 2: lista vazia.

Entrada:

```js
summarizeOrders([]);
```

Saida desejada:

```js
{
  totalOrders: 0,
  totalRevenue: 0,
  averageTicket: 0
}
```

Regras:

- `totalOrders` e a quantidade de pedidos;
- `totalRevenue` e a soma de todos os campos `total`;
- `averageTicket` e `totalRevenue / totalOrders`;
- se nao houver pedidos, o ticket medio deve ser `0`.

O que treina:

- soma com `reduce`;
- calculo de metricas;
- tratamento de array vazio;
- evitar divisao por zero.

## Exercicio 6: validateProductPayload

Implemente `validateProductPayload(payload)`.

Essa funcao simula uma validacao antes de cadastrar ou atualizar um produto.

Caso 1: produto valido.

Entrada:

```js
validateProductPayload({
  sku: "ABC-123",
  name: "Teclado",
  price: 199.9,
  stock: 12
});
```

Saida desejada:

```js
{
  valid: true,
  errors: []
}
```

Caso 2: produto invalido.

Entrada:

```js
validateProductPayload({
  sku: "",
  name: "  ",
  price: -10,
  stock: 1.5
});
```

Saida desejada:

```js
{
  valid: false,
  errors: [
    "sku e obrigatorio",
    "name e obrigatorio",
    "price deve ser maior que zero",
    "stock deve ser um numero inteiro"
  ]
}
```

Regras:

- `sku` e obrigatorio e nao pode ser string vazia;
- `name` e obrigatorio e nao pode ser apenas espacos;
- `price` deve ser maior que zero;
- `stock` deve ser um numero inteiro;
- a funcao deve retornar todos os erros encontrados, nao apenas o primeiro.

O que treina:

- validacao de payload;
- acumulacao de erros;
- `Number.isInteger`;
- verificacao de strings vazias;
- criacao de respostas de erro previsiveis.

## Exercicio 7: updateInventoryFromEvent

Implemente `updateInventoryFromEvent(inventory, eventPayload)`.

Essa funcao simula um backend recebendo eventos de estoque em JSON. Ela recebe o estoque atual e um evento, depois devolve o estoque atualizado.

Caso 1: evento `stock_added`.

Entrada:

```js
const inventory = { "ABC-123": 10 };
const eventPayload = '{"type":"stock_added","sku":"ABC-123","quantity":5}';

updateInventoryFromEvent(inventory, eventPayload);
```

Saida desejada:

```js
{
  "ABC-123": 15
}
```

Caso 2: evento `stock_removed`.

Entrada:

```js
const inventory = { "ABC-123": 10 };
const eventPayload = { type: "stock_removed", sku: "ABC-123", quantity: 3 };

updateInventoryFromEvent(inventory, eventPayload);
```

Saida desejada:

```js
{
  "ABC-123": 7
}
```

Caso 3: remocao maior que o estoque atual.

Entrada:

```js
const inventory = { "ABC-123": 2 };
const eventPayload = { type: "stock_removed", sku: "ABC-123", quantity: 5 };

updateInventoryFromEvent(inventory, eventPayload);
```

Saida desejada:

```js
{
  "ABC-123": 0
}
```

Regras:

- o evento pode chegar como string JSON ou como objeto;
- `stock_added` deve somar `quantity` ao estoque do `sku`;
- `stock_removed` deve subtrair `quantity` do estoque do `sku`;
- o estoque nao pode ficar abaixo de zero;
- a resposta deve ser um novo objeto com o estoque atualizado.

O que treina:

- reutilizacao de funcao, especialmente `parseJsonPayload`;
- leitura de eventos JSON;
- copia de objetos com spread;
- regra de negocio simples;
- protecao contra valores negativos.

## Estrutura

```text
Atividade10/
  src/
    jsonBackend.js
  test/
    jsonBackend.test.js
  package.json
```

Rafael Maciel Bertani
Lucas Figueiredo Ybarra