function mountDoubleDice(container, {half, base}) {
  const hint = document.createElement('p');
  const pictures = document.createElement('div');
  const status = document.createElement('p');
  hint.textContent = half
    ? 'Die Hälfte ist eine von zwei gleich großen Gruppen. Tippe auf eine Gruppe, um sie einzukreisen.'
    : 'Verdoppeln heißt: dieselbe Menge dazulegen. Wähle das passende Würfelbild.';
  pictures.className = 'double-dice-pictures';
  status.className = 'double-dice-status';
  status.setAttribute('role', 'status');
  container.replaceChildren(hint, pictures, status);

  function makePicture(count, button = false) {
    const group = document.createElement(button ? 'button' : 'span');
    group.className = 'double-dice-picture';
    if (button) {
      group.type = 'button';
      group.setAttribute('aria-pressed', 'false');
    } else group.setAttribute('role', 'img');
    group.setAttribute('aria-label', `${count} Punkte im Würfelbild`);
    for (let remaining = count; remaining > 0; remaining -= 5) {
      const face = document.createElement('span');
      face.className = 'double-dice-face';
      face.setAttribute('aria-hidden', 'true');
      DICE5_PATTERNS[Math.min(5, remaining)].forEach(position => {
        const pip = document.createElement('i');
        pip.dataset.position = position;
        face.append(pip);
      });
      group.append(face);
    }
    return group;
  }

  let ready = false;
  function select(button) {
    container.querySelectorAll('button.double-dice-picture').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  }

  if (half) {
    for (const side of ['Linke','Rechte']) {
      const button = makePicture(base, true);
      button.setAttribute('aria-label', `${side} Gruppe mit ${base} Punkten einkreisen`);
      button.addEventListener('click', () => {
        select(button);
        ready = true;
        status.textContent = 'Eine Gruppe ist markiert. Wie viele Punkte hat sie?';
      });
      pictures.append(button);
    }
  } else {
    const matching = document.createElement('span');
    matching.className = 'double-dice-empty';
    matching.textContent = '?';
    pictures.append(makePicture(base), '+', matching);
    const choices = document.createElement('div');
    choices.className = 'double-dice-choices';
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', 'Passendes zweites Würfelbild wählen');
    pictures.after(choices);
    const other = base === 10 ? base - 2 : base + 1;
    const values = [base - 1, base, other];
    const shift = randomInt(0, values.length - 1);
    [...values.slice(shift), ...values.slice(0, shift)].forEach(count => {
      const button = makePicture(count, true);
      button.addEventListener('click', () => {
        select(button);
        ready = count === base;
        if (ready) {
          pictures.replaceChild(makePicture(base), matching);
          choices.querySelectorAll('button').forEach(choice => { choice.disabled = true; });
          status.textContent = 'Beide Bilder sind gleich. Wie viele Punkte sind es zusammen?';
        } else status.textContent = 'Schau auf die Anordnung der Punkte. Welches Bild sieht genau gleich aus?';
      });
      choices.append(button);
    });
  }
  return {
    isReady: () => ready,
    lock: () => container.querySelectorAll('button').forEach(button => {button.disabled = true;})
  };
}
