// Separate shopping cart integration module for puraperla.mk.
// Product URLs in products.js use OpenCart-style routes:
//   https://puraperla.mk/index.php?route=product/product&product_id=<ID>
//
// IMPORTANT:
// Live cart submission is intentionally disabled until this app is hosted
// on the same origin as puraperla.mk and the exact OpenCart endpoint,
// response format, and product options are verified against the live store.
//
// PRIVACY RULE:
// This module accepts ONLY productId and quantity pairs.
// Never pass questionnaire answers, skin profiles, or recommendation notes here.

const CART_CONFIG = {
  enabled: true,
  endpoint: '/index.php?route=checkout/cart/add',
  cartUrl: '/index.php?route=checkout/cart'
};

let cartSubmissionInFlight = false;

// Validate and keep only numeric productId and positive integer quantity.
function sanitizeCartItems(items) {
  if (!Array.isArray(items)) {
    return [];
  }
  return items
    .map((item) => ({
      productId: Number(item.productId),
      quantity: Math.floor(Number(item.quantity))
    }))
    .filter((item) =>
      Number.isInteger(item.productId) &&
      item.productId > 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
}

// Submit selected products (ID + quantity only) to the verified OpenCart endpoint.
// Skips any product IDs already added in this session so retries do not duplicate them.
async function addRoutineToCart(items, alreadyAddedIds) {
  const skipSet = new Set(Array.isArray(alreadyAddedIds) ? alreadyAddedIds : []);
  const cleanItems = sanitizeCartItems(items).filter((item) => !skipSet.has(item.productId));

  if (cleanItems.length === 0) {
    return {
      ok: skipSet.size > 0,
      status: skipSet.size > 0 ? 'success' : 'empty',
      addedIds: [],
      failedIds: [],
      cartUrl: CART_CONFIG.cartUrl,
      message: skipSet.size > 0
        ? 'Сите избрани производи се веќе додадени во кошничката на puraperla.mk.'
        : 'Нема избрани достапни производи за додавање во кошничка.'
    };
  }

  if (cartSubmissionInFlight) {
    return {
      ok: false,
      status: 'busy',
      addedIds: [],
      failedIds: [],
      message: 'Додавањето е веќе во тек. Ве молиме почекајте.'
    };
  }

  if (!CART_CONFIG.enabled) {
    return {
      ok: false,
      status: 'unconfigured',
      addedIds: [],
      failedIds: cleanItems.map((i) => i.productId),
      message:
        'Директното додавање во кошничката на puraperla.mk сè уште не е активирано во оваа самостојна верзија. ' +
        'Отворете го линкот кај секој производ за да го додадете директно на puraperla.mk.'
    };
  }

  cartSubmissionInFlight = true;
  const addedIds = [];
  const failedIds = [];

  try {
    for (const item of cleanItems) {
      const body = new URLSearchParams();
      body.append('product_id', String(item.productId));
      body.append('quantity', String(item.quantity));

      try {
        const response = await fetch(CART_CONFIG.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
          },
          credentials: 'same-origin',
          body: body.toString()
        });

        if (!response.ok) {
          failedIds.push(item.productId);
          continue;
        }

        const data = await response.json();
        if (data && data.error) {
          failedIds.push(item.productId);
          continue;
        }

        addedIds.push(item.productId);
      } catch (itemError) {
        failedIds.push(item.productId);
      }
    }

    if (failedIds.length > 0) {
      return {
        ok: false,
        status: 'partial_error',
        addedIds,
        failedIds,
        message: 'Некои производи не можеа да се додадат во кошничката на puraperla.mk.'
      };
    }

    return {
      ok: true,
      status: 'success',
      addedIds,
      failedIds: [],
      cartUrl: CART_CONFIG.cartUrl,
      message: 'Сите избрани производи се успешно додадени во кошничката на puraperla.mk.'
    };
  } finally {
    cartSubmissionInFlight = false;
  }
}

const PuraPerlaCart = {
  config: CART_CONFIG,
  sanitizeCartItems,
  addRoutineToCart
};

