(() => {
  const ui = Object.fromEntries([
    'Back','Story','Measure','Board','Count','Form','Answer','Check','Hint','Feedback','Next','Skip'
  ].map(key => [key, document.getElementById(`tiles${key}`)]));
  const jobs = [
    'Mia möchte den Küchenboden neu fliesen.',
    'Emil hilft beim Fliesen im Vereinsheim.',
    'Samira plant einen neuen Boden für den Werkraum.',
    'Noah möchte die Waschküche neu fliesen.'
  ];
  let task;

  function newFloor() {
    const profile = getProfile();
    const level = getExerciseDifficulty(profile, 'tiles');
    const mode = ['', 'lay', 'rectangle', 'corner'][level];
    const laying = mode === 'lay';
    const corner = mode === 'corner';
    const width = randomInt(corner ? 4 : 2, laying ? 5 : 8);
    const height = randomInt(corner ? 4 : 2, laying ? 4 : 7);
    const cutWidth = corner ? randomInt(1, width - 2) : 0;
    const cutHeight = corner ? randomInt(1, height - 2) : 0;
    const job = ((task?.job ?? randomInt(0, jobs.length - 1)) + 1) % jobs.length;
    task = {
      profileId:profile.id, settingsVersion:profile.exerciseDifficulty?.updatedAt, preview:teacherPreview,
      job, level, mode, width, height, cutWidth, cutHeight,
      area:width * height - cutWidth * cutHeight, laid:0, solved:false, failed:false, helped:false
    };
    ui.Story.textContent = jobs[job];
    const sides = `Der Grundriss ist ${width} m breit und ${height} m lang.`;
    ui.Measure.textContent = corner
      ? `${sides} Rechts oben fehlt eine Ecke, ${cutWidth} m breit und ${cutHeight} m lang.`
      : laying ? `${sides} Jede Fliese bedeckt 1 m². Tippe auf die Felder, um den Boden zu belegen.` : sides;
    ui.Board.style.setProperty('--tile-columns', width);
    ui.Board.style.setProperty('--tile-rows', height);
    ui.Board.classList.remove('tiles-split');
    ui.Board.replaceChildren();
    ui.Board.setAttribute('role', laying ? 'group' : 'img');
    ui.Board.setAttribute('aria-label', laying ? 'Felder zum Fliesenlegen' : ui.Measure.textContent);
    if (laying) {
      for (let row = 1; row <= height; row++) {
        for (let column = 1; column <= width; column++) {
          const tile = document.createElement('button');
          tile.type = 'button';
          tile.className = 'tiles-cell';
          tile.setAttribute('aria-label', `Reihe ${row}, Spalte ${column}`);
          tile.setAttribute('aria-pressed', 'false');
          tile.addEventListener('click', () => toggleTile(tile));
          ui.Board.append(tile);
        }
      }
    } else {
      addFloorPart(1, width - cutWidth, 1, height);
      if (corner) addFloorPart(width - cutWidth + 1, cutWidth, cutHeight + 1, height - cutHeight);
    }
    ui.Count.classList.toggle('hidden', !laying);
    if (laying) updateCount();
    ui.Answer.value = '';
    ui.Answer.disabled = false;
    ui.Check.disabled = false;
    ui.Hint.disabled = false;
    ui.Next.classList.add('hidden');
    ui.Skip.classList.add('hidden');
    feedback('');
  }

  function addFloorPart(column, width, row, height) {
    const part = document.createElement('span');
    part.style.gridColumn = `${column} / span ${width}`;
    part.style.gridRow = `${row} / span ${height}`;
    part.className = 'tiles-floor-part';
    ui.Board.append(part);
  }

  function toggleTile(tile) {
    if (task.solved) return;
    const laid = tile.getAttribute('aria-pressed') === 'true';
    tile.setAttribute('aria-pressed', String(!laid));
    task.laid += laid ? -1 : 1;
    updateCount();
  }

  function updateCount() {
    ui.Count.textContent = `${task.laid} Fliesen gelegt`;
  }

  function feedback(message, result = '') {
    ui.Feedback.textContent = message;
    ui.Feedback.className = `feedback ${result}`;
  }

  function checkArea(event) {
    event.preventDefault();
    if (!task || task.solved) return;
    const {mode, width, height, cutWidth, cutHeight, area} = task;
    if (mode === 'lay' && task.laid !== area) {
      feedback('Belege alle Felder mit Fliesen.', 'wrong');
      return;
    }
    const answer = ui.Answer.value.trim();
    if (!/^\d+$/.test(answer)) {
      feedback('Gib die Fläche in Quadratmetern als Zahl ein.', 'wrong');
      return;
    }
    if (Number(answer) !== area) {
      task.failed = true;
      ui.Skip.classList.remove('hidden');
      feedback('Prüfe, wie viele Quadratmeter der Boden bedeckt.', 'wrong');
      return;
    }
    task.solved = true;
    ui.Answer.disabled = true;
    ui.Check.disabled = true;
    ui.Hint.disabled = true;
    ui.Board.querySelectorAll('button').forEach(tile => {tile.disabled = true});
    const calculation = mode === 'corner'
      ? `(${width - cutWidth} × ${height}) + (${cutWidth} × ${height - cutHeight})` : `${width} × ${height}`;
    feedback(`${calculation} = ${area}. Der Boden ist ${area} m² groß.`, 'correct');
    ui.Next.classList.remove('hidden');
    ui.Skip.classList.add('hidden');
    ui.Next.focus();

    const profile = getProfile();
    if (!profile || profile.id !== task.profileId || teacherPreview) return;
    recordExerciseResult(profile, 'tiles', task.level, task.failed ? false : task.helped ? null : true);
    addAreaStars(profile, 'mal', 1);
    saveProfiles();
    renderProfileHeader();
    maybeShowLevelUp();
  }

  document.getElementById('storyTiles').addEventListener('click', () => {
    const profile = getProfile();
    if (!profile) return showProfileSelection();
    if (task?.profileId !== profile.id || task.settingsVersion !== profile.exerciseDifficulty?.updatedAt || task.preview !== teacherPreview) newFloor();
    showScreen('tiles');
  });
  ui.Back.addEventListener('click', openStoryMenu);
  ui.Skip.addEventListener('click', () => {
    if (!task?.failed || task.solved) return;
    const profile = getProfile();
    if (profile?.id === task.profileId && recordExerciseResult(profile, 'tiles', task.level, false)) saveProfiles();
    newFloor();
    ui.Story.focus();
  });
  ui.Form.addEventListener('submit', checkArea);
  ui.Next.addEventListener('click', () => {
    newFloor();
    ui.Story.focus();
  });
  ui.Hint.addEventListener('click', () => {
    task.helped = true;
    const {mode, width, height, cutWidth, cutHeight} = task;
    if (mode === 'corner') {
      ui.Board.classList.add('tiles-split');
      feedback(`Berechne die beiden Rechtecke. Links sind es ${width - cutWidth} m × ${height} m, rechts ${cutWidth} m × ${height - cutHeight} m. Addiere die beiden Flächen.`);
      return;
    }
    feedback(`Stell dir ${height} Reihen mit je ${width} Quadratmetern vor. Wie viele Quadratmeter sind es zusammen?`);
  });
})();
