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
  enabled: false,
  endpoint: '/index.php?route=checkout/cart/add',
  cartUrl: 'https://puraperla.mk/index.php?route=checkout/cart'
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
async function addRoutineToCart(items) {
  const cleanItems = sanitizeCartItems(items);

  if (cleanItems.length === 0) {
    return {
      ok: false,
      status: 'empty',
      message: 'Нема избрани достапни производи за додавање во кошничка.'
    };
  }

  if (cartSubmissionInFlight) {
    return {
      ok: false,
      status: 'busy',
      message: 'Додавањето е веќе во тек. Ве молиме почекајте.'
    };
  }

  if (!CART_CONFIG.enabled) {
    return {
      ok: false,
      status: 'unconfigured',
      message:
        'Директното додавање во кошничката на puraperla.mk сè уште не е активирано во оваа самостојна верзија. ' +
        'Отворете го линкот кај секој производ за да го додадете директно на puraperla.mk.'
    };
  }

  cartSubmissionInFlight = true;
  const addedIds = [];

  try {
    for (const item of cleanItems) {
      const body = new URLSearchParams();
      body.append('product_id', String(item.productId));
      body.append('quantity', String(item.quantity));

      const response = await fetch(CART_CONFIG.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
        },
        credentials: 'same-origin',
        body: body.toString()
      });

      if (!response.ok) {
        return {
          ok: false,
          status: 'error',
          addedIds,
          message: 'Настана грешка при додавање на производ (ID ' + item.productId + '). Обидете се повторно.'
        };
      }

      const data = await response.json();
      if (data && data.error) {
        return {
          ok: false,
          status: 'error',
          addedIds,
          message: 'Производот (ID ' + item.productId + ') не можеше да се додаде во кошничка.'
        };
      }

      addedIds.push(item.productId);
    }

    return {
      ok: true,
      status: 'success',
      addedIds,
      cartUrl: CART_CONFIG.cartUrl,
      message: 'Сите избрани производи се успешно додадени во кошничката на puraperla.mk.'
    };
  } catch (error) {
    return {
      ok: false,
      status: 'network_error',
      addedIds,
      message: 'Не можеме да се поврземе со кошничката на puraperla.mk. Проверете ја врската или додадете ги производите преку нивните линкови.'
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

