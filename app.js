// Pura Perla – Clean Skin Ritual Advisor
// Privacy: All answers, profiles, and quantities live in temporary JS memory only.
// Never store data in browser storage, cookies, URLs, or external services.

const PRICE_DISCLAIMER = 'Цената може да варира';
const MIN_QTY = 1;
const MAX_QTY = 10;

// In-memory consultation state (reset on refresh, close, or restart).
let state = createEmptyState();

// Build a fresh, empty consultation state object.
function createEmptyState() {
  return {
    currentIndex: 0,
    answers: {},
    stoppedEarly: false,
    routine: null,
    recommendedItems: []
  };
}

// Clear all consultation answers and selections from memory.
function clearConsultationState() {
  state = createEmptyState();
}

// Convert customer answers into the true/false flags defined in rules.js.
function getFlags(answers) {
  const safeAnswers = answers || {};
  const problems = Array.isArray(safeAnswers.problems) ? safeAnswers.problems : [];

  return {
    oily: safeAnswers.skinType === 'oily',
    dry: safeAnswers.skinType === 'dry',
    tight: safeAnswers.afterWash === 'tight' || safeAnswers.afterWash === 'partly-tight',
    sensitive: safeAnswers.sensitivity === 'often' || safeAnswers.sensitivity === 'very',
    pores: problems.includes('pores'),
    peeling: problems.includes('dry-peeling'),
    spots: problems.includes('pigment-spots') || problems.includes('acne-marks'),
    blackheads: Boolean(safeAnswers.blackheads) && safeAnswers.blackheads !== 'no',
    acneRed: safeAnswers.acne === 'red',
    acneWhiteOrNone: safeAnswers.acne === 'white' || safeAnswers.acne === 'none',
    anyAcne: problems.includes('acne') || (Boolean(safeAnswers.acne) && safeAnswers.acne !== 'none'),
    under14: safeAnswers.age === 'under-14',
    over20: Boolean(safeAnswers.age) && safeAnswers.age !== 'under-14' && safeAnswers.age !== '14-20',
    shortRoutine: safeAnswers.routineTime === '2-3-min',
    longRoutine: safeAnswers.routineTime === '10-min'
  };
}

// Return the matching routine set from ROUTINE_SETS, or BASIC_ROUTINE as fallback.
function getRoutine(answers) {
  const safeAnswers = answers || {};
  if (safeAnswers.skinType === 'normal') {
    return BASIC_ROUTINE;
  }

  const flags = getFlags(safeAnswers);
  const match = ROUTINE_SETS.find((set) => {
    const needsOk = set.needs.every((flag) => flags[flag] === true);
    const mustNotOk = set.mustNot.every((flag) => flags[flag] === false);
    return needsOk && mustNotOk;
  });

  return match || BASIC_ROUTINE;
}

// Format a numeric MKD price with dot thousands separator and no unneeded decimals.
function formatPriceMkd(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) {
    return '0 ден.';
  }
  const rounded = Math.round(numeric);
  const formatted = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formatted} ден.`;
}

// Single centralized price calculator using numeric product prices only.
function calculateRoutineTotals(items) {
  const lines = [];
  let total = 0;

  for (const item of items) {
    if (item.removed) {
      continue;
    }
    const unitPrice = Number(item.product.price);
    const qty = Math.min(MAX_QTY, Math.max(MIN_QTY, Math.floor(Number(item.quantity) || MIN_QTY)));
    const lineTotal = Number.isFinite(unitPrice) ? unitPrice * qty : 0;
    total += lineTotal;
    lines.push({
      id: item.product.id,
      name: item.product.name,
      quantity: qty,
      unitPrice,
      lineTotal
    });
  }

  return { lines, total };
}

// Create a price span with the mandatory disclaimer placed immediately next to it.
function createPriceElement(amount, sizeClass) {
  const wrapper = document.createElement('span');
  wrapper.className = 'price-inline';

  const priceSpan = document.createElement('span');
  priceSpan.className = sizeClass ? `price-amount ${sizeClass}` : 'price-amount';
  priceSpan.textContent = formatPriceMkd(amount);

  const sep = document.createElement('span');
  sep.className = 'price-separator';
  sep.textContent = '·';
  sep.setAttribute('aria-hidden', 'true');

  const disclaimer = document.createElement('span');
  disclaimer.className = 'price-disclaimer';
  disclaimer.textContent = PRICE_DISCLAIMER;

  wrapper.appendChild(priceSpan);
  wrapper.appendChild(sep);
  wrapper.appendChild(disclaimer);
  return wrapper;
}

// Assign each product to one routine group without inventing unsupported rules.
function getRoutinePlacement(product) {
  const id = product.id;
  if ([14, 15, 16, 17].includes(id)) {
    return {
      section: 'weekly',
      badge: 'Неделна нега',
      note: id === 16
        ? 'Во описот е наведено: еднаш до два пати неделно.'
        : 'Повремена нега (проверете го начинот на употреба на puraperla.mk).'
    };
  }
  if (id === 3) {
    return {
      section: 'morning',
      badge: 'Утринска нега',
      note: 'Во описот е наведено дека се нанесува наутро, пред хидратантна крема.'
    };
  }
  if (id === 39) {
    return {
      section: 'evening',
      badge: 'Вечерно чистење',
      note: 'Отстранувач на шминка и нечистотии со измивање со млака/топла вода.'
    };
  }
  if ([1, 2].includes(id)) {
    return {
      section: 'evening',
      badge: 'Серум за лице',
      note: 'Може да се вклучи во утринска и/или вечерна нега според упатството на puraperla.mk.'
    };
  }
  return {
    section: 'morning',
    badge: id === 4 ? 'Серум за лице' : 'Хидратантна нега',
    note: 'Може да се вклучи во утринска и/или вечерна нега според упатството на puraperla.mk.'
  };
}

// Build a short, factual reason strictly from the supplied product description.
function getProductReason(product) {
  const text = (product.description || '').trim();
  if (!text) {
    return 'Препорачано според правилата на консултацијата и каталогот на Pura Perla.';
  }
  const firstSentenceEnd = text.indexOf('.');
  if (firstSentenceEnd > 0 && firstSentenceEnd <= 165) {
    return text.slice(0, firstSentenceEnd + 1);
  }
  if (text.length <= 165) {
    return text;
  }
  return `${text.slice(0, 162).trim()}...`;
}

// Resolve a routine set to unique product cards plus any missing shop items.
function buildRoutineItems(routine) {
  const seenIds = new Set();
  const items = [];
  const missingLabels = [];

  for (const rawId of routine.products) {
    if (seenIds.has(rawId)) {
      continue;
    }
    seenIds.add(rawId);

    const product = PRODUCTS.find((p) => p.id === rawId);
    if (!product) {
      continue;
    }

      items.push({
        product,
        quantity: 1,
      removed: false
      });
    }

  if (Array.isArray(routine.missing)) {
      for (const label of routine.missing) {
        missingLabels.push(label);
      }
    }

    return { inStockItems: items, excludedLabels: missingLabels };
  }

  // Clear all child nodes from an element safely without innerHTML.
  function clearElement(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  }

  // Show exactly one main screen at a time.
  function showScreen(screenId) {
    const screens = ['welcome-screen', 'quiz-screen', 'loading-screen', 'result-screen'];
    for (const id of screens) {
      const el = document.getElementById(id);
      if (el) {
        el.hidden = id !== screenId;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Check whether the current question has a valid answer.
  function hasAnswer(question) {
    const val = state.answers[question.id];
    if (question.multiple) {
      return Array.isArray(val) && val.length > 0;
    }
    return typeof val === 'string' && val.length > 0;
  }

  // Render the current question, its options, progress bar, and button states.
  function renderQuestion() {
    const question = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;
    const currentNum = state.currentIndex + 1;

    document.getElementById('question-group').textContent = question.group;
    document.getElementById('progress-text').textContent = `Прашање ${currentNum} од ${total}`;

    const progressTrack = document.getElementById('progress-track');
    progressTrack.setAttribute('aria-valuemax', String(total));
    progressTrack.setAttribute('aria-valuenow', String(currentNum));
    document.getElementById('progress-fill').style.width = `${(currentNum / total) * 100}%`;

    const titleEl = document.getElementById('question-title');
    titleEl.textContent = question.text;

    const hintEl = document.getElementById('question-hint');
    if (question.multiple) {
      hintEl.textContent = 'Можете да изберете повеќе одговори.';
      hintEl.hidden = false;
    } else {
      hintEl.hidden = true;
    }

    hideValidation();

    const container = document.getElementById('options-container');
    clearElement(container);

    const currentValue = state.answers[question.id];

    for (const option of question.options) {
      const isSelected = question.multiple
        ? Array.isArray(currentValue) && currentValue.includes(option.value)
        : currentValue === option.value;

      const label = document.createElement('label');
      label.className = 'option-label';
      if (question.multiple) {
        label.classList.add('is-checkbox');
      }
      if (isSelected) {
        label.classList.add('is-selected');
      }

      const input = document.createElement('input');
      input.className = 'option-input';
      input.type = question.multiple ? 'checkbox' : 'radio';
      input.name = `q-${question.id}`;
      input.value = option.value;
      input.checked = isSelected;

      input.addEventListener('change', () => {
        handleOptionChange(question, option.value, input.checked);
      });

      const indicator = document.createElement('span');
      indicator.className = 'option-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      if (isSelected) {
        indicator.textContent = question.multiple ? '✓' : '•';
      }

      const text = document.createElement('span');
      text.className = 'option-text';
      text.textContent = option.label;

      label.appendChild(input);
      label.appendChild(indicator);
      label.appendChild(text);
      container.appendChild(label);
    }

    const backBtn = document.getElementById('back-btn');
    backBtn.disabled = state.currentIndex === 0;

    const nextBtn = document.getElementById('next-btn');
    nextBtn.textContent = currentNum === total ? 'Види препорака' : 'Продолжи';

    titleEl.focus({ preventScroll: true });
  }

  // Update in-memory answers when a customer selects or deselects an option.
  function handleOptionChange(question, value, checked) {
    if (question.multiple) {
      const existing = Array.isArray(state.answers[question.id])
        ? state.answers[question.id]
        : [];
      if (checked && !existing.includes(value)) {
        state.answers[question.id] = [...existing, value];
      } else if (!checked) {
        state.answers[question.id] = existing.filter((item) => item !== value);
      }
    } else {
      state.answers[question.id] = value;
    }

    hideValidation();
    updateOptionStyles(question);
  }

  // Refresh visual selected state without rebuilding the DOM (preserves keyboard focus).
  function updateOptionStyles(question) {
    const currentValue = state.answers[question.id];
    const labels = document.querySelectorAll('#options-container .option-label');

    labels.forEach((label) => {
      const input = label.querySelector('.option-input');
      const indicator = label.querySelector('.option-indicator');
      const isSelected = question.multiple
        ? Array.isArray(currentValue) && currentValue.includes(input.value)
        : currentValue === input.value;

      input.checked = isSelected;
      label.classList.toggle('is-selected', isSelected);
      indicator.textContent = isSelected ? (question.multiple ? '✓' : '•') : '';
    });
  }

  // Show validation error if the user tries to continue without picking an option.
  function showValidation(message) {
    const el = document.getElementById('validation-message');
    el.textContent = message;
    el.hidden = false;
  }

  // Hide the validation message.
  function hideValidation() {
    const el = document.getElementById('validation-message');
    el.textContent = '';
    el.hidden = true;
  }

  // Handle the Continue / Finish button, including early stop for normal skin.
  function handleNext() {
    const question = QUESTIONS[state.currentIndex];
    if (!hasAnswer(question)) {
      showValidation('Ве молиме изберете барем еден одговор за да продолжите.');
      return;
    }

    // Early stop required by SPEC.md when skin type is normal.
    if (question.id === 'skinType' && state.answers.skinType === 'normal') {
      state.stoppedEarly = true;
      finishConsultation();
      return;
    }

    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      state.stoppedEarly = false;
      finishConsultation();
    }
  }

  // Handle the Back button to let customers change previous answers.
  function handleBack() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  }

  // Run the recommendation engine and show a brief loading state before results.
  function finishConsultation() {
    showScreen('loading-screen');
    const routine = getRoutine(state.answers);
    const { inStockItems, excludedLabels } = buildRoutineItems(routine);

    state.routine = routine;
    state.recommendedItems = inStockItems;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delayMs = prefersReduced ? 0 : 280;

    window.setTimeout(() => {
      renderResults(excludedLabels);
      showScreen('result-screen');
    }, delayMs);
  }

  // Look up the human-readable Macedonian label for a question's answer.
  function getAnswerLabel(questionId) {
    const question = QUESTIONS.find((q) => q.id === questionId);
    const value = state.answers[questionId];
    if (!question || !value) {
      return '';
    }
    if (question.multiple && Array.isArray(value)) {
      return value
        .map((val) => {
          const opt = question.options.find((o) => o.value === val);
          return opt ? opt.label.replace(/\.$/, '') : val;
        })
        .join(', ');
    }
    const opt = question.options.find((o) => o.value === value);
    return opt ? opt.label.replace(/\.$/, '') : '';
  }

  // Render the temporary skincare profile summary based on customer answers.
  function renderProfileSummary() {
    const list = document.getElementById('profile-summary');
    clearElement(list);

    const fields = [
      { id: 'age', label: 'Возраст' },
      { id: 'skinType', label: 'Тип на кожа' },
      { id: 'sensitivity', label: 'Чувствителност' },
      { id: 'problems', label: 'Главни грижи' },
      { id: 'goal', label: 'Цел' },
      { id: 'routineTime', label: 'Време за нега' }
    ];

    for (const field of fields) {
      const answerText = getAnswerLabel(field.id);
      if (!answerText) {
        continue;
      }

      const item = document.createElement('div');
      item.className = 'profile-item';

      const dt = document.createElement('dt');
      dt.className = 'profile-label';
      dt.textContent = field.label;

      const dd = document.createElement('dd');
      dd.className = 'profile-value';
      dd.textContent = answerText;

      item.appendChild(dt);
      item.appendChild(dd);
      list.appendChild(item);
    }
  }

  // Create a single product card element with controls and mandatory price disclaimer.
  function createProductCard(item) {
    const product = item.product;
    const card = document.createElement('article');
    card.className = 'product-card';
    if (item.removed) {
      card.classList.add('is-removed');
    }

    // Image
    const imageWrap = document.createElement('div');
    imageWrap.className = 'product-image-wrap';
    if (product.image) {
      const img = document.createElement('img');
      img.className = 'product-image';
      img.src = product.image;
      img.alt = product.name;
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        clearElement(imageWrap);
        const fallback = document.createElement('div');
        fallback.className = 'product-image-fallback';
        fallback.textContent = product.name;
        imageWrap.appendChild(fallback);
      });
      imageWrap.appendChild(img);
    } else {
      const fallback = document.createElement('div');
      fallback.className = 'product-image-fallback';
      fallback.textContent = product.name;
      imageWrap.appendChild(fallback);
    }
    card.appendChild(imageWrap);

    // Body
    const body = document.createElement('div');
    body.className = 'product-body';

    const metaRow = document.createElement('div');
    metaRow.className = 'product-meta-row';

    const collection = document.createElement('span');
    collection.className = 'product-collection';
    collection.textContent = product.collection;
    metaRow.appendChild(collection);

    if (!product.inStock) {
      const oosBadge = document.createElement('span');
      oosBadge.className = 'product-badge product-badge-oos';
      oosBadge.textContent = 'Нема на залиха';
      metaRow.appendChild(oosBadge);
    }

    body.appendChild(metaRow);

    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;
    body.appendChild(name);

    if (product.size) {
      const size = document.createElement('p');
      size.className = 'product-size';
      size.textContent = product.size;
      body.appendChild(size);
    }

    const reason = document.createElement('p');
    reason.className = 'product-reason';
    reason.textContent = getProductReason(product);
    body.appendChild(reason);

    // Controls
    const controls = document.createElement('div');
    controls.className = 'product-controls';

    const qtyRemoveRow = document.createElement('div');
    qtyRemoveRow.className = 'qty-remove-row';

      if (product.inStock && !item.removed) {
        const qtyControl = document.createElement('div');
        qtyControl.className = 'qty-control';
        qtyControl.setAttribute('aria-label', `Количина за ${product.name}`);

        const minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.className = 'qty-btn';
        minusBtn.textContent = '−';
        minusBtn.disabled = item.quantity <= MIN_QTY;
        minusBtn.setAttribute('aria-label', `Намали количина за ${product.name}`);
        minusBtn.addEventListener('click', () => updateItemQuantity(product.id, item.quantity - 1));

        const qtyValue = document.createElement('span');
        qtyValue.className = 'qty-value';
        qtyValue.textContent = String(item.quantity);

        const plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'qty-btn';
        plusBtn.textContent = '+';
        plusBtn.disabled = item.quantity >= MAX_QTY;
        plusBtn.setAttribute('aria-label', `Зголеми количина за ${product.name}`);
        plusBtn.addEventListener('click', () => updateItemQuantity(product.id, item.quantity + 1));

        qtyControl.appendChild(minusBtn);
        qtyControl.appendChild(qtyValue);
        qtyControl.appendChild(plusBtn);
        qtyRemoveRow.appendChild(qtyControl);
      }

      if (product.inStock) {
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'remove-btn';
        toggleBtn.textContent = item.removed ? 'Врати во рутината' : 'Отстрани';
        toggleBtn.addEventListener('click', () => toggleItemRemoved(product.id));
        qtyRemoveRow.appendChild(toggleBtn);
      }

      controls.appendChild(qtyRemoveRow);

      const link = document.createElement('a');
      link.className = 'product-link';
      link.href = product.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Види на puraperla.mk →';
      controls.appendChild(link);

      body.appendChild(controls);
      card.appendChild(body);
      return card;
    }

      // Render all recommended products side by side in a single grid.
      function renderProductsList() {
        const container = document.getElementById('products-list');
        clearElement(container);

        for (const item of state.recommendedItems) {
          container.appendChild(createProductCard(item));
        }
      }

        // Render the routine summary list without prices (links go to puraperla.mk).
        function renderRoutineSummary() {
          const summaryList = document.getElementById('summary-items');
          const restoreBtn = document.getElementById('restore-removed-btn');
          const addToCartBtn = document.getElementById('add-to-cart-btn');

          clearElement(summaryList);

          const activeItems = state.recommendedItems.filter((item) => item.product.inStock && !item.removed);
          const hasRemoved = state.recommendedItems.some((item) => item.product.inStock && item.removed);
          restoreBtn.hidden = !hasRemoved;
          addToCartBtn.disabled = activeItems.length === 0;

              if (activeItems.length === 0) {
                const emptyRow = document.createElement('li');
                emptyRow.className = 'summary-row-empty';
                emptyRow.textContent = 'Сите производи се отстранети од прегледот. Вратете барем еден производ.';
                summaryList.appendChild(emptyRow);
              } else {
                for (const item of activeItems) {
                  const row = document.createElement('li');
                  row.className = 'summary-row';

                  const name = document.createElement('span');
                  name.className = 'summary-row-name';
                  name.textContent = `${item.product.name} × ${item.quantity}`;

                  const link = document.createElement('a');
                  link.className = 'product-link';
                  link.href = item.product.url;
                  link.target = '_blank';
                  link.rel = 'noopener noreferrer';
                  link.textContent = 'Види на puraperla.mk →';

            row.appendChild(name);
            row.appendChild(link);
            summaryList.appendChild(row);
          }
        }
      }

        // Render the full results screen.
        function renderResults(excludedLabels) {
          const introEl = document.getElementById('result-intro');
          const isBasic = state.routine && state.routine.id === 'basic';
          introEl.textContent = isBasic
            ? 'Врз основа на вашите одговори, ви ја препорачуваме основната рутина на Pura Perla.'
            : 'Врз основа на вашите одговори, избравме производи од каталогот на Pura Perla за вашата рутина.';

          const earlyStopEl = document.getElementById('early-stop-note');
          if (state.stoppedEarly) {
            earlyStopEl.textContent =
              'Бидејќи избравте нормален тип на кожа, прашалникот заврши порано и веднаш ви ја прикажуваме основната рутина.';
            earlyStopEl.hidden = false;
          } else {
            earlyStopEl.hidden = true;
          }

          const missingEl = document.getElementById('missing-products-note');
          if (Array.isArray(excludedLabels) && excludedLabels.length > 0) {
            missingEl.textContent =
              `Исклучени производи кои сè уште не се во продавницата: ${excludedLabels.join(', ')}.`;
            missingEl.hidden = false;
          } else {
            missingEl.hidden = true;
          }

        hideCartFeedback();
        renderProfileSummary();
        renderProductsList();
        renderRoutineSummary();
      }

      // Update quantity safely for one recommended product and refresh UI.
      function updateItemQuantity(productId, newQuantity) {
        const clamped = Math.min(MAX_QTY, Math.max(MIN_QTY, Math.floor(Number(newQuantity) || MIN_QTY)));
        const target = state.recommendedItems.find((item) => item.product.id === productId);
        if (!target) {
          return;
        }
        target.quantity = clamped;
        renderProductsList();
        renderRoutineSummary();
      }

      // Toggle whether a product is included or removed from the routine summary.
      function toggleItemRemoved(productId) {
        const target = state.recommendedItems.find((item) => item.product.id === productId);
        if (!target) {
          return;
        }
        target.removed = !target.removed;
        renderProductsList();
        renderRoutineSummary();
      }

      // Restore all removed products back into the routine.
      function restoreAllRemoved() {
        for (const item of state.recommendedItems) {
          item.removed = false;
        }
        renderProductsList();
        renderRoutineSummary();
      }

      // Display status feedback below the price summary for cart actions.
      function showCartFeedback(message, type) {
        const el = document.getElementById('cart-feedback');
        el.textContent = message;
        el.className = 'cart-feedback';
        if (type === 'success') {
          el.classList.add('is-success');
        } else if (type === 'error') {
          el.classList.add('is-error');
        }
        el.hidden = false;
      }

      // Hide cart status feedback.
      function hideCartFeedback() {
        const el = document.getElementById('cart-feedback');
        el.textContent = '';
        el.className = 'cart-feedback';
        el.hidden = true;
      }

      // Send ONLY product IDs and quantities to the separate cart module.
      async function handleAddToCart() {
        const btn = document.getElementById('add-to-cart-btn');
        const cartPayload = state.recommendedItems
          .filter((item) => !item.removed && item.product.inStock)
          .map((item) => ({
            productId: item.product.id,
            quantity: item.quantity
          }));

        btn.disabled = true;
        const result = await PuraPerlaCart.addRoutineToCart(cartPayload);
        btn.disabled = cartPayload.length === 0;

        if (result.ok) {
          showCartFeedback(result.message, 'success');
        } else if (result.status === 'unconfigured') {
          showCartFeedback(result.message, 'warning');
        } else {
          showCartFeedback(result.message, 'error');
        }
      }

      // Open the confirmation modal before clearing answers and restarting.
      function openRestartModal() {
        const modal = document.getElementById('confirm-modal');
        modal.hidden = false;
        document.getElementById('confirm-cancel-btn').focus();
      }

      // Close the restart confirmation modal.
      function closeRestartModal() {
        document.getElementById('confirm-modal').hidden = true;
      }

      // Clear all consultation state from memory and return to the first screen.
      function restartConsultation() {
        closeRestartModal();
        clearConsultationState();
        hideCartFeedback();
        showScreen('welcome-screen');
      }

      // Attach all UI event listeners once the DOM is ready.
      function initApp() {
        document.getElementById('start-btn').addEventListener('click', () => {
          clearConsultationState();
          renderQuestion();
          showScreen('quiz-screen');
        });

        document.getElementById('back-btn').addEventListener('click', handleBack);
        document.getElementById('next-btn').addEventListener('click', handleNext);
        document.getElementById('restore-removed-btn').addEventListener('click', restoreAllRemoved);
        document.getElementById('add-to-cart-btn').addEventListener('click', handleAddToCart);
        document.getElementById('restart-btn').addEventListener('click', openRestartModal);
        document.getElementById('confirm-cancel-btn').addEventListener('click', closeRestartModal);
        document.getElementById('confirm-restart-btn').addEventListener('click', restartConsultation);

        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && !document.getElementById('confirm-modal').hidden) {
            closeRestartModal();
          }
        });
      }

      document.addEventListener('DOMContentLoaded', initApp);

