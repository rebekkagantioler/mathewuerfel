(() => {
  const ui = Object.fromEntries([
    'Back','Mode','Task','Instruction','Pool','PoolDots','Remaining','LeftDots','RightDots',
    'Left','Right','Undo','Form','Question','Answer','Check','Feedback','Next','Chain'
  ].map(key => [key, document.getElementById(`doublePractice${key}`)]));
  let exercise;

  function newExercise() {
    const profile = getProfile();
    if (!profile) return;
    const previous = exercise?.profileId === profile.id ? exercise : null;
    const halve = ui.Mode.value === 'half' || (ui.Mode.value === 'mixed' && previous?.halve === false);
    const previousBase = previous?.base;
    let base = randomInt(2, previousBase ? 9 : 10);
    if (previousBase && base >= previousBase) base++;
    exercise = {profileId:profile.id, halve, base, left:halve ? 0 : base, right:0, moves:[], solved:false};
    ui.Task.textContent = halve ? `Halbiere ${base * 2}.` : `Verdopple ${base}.`;
    ui.Instruction.textContent = halve
      ? 'Verteile alle Punkte aus dem Vorrat gerecht auf beide Schalen.'
      : 'Lege in Schale 2 genauso viele Punkte wie in Schale 1.';
    ui.Question.textContent = halve ? 'Wie viele Punkte sind in jeder Schale?' : 'Wie viele Punkte sind es zusammen?';
    ui.Left.classList.toggle('hidden', !halve);
    ui.Right.textContent = halve ? 'Punkt in Schale 2 legen' : 'Einen Punkt dazulegen';
    ui.Pool.classList.toggle('hidden', !halve);
    ui.Answer.value = '';
    ui.Answer.disabled = false;
    ui.Check.disabled = false;
    ui.Next.classList.add('hidden');
    feedback('');
    render();
  }

  function drawDots(container, count) {
    container.replaceChildren(...Array.from({length:count}, () => document.createElement('span')));
    container.setAttribute('role', 'img');
    container.setAttribute('aria-label', `${count} ${count === 1 ? 'Punkt' : 'Punkte'}`);
  }

  function render() {
    const {halve, base, left, right, moves, solved} = exercise;
    const remaining = base * 2 - left - right;
    drawDots(ui.LeftDots, left);
    drawDots(ui.RightDots, right);
    if (halve) {
      drawDots(ui.PoolDots, remaining);
      ui.Remaining.textContent = `${remaining} im Vorrat`;
    }
    ui.Left.disabled = solved || remaining === 0;
    ui.Right.disabled = solved || remaining === 0;
    ui.Undo.disabled = solved || moves.length === 0;
  }

  function feedback(message, result = '') {
    ui.Feedback.textContent = message;
    ui.Feedback.className = `feedback ${result}`;
  }

  function placeDot(side) {
    if (exercise.solved || exercise.left + exercise.right >= exercise.base * 2) return;
    exercise[side]++;
    exercise.moves.push(side);
    feedback('');
    render();
  }

  function checkAnswer(event) {
    event.preventDefault();
    if (!exercise || exercise.solved) return;
    const {halve, base, left, right} = exercise;
    if (halve && left + right !== base * 2) {
      feedback('Verteile zuerst alle Punkte aus dem Vorrat.', 'wrong');
      return;
    }
    if (left !== right) {
      feedback('Vergleiche die Schalen. In beiden sollen gleich viele Punkte sein.', 'wrong');
      return;
    }
    const answer = ui.Answer.value.trim();
    const total = base * 2;
    if (!/^\d+$/.test(answer) || Number(answer) !== (halve ? base : total)) {
      feedback(halve ? 'Zähle die Punkte in einer Schale.' : 'Zähle die Punkte aus beiden Schalen zusammen.', 'wrong');
      return;
    }
    exercise.solved = true;
    ui.Answer.disabled = true;
    ui.Check.disabled = true;
    ui.Next.classList.remove('hidden');
    feedback(halve ? `${total} : 2 = ${base}. Rückwärts: ${base} + ${base} = ${total}.`
      : `${base} + ${base} = ${base} × 2 = ${total}. Rückwärts: ${total} : 2 = ${base}.`, 'correct');
    render();
    ui.Next.focus();

    const profile = getProfile();
    if (!profile || profile.id !== exercise.profileId || teacherPreview) return;
    addAreaStars(profile, halve ? 'geteilt' : 'mal', 1);
    saveProfiles();
    renderProfileHeader();
    maybeShowLevelUp();
  }

  document.getElementById('gamesDoubleChainCard').addEventListener('click', () => {
    const profile = getProfile();
    if (!profile) return showProfileSelection();
    if (exercise?.profileId !== profile.id || teacherPreview) newExercise();
    showScreen('doublePractice');
  });
  ui.Back.addEventListener('click', () => showScreen('games'));
  ui.Mode.addEventListener('change', newExercise);
  ui.Left.addEventListener('click', () => placeDot('left'));
  ui.Right.addEventListener('click', () => placeDot('right'));
  ui.Undo.addEventListener('click', () => {
    if (exercise.solved || !exercise.moves.length) return;
    exercise[exercise.moves.pop()]--;
    feedback('');
    render();
  });
  ui.Form.addEventListener('submit', checkAnswer);
  ui.Next.addEventListener('click', () => {
    newExercise();
    ui.Task.focus();
  });
  ui.Chain.addEventListener('click', startDoubleChainGame);
})();
