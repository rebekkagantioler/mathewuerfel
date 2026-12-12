(() => {
  const maxEnergy = 8;
  const sleepDuration = 20_000;
  const reward = 3;
  const goods = [
    {id:'apple', name:'Apfel', icon:'🍎', price:3, food:25},
    {id:'snack', name:'Knusperfutter', icon:'🥣', price:6, food:50},
    {id:'rug', name:'Sternenteppich', icon:'✦', price:9},
    {id:'lamp', name:'Mondlampe', icon:'☾', price:12},
    {id:'blanket', name:'Patchworkdecke', icon:'▧', price:15}
  ];
  const ui = Object.fromEntries([
    'Back','Name','Coins','Bedroom','Rug','Lamp','Animal','Reaction','Mood','EnergyValue','Energy','Fullness',
    'Cleanliness','Feed','Wash','Sleep','CareFeedback','Play','Form','RoundProgress','Question',
    'Answer','GameFeedback','Shop'
  ].map(key => [key, document.getElementById(`petRoom${key}`)]));
  let shownProfile;
  let wakeTimer;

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
    ui.Bedroom.classList.toggle('is-sleeping', sleeping);
    ui.Bedroom.classList.toggle('has-blanket', Boolean(room.furniture.blanket));
    ui.Rug.classList.toggle('hidden', !room.furniture.rug);
    ui.Lamp.classList.toggle('hidden', !room.furniture.lamp);
    ui.Energy.value = room.energy;
    ui.EnergyValue.textContent = `${Math.round(room.energy / maxEnergy * 100)} %`;
    ui.Fullness.value = room.fullness;
    ui.Cleanliness.value = room.cleanliness;
    ui.Mood.textContent = sleeping ? `Schläft noch ${Math.ceil((room.wakeAt - now) / 1000)} s`
      : room.energy === 0 ? `${name} braucht Schlaf.` : room.fullness <= 25 ? `${name} hat Hunger.` : '';
    const foodCount = goods.filter(item => item.food).reduce((sum, item) => sum + (room.food[item.id] || 0), 0);
    ui.Feed.textContent = `Füttern (${foodCount})`;
    ui.Feed.disabled = sleeping || !foodCount || room.fullness === 100;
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
    name.textContent = `${item.icon} ${item.name}`;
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
    ui.Shop.append(row);
  }

  document.getElementById('openPetRoom').addEventListener('click', () => {
    const profile = getProfile();
    if (!profile) return showProfileSelection();
    shownProfile = profile.id;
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
  ui.Feed.addEventListener('click', () => changeRoom(room => {
    if (room.wakeAt || room.fullness === 100) return false;
    const food = goods.find(item => item.food && room.food[item.id] > 0);
    if (!food) return false;
    room.food[food.id]--;
    room.fullness = Math.min(100, room.fullness + food.food);
    ui.CareFeedback.textContent = `${ui.Name.textContent} hat gefressen.`;
    react(food.icon);
    return true;
  }));
  ui.Wash.addEventListener('click', () => changeRoom(room => {
    if (room.wakeAt || room.cleanliness === 100) return false;
    room.cleanliness = 100;
    ui.CareFeedback.textContent = `${ui.Name.textContent} ist wieder sauber.`;
    react('✦');
    return true;
  }));
  ui.Sleep.addEventListener('click', () => changeRoom(room => {
    if (room.wakeAt || room.energy === maxEnergy) return false;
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
      else ui.Sleep.focus();
    }
  });
})();
