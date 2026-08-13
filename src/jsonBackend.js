export function ok(data, status = 200) {
  return {
    status,
    body: data,
    error: null
  };
}

export function parseJsonPayload(payload) {
  // Se já for um objeto (ou não for string), retorna mantendo a referência
  if (typeof payload !== "string") {
    return {
      ok: true,
      data: payload,
      error: null
    };
  }

  try {
    const data = JSON.parse(payload);
    return {
      ok: true,
      data: data,
      error: null
    };
  } catch (error) {
    return {
      ok: false,
      data: null,
      error: "Payload JSON invalido"
    };
  }
}

export function normalizeUser(payload) {
  // TODO: retornar { id, name, email, roles } com strings tratadas.
  throw new Error("TODO: implemente normalizeUser");
}

export function filterActiveUsers(users) {
  // TODO: retornar apenas usuarios com active === true.
  throw new Error("TODO: implemente filterActiveUsers");
}

export function groupOrdersByCustomer(orders) {
  // TODO: agrupar pedidos em um objeto usando customerId como chave.
  throw new Error("TODO: implemente groupOrdersByCustomer");
}

export function summarizeOrders(orders) {
  // TODO: calcular totalOrders, totalRevenue e averageTicket.
  throw new Error("TODO: implemente summarizeOrders");
}

export function validateProductPayload(payload) {
  // TODO: retornar { valid: boolean, errors: string[] }.
  throw new Error("TODO: implemente validateProductPayload");
}

export function updateInventoryFromEvent(inventory, eventPayload) {
  // TODO: aplicar eventos "stock_added" e "stock_removed".
  throw new Error("TODO: implemente updateInventoryFromEvent");
}
