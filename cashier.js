(() => {
  // Münzfotos: Deutsche Bundesbank, gemeinsame europäische Seiten.
  // Geldscheine: EZB, Europa-Serie, 72-dpi-Muster mit Lagarde-Unterschrift.
  const values = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
  const customers = ['Mia', 'Noah', 'Lina', 'Emil', 'Samira', 'Leo'];
  const shops = [
    {story:'holt beim Bäcker etwas fürs Frühstück', items:['Brot', 'Apfeltasche', 'Breze']},
    {story:'kauft am Marktstand für ein Picknick ein', items:['Äpfel', 'Karotten', 'Erdbeeren']},
    {story:'braucht für die Schule neue Schreibwaren', items:['Heft', 'Stifte', 'Radiergummi']},
    {story:'holt am Kiosk Proviant für einen Ausflug', items:['Saft', 'Nüsse', 'Kekse']},
    {story:'möchte etwas auf dem Balkon anpflanzen', items:['Basilikum', 'Blumensamen', 'Kresse']}
  ];
  const euros = new Intl.NumberFormat('de-DE', {style:'currency', currency:'EUR'});
  const amount = cents => euros.format(cents / 100);
  const denomination = cents => cents >= 100 ? `${cents / 100} €` : `${cents} ct`;
  const ui = Object.fromEntries([
    'Back','Story','Items','PriceForm','Price','PriceCheck','Change','PaymentTitle',
    'Payment','Due','Drawer','ChangeTotal','Tray','Hint','CheckChange','Feedback','Next','Skip'
  ].map(key => [key, document.getElementById(`cashier${key}`)]));
  let sale;

  function newSale() {
    const shopIndex = (sale?.shopIndex ?? randomInt(0, shops.length - 1)) + randomInt(1, shops.length - 1);
    const customerIndex = (sale?.customerIndex ?? randomInt(0, customers.length - 1)) + 1;
    const shop = shops[shopIndex % shops.length];
    const customer = customers[customerIndex % customers.length];
    const profile = getProfile();
    const level = getExerciseDifficulty(profile, 'cashier');
    const items = shop.items.slice(0, level === 3 ? 3 : 2).map((name, index) => {
      const centPart = level === 3 ? randomInt(1, 99) : level === 2 && index === 0 ? 50 : 0;
      return {name, price:randomInt(1, level === 1 ? 4 : 7) * 100 + centPart};
    });
    const total = items.reduce((sum, item) => sum + item.price, 0);
    const note = [500, 1000, 2000, 5000].find(value => value > total);
    const paid = level === 3 && randomInt(0, 1) === 1 ? note + randomInt(1, 3) * 50 : note;
    sale = {
      shopIndex:shopIndex % shops.length, customerIndex:customerIndex % customers.length,
      profileId:profile.id, settingsVersion:profile.exerciseDifficulty?.updatedAt, preview:teacherPreview,
      level, total, paid, step:'price', change:new Map(), failed:false, helped:false
    };

    ui.Story.textContent = `${customer} ${shop.story}.`;
    ui.Items.replaceChildren(...items.map(({name, price}) => {
      const row = document.createElement('li');
      const cost = document.createElement('strong');
      cost.textContent = amount(price);
      row.append(name, cost);
      return row;
    }));
    ui.PriceForm.classList.remove('hidden');
    ui.Price.value = '';
    ui.Price.disabled = false;
    ui.PriceCheck.disabled = false;
    ui.Change.classList.add('hidden');
    ui.Next.classList.add('hidden');
    ui.Skip.classList.add('hidden');
    setFeedback('');
  }

  function moneyPiece(value, action, count = 1) {
    const piece = document.createElement(action ? 'button' : 'span');
    const label = denomination(value);
    const image = document.createElement('img');
    image.src = `assets/money/${value}.jpg`;
    image.alt = '';
    piece.className = `cashier-piece ${value >= 500 ? 'cashier-note' : 'cashier-coin'}`;
    piece.append(image, count > 1 ? `${count} × ${label}` : label);
    if (action) {
      piece.type = 'button';
      piece.dataset.value = value;
      piece.setAttribute('aria-label', action === 'add' ? `${label} herauslegen` : `${label} zurücklegen, ${count} ausgewählt`);
      piece.addEventListener('click', () => moveMoney(value, action));
    }
    return piece;
  }

  function showPayment() {
    const pieces = [];
    let remaining = sale.paid;
    for (const value of values) {
      while (remaining >= value) {
        const item = document.createElement('li');
        item.append(moneyPiece(value));
        pieces.push(item);
        remaining -= value;
      }
    }
    ui.Payment.replaceChildren(...pieces);
    ui.PaymentTitle.textContent = `${customers[sale.customerIndex]} gibt dir dieses Geld.`;
    ui.Due.textContent = `Der Einkauf kostet ${amount(sale.total)}. Wie viel gibst du zurück?`;
    ui.Drawer.replaceChildren(...values.filter(value => value >= [0, 100, 50, 1][sale.level]).map(value => moneyPiece(value, 'add')));
    ui.Hint.disabled = false;
    ui.CheckChange.disabled = false;
    renderChange();
    ui.Change.classList.remove('hidden');
  }

  function renderChange() {
    const selected = [...sale.change];
    const total = selected.reduce((sum, [value, count]) => sum + value * count, 0);
    ui.ChangeTotal.textContent = amount(total);
    ui.Tray.replaceChildren(...selected.map(([value, count]) => moneyPiece(value, 'remove', count)));
    return total;
  }

  function moveMoney(value, action) {
    if (sale.step !== 'change') return;
    const count = (sale.change.get(value) || 0) + (action === 'add' ? 1 : -1);
    if (count > 0) sale.change.set(value, count);
    else sale.change.delete(value);
    renderChange();
    setFeedback('');
    if (action === 'remove') {
      (ui.Tray.querySelector(`[data-value="${value}"]`) || ui.Drawer.querySelector(`[data-value="${value}"]`))?.focus();
    }
  }

  function setFeedback(message, result = '') {
    ui.Feedback.textContent = message;
    ui.Feedback.className = `feedback ${result}`;
  }

  function checkPrice(event) {
    event.preventDefault();
    if (sale?.step !== 'price') return;
    const parts = /^(\d{1,4})(?:[,.](\d{1,2}))?$/.exec(ui.Price.value.trim());
    if (!parts) {
      setFeedback('Gib den Betrag in Euro ein, zum Beispiel 3 oder 3,50.', 'wrong');
      return;
    }
    const cents = Number(parts[1]) * 100 + Number((parts[2] || '').padEnd(2, '0'));
    if (cents !== sale.total) {
      markWrong();
      setFeedback('Zähle alle Preise auf dem Zettel zusammen und prüfe deinen Betrag.', 'wrong');
      return;
    }
    sale.step = 'change';
    ui.Price.disabled = true;
    ui.PriceCheck.disabled = true;
    showPayment();
    setFeedback('');
    ui.PaymentTitle.focus();
  }

  function checkChange() {
    if (sale?.step !== 'change') return;
    const selected = renderChange();
    const expected = sale.paid - sale.total;
    if (selected !== expected) {
      markWrong();
      setFeedback(selected < expected ? 'Es fehlt noch etwas Wechselgeld.' : 'Das ist zu viel Wechselgeld. Lege etwas zurück.', 'wrong');
      return;
    }
    sale.step = 'done';
    ui.Hint.disabled = true;
    ui.CheckChange.disabled = true;
    [ui.Drawer, ui.Tray].forEach(group => group.querySelectorAll('button').forEach(button => {button.disabled = true}));
    setFeedback(`Richtig! ${amount(sale.paid)} − ${amount(sale.total)} = ${amount(expected)}.`, 'correct');
    ui.Next.classList.remove('hidden');
    ui.Skip.classList.add('hidden');
    ui.Next.focus();

    const profile = getProfile();
    if (!profile || profile.id !== sale.profileId || teacherPreview) return;
    recordExerciseResult(profile, 'cashier', sale.level, sale.failed ? false : sale.helped ? null : true);
    addAreaStars(profile, 'plus', 1);
    addAreaStars(profile, 'minus', 1);
    saveProfiles();
    renderProfileHeader();
    maybeShowLevelUp();
  }

  document.getElementById('storyCashier').addEventListener('click', () => {
    const profile = getProfile();
    if (!profile) return showProfileSelection();
    if (sale?.profileId !== profile.id || sale.settingsVersion !== profile.exerciseDifficulty?.updatedAt || sale.preview !== teacherPreview) newSale();
    showScreen('cashier');
  });
  ui.Back.addEventListener('click', openStoryMenu);
  function markWrong() {
    sale.failed = true;
    ui.Skip.classList.remove('hidden');
  }
  ui.Skip.addEventListener('click', () => {
    if (!sale?.failed || sale.step === 'done') return;
    const profile = getProfile();
    if (profile?.id === sale.profileId && recordExerciseResult(profile, 'cashier', sale.level, false)) saveProfiles();
    newSale();
    ui.Price.focus();
  });
  ui.PriceForm.addEventListener('submit', checkPrice);
  ui.Hint.addEventListener('click', () => {
    sale.helped = true;
    setFeedback(`Du hast ${amount(sale.paid)} bekommen. Wie viel fehlt von ${amount(sale.total)} bis zu diesem Betrag?`);
  });
  ui.CheckChange.addEventListener('click', checkChange);
  ui.Next.addEventListener('click', () => {
    if (sale?.step !== 'done') return;
    newSale();
    ui.Price.focus();
  });
})();
