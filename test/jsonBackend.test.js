import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  filterActiveUsers,
  groupOrdersByCustomer,
  normalizeUser,
  ok,
  parseJsonPayload,
  summarizeOrders,
  updateInventoryFromEvent,
  validateProductPayload
} from "../src/jsonBackend.js";

describe("exemplo resolvido: ok", () => {
  it("cria uma resposta padronizada de sucesso", () => {
    assert.deepEqual(ok({ id: 1 }), {
      status: 200,
      body: { id: 1 },
      error: null
    });
  });
});

describe("parseJsonPayload", () => {
  it("converte uma string JSON valida em objeto", () => {
    const result = parseJsonPayload('{"name":"Ana","age":29}');

    assert.deepEqual(result, {
      ok: true,
      data: { name: "Ana", age: 29 },
      error: null
    });
  });

  it("aceita objeto ja parseado sem modificar a referencia", () => {
    const payload = { id: 10, active: true };
    const result = parseJsonPayload(payload);

    assert.equal(result.ok, true);
    assert.equal(result.data, payload);
    assert.equal(result.error, null);
  });

  it("retorna erro amigavel para JSON invalido", () => {
    const result = parseJsonPayload('{"name": "Ana"');

    assert.deepEqual(result, {
      ok: false,
      data: null,
      error: "Payload JSON invalido"
    });
  });
});

describe("normalizeUser", () => {
  it("normaliza nome, email e roles recebidos de uma API", () => {
    const result = normalizeUser({
      id: "42",
      name: "  Rafael Maciel  ",
      email: "  RAFAEL@EXEMPLO.COM ",
      roles: [" admin ", "USER", ""]
    });

    assert.deepEqual(result, {
      id: 42,
      name: "Rafael Maciel",
      email: "rafael@exemplo.com",
      roles: ["admin", "user"]
    });
  });

  it("usa roles vazio quando o campo nao vem no payload", () => {
    const result = normalizeUser({
      id: 7,
      name: "Lucas",
      email: "lucas@exemplo.com"
    });

    assert.deepEqual(result.roles, []);
  });
});

describe("filterActiveUsers", () => {
  it("retorna somente usuarios ativos", () => {
    const users = [
      { id: 1, active: true },
      { id: 2, active: false },
      { id: 3, active: true },
      { id: 4 }
    ];

    assert.deepEqual(filterActiveUsers(users), [
      { id: 1, active: true },
      { id: 3, active: true }
    ]);
  });
});

describe("groupOrdersByCustomer", () => {
  it("agrupa pedidos pelo customerId", () => {
    const orders = [
      { id: "o1", customerId: "c1", total: 50 },
      { id: "o2", customerId: "c2", total: 20 },
      { id: "o3", customerId: "c1", total: 30 }
    ];

    assert.deepEqual(groupOrdersByCustomer(orders), {
      c1: [
        { id: "o1", customerId: "c1", total: 50 },
        { id: "o3", customerId: "c1", total: 30 }
      ],
      c2: [
        { id: "o2", customerId: "c2", total: 20 }
      ]
    });
  });
});

describe("summarizeOrders", () => {
  it("calcula quantidade, receita total e ticket medio", () => {
    const result = summarizeOrders([
      { id: "o1", total: 100 },
      { id: "o2", total: 40 },
      { id: "o3", total: 10 }
    ]);

    assert.deepEqual(result, {
      totalOrders: 3,
      totalRevenue: 150,
      averageTicket: 50
    });
  });

  it("retorna zeros quando nao ha pedidos", () => {
    assert.deepEqual(summarizeOrders([]), {
      totalOrders: 0,
      totalRevenue: 0,
      averageTicket: 0
    });
  });
});

describe("validateProductPayload", () => {
  it("aprova um produto valido", () => {
    const result = validateProductPayload({
      sku: "ABC-123",
      name: "Teclado",
      price: 199.9,
      stock: 12
    });

    assert.deepEqual(result, {
      valid: true,
      errors: []
    });
  });

  it("retorna todos os erros de validacao encontrados", () => {
    const result = validateProductPayload({
      sku: "",
      name: "  ",
      price: -10,
      stock: 1.5
    });

    assert.deepEqual(result, {
      valid: false,
      errors: [
        "sku e obrigatorio",
        "name e obrigatorio",
        "price deve ser maior que zero",
        "stock deve ser um numero inteiro"
      ]
    });
  });
});

describe("updateInventoryFromEvent", () => {
  it("soma estoque quando recebe evento stock_added", () => {
    const inventory = { "ABC-123": 10 };
    const eventPayload = '{"type":"stock_added","sku":"ABC-123","quantity":5}';

    assert.deepEqual(updateInventoryFromEvent(inventory, eventPayload), {
      "ABC-123": 15
    });
  });

  it("remove estoque quando recebe evento stock_removed", () => {
    const inventory = { "ABC-123": 10 };
    const eventPayload = { type: "stock_removed", sku: "ABC-123", quantity: 3 };

    assert.deepEqual(updateInventoryFromEvent(inventory, eventPayload), {
      "ABC-123": 7
    });
  });

  it("nao deixa o estoque ficar negativo", () => {
    const inventory = { "ABC-123": 2 };
    const eventPayload = { type: "stock_removed", sku: "ABC-123", quantity: 5 };

    assert.deepEqual(updateInventoryFromEvent(inventory, eventPayload), {
      "ABC-123": 0
    });
  });
});
