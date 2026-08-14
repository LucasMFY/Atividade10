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
  
  const id = payload.id? parseInt(payload.id, 10):null;
  const name = payload.name? payload.name.toLowerCase().trim().split(/\s+/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '):null;
  const email = payload.email? payload.email.trim().toLowerCase():null;
  const roles = payload.roles? [payload.roles[0].trim().toLowerCase(), payload.roles[1].trim().toLowerCase()]:[];

  return {
    ...(id !== null && { id }),
    ...(name !== null && { name }),
    ...(email !== null && { email }),
    ...(roles !== null && { roles }),
  };

}

export function filterActiveUsers(users) {
  return users.filter(user => user.active==true);
}

export function groupOrdersByCustomer(orders) {
  let result = {};
  for (const order of orders) {
    if(result[order.customerId]){
      result[order.customerId].push(order);
    }
    else{
      result[order.customerId] = [order];
    }
  }
  return result;
}

export function summarizeOrders(orders) {
  const total = orders.reduce( (total, order) => total+=order.total, 0 );
  return {
    totalOrders: orders.length,
    totalRevenue: total,
    averageTicket: orders.length!=0?total/orders.length:0
  };
}

export function validateProductPayload(product) {
  const errors = [];

  if (!product.sku) {
    errors.push("sku e obrigatorio");
  }

  if (!product.name || product.name.trim() === "") {
    errors.push("name e obrigatorio");
  }

  if (product.price <= 0) {
    errors.push("price deve ser maior que zero");
  }

  if (!Number.isInteger(product.stock)) {
    errors.push("stock deve ser um numero inteiro");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export function updateInventoryFromEvent(inventory, eventPayload) {
  const event = typeof eventPayload === "string"
    ? JSON.parse(eventPayload)
    : eventPayload;

  const { type, sku, quantity } = event;

  if (type === "stock_added") {
    inventory[sku] += quantity;
  }

  if (type === "stock_removed") {
    inventory[sku] = Math.max(0, inventory[sku] - quantity);
  }

  return inventory;
}