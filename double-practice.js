(() => {
  const ui = Object.fromEntries([
    'Back','Mode','Task','Dice','Form','Question','Answer','Check','Feedback','Next','Chain'
  ].map(key => [key, document.getElementById(`doublePractice${key}`)]));
  let exercise;

  function newExercise() {
    const profile = getProfile();
    if (!profile) return;
    const mode = ui.Mode.value;
    const previous = exercise?.profileId === profile.id && exercise.mode === mode ? exercise : null;
    const halve = mode === 'half' || (mode === 'mixed' && previous?.halve === false);
    let base = 2;
    if (previous && mode === 'mixed' && halve) base = previous.base;
    else if (previous && previous.base < 10) base = previous.base + 1;
    const dice = mountDoubleDice(ui.Dice, {half:halve, base});
    exercise = {profileId:profile.id, mode, halve, base, dice, solved:false};
    ui.Task.textContent = halve ? `Halbiere ${base * 2}.` : `Verdopple ${base}.`;
    ui.Question.textContent = halve ? 'Wie viele Punkte sind eingekreist?' : 'Wie viele Punkte sind es zusammen?';
    ui.Answer.value = '';
    ui.Answer.disabled = false;
    ui.Check.disabled = false;
    ui.Next.classList.add('hidden');
    feedback('');
  }

  function feedback(message, result = '') {
    ui.Feedback.textContent = message;
    ui.Feedback.className = `feedback ${result}`;
  }

  function checkAnswer(event) {
    event.preventDefault();
    if (!exercise || exercise.solved) return;
    const {halve, base, dice} = exercise;
    if (!dice.isReady()) {
      feedback(halve ? 'Kreise zuerst eine Gruppe ein.' : 'Wähle zuerst das passende zweite Würfelbild.', 'wrong');
      return;
    }
    const answer = ui.Answer.value.trim();
    const total = base * 2;
    if (!/^\d+$/.test(answer) || Number(answer) !== (halve ? base : total)) {
      feedback(halve ? 'Schau auf die Punkte im eingekreisten Würfelbild.' : 'Zähle die Punkte aus beiden Schalen zusammen.', 'wrong');
      return;
    }
    exercise.solved = true;
    ui.Answer.disabled = true;
    ui.Check.disabled = true;
    ui.Next.classList.remove('hidden');
    const equation = halve ? `${total} : 2 = ${base}. Rückwärts: ${base} + ${base} = ${total}.`
      : `${base} + ${base} = ${base} × 2 = ${total}. Rückwärts: ${total} : 2 = ${base}.`;
    const pattern = !halve && exercise.mode === 'mixed' && base >= 3
      ? ` Von ${base - 1} auf ${base} kommt in jedes Bild ein Punkt dazu. Das Doppelte wächst von ${total - 2} auf ${total}.` : '';
    feedback(equation + pattern, 'correct');
    dice.lock();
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
  ui.Form.addEventListener('submit', checkAnswer);
  ui.Next.addEventListener('click', () => {
    newExercise();
    ui.Task.focus();
  });
  ui.Chain.addEventListener('click', startDoubleChainGame);
})();
