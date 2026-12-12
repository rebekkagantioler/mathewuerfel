(() => {
  const maxEnergy = 8;
  const sleepDuration = 20_000;
  const reward = 3;
  const goods = [
    {id:'apple', name:'Apfel', icon:'🍎', price:3, food:25},
    {id:'pear', name:'Birne', icon:'🍐', price:3, food:25},
    {id:'carrot', name:'Karotte', icon:'🥕', price:4, food:30},
    {id:'berries', name:'Erdbeeren', icon:'🍓', price:4, food:35},
    {id:'pumpkin', name:'Kürbis', icon:'🎃', price:5, food:40},
    {id:'snack', name:'Knusperfutter', icon:'🥣', price:6, food:50},
    {id:'rug', name:'Sternenteppich', icon:'✦', price:9},
    {id:'lamp', name:'Mondlampe', icon:'☾', price:12},
    {id:'blanket', name:'Patchworkdecke', icon:'▧', price:15}
  ];
  const ui = Object.fromEntries([
    'Back','Name','Coins','Bedroom','Rug','Lamp','Animal','Reaction','Mood','EnergyValue','Energy','Fullness',
    'Cleanliness','Feed','Wash','Sleep','CareFeedback','Play','Form','RoundProgress','Question',
    'Answer','GameFeedback','Shop','FoodShop','FurnitureShop','ShowBedroom','ShowDining',
    'BedroomActions','Pantry','PantryMessage','FoodList','BowlFood'
  ].map(key => [key, document.getElementById(`petRoom${key}`)]));
  let shownProfile;
  let wakeTimer;
  let dining = false;
  let selectedFoodId = null;

  function roomFor(profile) {
    return profile.petRoom ||= {
      coins:0, energy:maxEnergy, fullness:55, cleanliness:100,
      food:{apple:1}, furniture:{}, wakeAt:0, round:null
    };
  }

  function makeRound() {
    const factor = randomInt(2, 5);
    const multiplier = randomInt(2, 10);
    const isPlus = randomInt(0, 1) === 1;
    const a = randomInt(8, 20);
    const b = randomInt(2, 8);
    const half = randomInt(2, 10);
    const double = randomInt(2, 10);
    const tasks = [
      {question:`${factor} × ${multiplier} = ?`, answer:factor * multiplier},
      isPlus ? {question:`${a} + ${b} = ?`, answer:a + b} : {question:`${a} − ${b} = ?`, answer:a - b},
      {question:`Was ist die Hälfte von ${half * 2}?`, answer:half},
      {question:`Was ist das Doppelte von ${double}?`, answer:double * 2}
    ];
    for (let index = tasks.length - 1; index > 0; index--) {
      const other = randomInt(0, index);
      [tasks[index], tasks[other]] = [tasks[other], tasks[index]];
    }
    return {tasks, index:0};
  }

  function currentProfile() {
    const profile = getProfile();
    return profile?.id === shownProfile && !screens.petRoom.classList.contains('hidden') ? profile : null;
  }

  function render(profile) {
    const room = roomFor(profile);
    const pet = equippedReward(COMPANIONS, 'companion', 'cat');
    const animal = pet.id === 'none' ? COMPANIONS.find(item => item.id === 'cat') : pet;
    const name = animal.name.split(',')[0];
    const now = Date.now();
    window.clearTimeout(wakeTimer);
    if (room.wakeAt && now >= room.wakeAt) {
      room.wakeAt = 0;
      room.energy = maxEnergy;
      saveProfiles(profile);
      ui.CareFeedback.textContent = `${name} ist wach und ausgeruht.`;
    }
    const sleeping = room.wakeAt > now;
    if (sleeping) {
      wakeTimer = window.setTimeout(() => {
        if (currentProfile() === profile) render(profile);
      }, Math.min(1000, room.wakeAt - now));
    }
    ui.Name.textContent = name;
    ui.Coins.value = room.coins;
    ui.Animal.dataset.pet = animal.id;
    ui.Bedroom.classList.toggle('is-dining', dining);
    ui.Bedroom.classList.toggle('is-sleeping', sleeping);
    ui.ShowBedroom.setAttribute('aria-pressed', String(!dining));
    ui.ShowDining.setAttribute('aria-pressed', String(dining));
    ui.BedroomActions.classList.toggle('hidden', dining);
    ui.Pantry.classList.toggle('hidden', !dining);
    ui.Bedroom.classList.toggle('has-blanket', Boolean(room.furniture.blanket));
    ui.Rug.classList.toggle('hidden', !room.furniture.rug);
    ui.Lamp.classList.toggle('hidden', !room.furniture.lamp);
    ui.Energy.value = room.energy;
    ui.EnergyValue.textContent = `${Math.round(room.energy / maxEnergy * 100)} %`;
    ui.Fullness.value = room.fullness;
    ui.Cleanliness.value = room.cleanliness;
    ui.Mood.textContent = sleeping ? `Schläft noch ${Math.ceil((room.wakeAt - now) / 1000)} s`
      : room.energy === 0 ? `${name} braucht Schlaf.` : room.fullness <= 25 ? `${name} hat Hunger.` : '';
    if (dining) renderPantry(room, sleeping, name);
    ui.Wash.disabled = sleeping || room.cleanliness === 100;
    ui.Sleep.disabled = sleeping || room.energy === maxEnergy;
    const canPlay = !sleeping && room.energy > 0;
    const round = room.round;
    ui.Play.classList.toggle('hidden', Boolean(round) || !canPlay);
    ui.Form.classList.toggle('hidden', !round || !canPlay);
    if (round && canPlay) {
      ui.RoundProgress.textContent = `Aufgabe ${round.index + 1} von ${round.tasks.length}`;
      ui.Question.textContent = round.tasks[round.index].question;
    }
    renderShop(room);
  }

  function renderPantry(room, sleeping, name) {
    if (!room.food[selectedFoodId]) selectedFoodId = null;
    let hasFood = false;
    for (const button of ui.FoodList.querySelectorAll('button')) {
      const item = goods.find(good => good.id === button.dataset.food);
      const count = room.food[item.id] || 0;
      hasFood ||= count > 0;
      button.disabled = count === 0;
      button.setAttribute('aria-pressed', String(selectedFoodId === item.id));
      button.setAttribute('aria-label', `${item.name}, ${count} im Vorrat`);
      button.querySelector('small').textContent = `${count} im Vorrat`;
    }
    const selected = goods.find(item => item.id === selectedFoodId);
    ui.BowlFood.dataset.foodArt = sleeping ? '' : selected?.id || '';
    ui.PantryMessage.textContent = sleeping ? `${name} schläft gerade.`
      : room.fullness === 100 ? `${name} ist satt.`
      : hasFood ? 'Wähle etwas für den Napf.' : 'Der Vorrat ist leer. Im Tierladen kannst du Futter kaufen.';
    ui.Feed.textContent = selected ? `Füttern · ${selected.name}` : 'Füttern';
    ui.Feed.disabled = sleeping || room.fullness === 100 || !selected;
  }

  function showRoom(showDining) {
    const profile = currentProfile();
    if (!profile || dining === showDining) return;
    dining = showDining;
    ui.Animal.classList.remove('is-reacting');
    ui.CareFeedback.textContent = '';
    render(profile);
  }

  function react(symbol) {
    ui.Reaction.textContent = symbol;
    ui.Animal.classList.remove('is-reacting');
    void ui.Animal.offsetWidth;
    ui.Animal.classList.add('is-reacting');
  }

  function renderShop(room) {
    for (const button of ui.Shop.querySelectorAll('button')) {
      const item = goods.find(good => good.id === button.dataset.item);
      const owned = !item.food && room.furniture[item.id];
      button.disabled = Boolean(owned) || room.coins < item.price;
      button.textContent = owned ? 'Im Zimmer' : `Kaufen · ${item.price}`;
      button.setAttribute('aria-label', owned ? `${item.name} ist im Zimmer` : `${item.name} für ${item.price} Münzen kaufen`);
    }
  }

  function changeRoom(change) {
    const profile = currentProfile();
    if (!profile) return;
    if (!change(roomFor(profile))) return;
    saveProfiles(profile);
    render(profile);
    return true;
  }

  for (const item of goods) {
    const row = document.createElement('li');
    const name = document.createElement('strong');
    const button = document.createElement('button');
    if (item.food) {
      const icon = document.createElement('span');
      icon.className = 'pet-food-art';
      icon.dataset.foodArt = item.id;
      icon.setAttribute('aria-hidden', 'true');
      name.append(icon, item.name);
    } else {
      name.textContent = `${item.icon} ${item.name}`;
    }
    button.type = 'button';
    button.className = 'secondary-button';
    button.dataset.item = item.id;
    button.addEventListener('click', () => changeRoom(room => {
      if (room.coins < item.price || (!item.food && room.furniture[item.id])) return false;
      room.coins -= item.price;
      if (item.food) room.food[item.id] = (room.food[item.id] || 0) + 1;
      else room.furniture[item.id] = true;
      ui.CareFeedback.textContent = item.food ? `${item.name} ist jetzt im Futtervorrat.` : `${item.name} ist jetzt im Schlafzimmer.`;
      return true;
    }));
    row.append(name, button);
    (item.food ? ui.FoodShop : ui.FurnitureShop).append(row);

    if (item.food) {
      const choice = document.createElement('button');
      const icon = document.createElement('span');
      const label = document.createElement('strong');
      const quantity = document.createElement('small');
      icon.className = 'pet-food-art';
      icon.dataset.foodArt = item.id;
      icon.setAttribute('aria-hidden', 'true');
      label.textContent = item.name;
      choice.type = 'button';
      choice.dataset.food = item.id;
      choice.append(icon, label, quantity);
      choice.addEventListener('click', () => {
        const profile = currentProfile();
        if (!profile || !dining || !roomFor(profile).food[item.id]) return;
        selectedFoodId = item.id;
        ui.CareFeedback.textContent = '';
        render(profile);
      });
      ui.FoodList.append(choice);
    }
  }

  document.getElementById('openPetRoom').addEventListener('click', () => {
    const profile = getProfile();
    if (!profile) return showProfileSelection();
    shownProfile = profile.id;
    dining = false;
    selectedFoodId = null;
    ui.Animal.classList.remove('is-reacting');
    ui.CareFeedback.textContent = '';
    ui.GameFeedback.textContent = '';
    ui.Answer.value = '';
    showScreen('petRoom');
    render(profile);
  });
  ui.Back.addEventListener('click', () => {
    window.clearTimeout(wakeTimer);
    showScreen('activities');
  });
  ui.ShowBedroom.addEventListener('click', () => showRoom(false));
  ui.ShowDining.addEventListener('click', () => showRoom(true));
  ui.Feed.addEventListener('click', () => changeRoom(room => {
    if (!dining || room.wakeAt || room.fullness === 100) return false;
    const food = goods.find(item => item.id === selectedFoodId && item.food);
    if (!food || !room.food[food.id]) return false;
    room.food[food.id]--;
    room.fullness = Math.min(100, room.fullness + food.food);
    ui.CareFeedback.textContent = `${ui.Name.textContent} hat ${food.name} gefressen.`;
    react(food.icon);
    return true;
  }));
  ui.Wash.addEventListener('click', () => changeRoom(room => {
    if (dining || room.wakeAt || room.cleanliness === 100) return false;
    room.cleanliness = 100;
    ui.CareFeedback.textContent = `${ui.Name.textContent} ist wieder sauber.`;
    react('✦');
    return true;
  }));
  ui.Sleep.addEventListener('click', () => changeRoom(room => {
    if (dining || room.wakeAt || room.energy === maxEnergy) return false;
    room.wakeAt = Date.now() + sleepDuration;
    ui.CareFeedback.textContent = `${ui.Name.textContent} liegt jetzt im Bett.`;
    return true;
  }));
  ui.Play.addEventListener('click', () => {
    changeRoom(room => {
      if (room.round || room.wakeAt || room.energy <= 0) return false;
      room.round = makeRound();
      ui.GameFeedback.textContent = '';
      return true;
    });
    if (!ui.Form.classList.contains('hidden')) ui.Answer.focus();
  });
  ui.Form.addEventListener('submit', event => {
    event.preventDefault();
    const answered = changeRoom(room => {
      if (!room.round || room.wakeAt || room.energy <= 0) return false;
      const task = room.round.tasks[room.round.index];
      const answer = ui.Answer.value.trim();
      if (!/^\d+$/.test(answer) || Number(answer) !== task.answer) {
        ui.GameFeedback.textContent = answer ? 'Versuch es noch einmal.' : 'Gib deine Lösung ein.';
        return false;
      }
      room.coins += reward;
      react('♥');
      room.energy--;
      room.fullness = Math.max(0, room.fullness - 6);
      room.cleanliness = Math.max(0, room.cleanliness - 5);
      room.round.index++;
      const finished = room.round.index === room.round.tasks.length;
      if (finished) room.round = null;
      ui.Answer.value = '';
      ui.GameFeedback.textContent = finished ? `Runde geschafft! Insgesamt ${4 * reward} Münzen verdient.` : `Richtig! +${reward} Münzen.`;
      return true;
    });
    if (answered) {
      if (!ui.Form.classList.contains('hidden')) ui.Answer.focus();
      else if (!ui.Play.classList.contains('hidden')) ui.Play.focus();
      else (dining ? ui.ShowBedroom : ui.Sleep).focus();
    }
  });
})();
