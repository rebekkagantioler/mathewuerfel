(() => {
  const ui = Object.fromEntries([
    'Back','MenuBack','Task','Dice','Form','Question','Answer','Check','Feedback','Chain'
  ].map(key => [key, document.getElementById(`doublePractice${key}`)]));
  let exercise;
  let mode;
  let nextTimer;

  function newExercise() {
    const profile = getProfile();
    if (!profile) return;
    const previous = exercise?.profileId === profile.id && exercise.mode === mode ? exercise : null;
    const halve = mode === 'half' || (mode === 'mixed' && previous?.halve === false);
    let base = 2;
    if (previous && mode === 'mixed' && halve) base = previous.base;
    else if (previous && previous.base < 25) base = previous.base + 1;
    const dice = mountDoubleDice(ui.Dice, {half:halve, base});
    exercise = {profileId:profile.id, mode, halve, base, dice, solved:false};
    ui.Task.textContent = halve ? `Halbiere ${base * 2}.` : `Verdopple ${base}.`;
    ui.Question.textContent = halve ? 'Wie viele Punkte sind eingekreist?' : 'Wie viele Punkte sind es zusammen?';
    ui.Answer.value = '';
    ui.Answer.disabled = false;
    ui.Check.disabled = false;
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
      feedback(halve ? 'Kreise zuerst eine Gruppe ein.' : 'Kreise zuerst beide Würfelbilder zusammen ein.', 'wrong');
      return;
    }
    const answer = ui.Answer.value.trim();
    const total = base * 2;
    if (!/^\d+$/.test(answer) || Number(answer) !== (halve ? base : total)) {
      feedback(halve ? 'Schau auf die Punkte im eingekreisten Würfelbild.' : 'Zähle die Punkte aus beiden Würfelbildern zusammen.', 'wrong');
      return;
    }
    exercise.solved = true;
    ui.Answer.disabled = true;
    ui.Check.disabled = true;
    const equation = halve ? `${total} : 2 = ${base}. Rückwärts: ${base} + ${base} = ${total}.`
      : `${base} + ${base} = ${base} × 2 = ${total}. Rückwärts: ${total} : 2 = ${base}.`;
    const pattern = !halve && exercise.mode === 'mixed' && base >= 3
      ? ` Von ${base - 1} auf ${base} kommt in jedes Bild ein Punkt dazu. Das Doppelte wächst von ${total - 2} auf ${total}.` : '';
    feedback(equation + pattern, 'correct');
    dice.lock();
    const finished=exercise;
    nextTimer=window.setTimeout(()=>{
      if(exercise===finished&&!screens.doublePractice.classList.contains('hidden')){
        newExercise();
        ui.Task.focus();
      }
    },1800);

    const profile = getProfile();
    if (!profile || profile.id !== exercise.profileId || teacherPreview) return;
    addAreaStars(profile, halve ? 'geteilt' : 'mal', 1);
    saveProfiles();
    renderProfileHeader();
    maybeShowLevelUp();
  }

  function chooseMode(){
    window.clearTimeout(nextTimer);
    showScreen('doublePracticeStart');
  }
  document.getElementById('gamesDoubleChainCard').addEventListener('click',chooseMode);
  ui.MenuBack.addEventListener('click',()=>showScreen('games'));
  ui.Back.addEventListener('click',chooseMode);
  document.querySelectorAll('[data-double-mode]').forEach(button=>button.addEventListener('click',()=>{
    mode=button.dataset.doubleMode;
    exercise=null;
    newExercise();
    showScreen('doublePractice');
    ui.Task.focus();
  }));
  ui.Form.addEventListener('submit',checkAnswer);
  ui.Chain.addEventListener('click', startDoubleChainGame);
})();
