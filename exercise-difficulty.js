function getExerciseDifficulty(profile, activity) {
  const fixed = profile?.exerciseDifficulty?.[activity];
  if ([1, 2, 3].includes(fixed)) return fixed;
  const level = profile?.exercisePractice?.[activity]?.level;
  return [2, 3].includes(level) ? level : 1;
}

// Look at blocks of three completed or skipped tasks. A hint without an
// incorrect answer is neutral; extra attempts on one task count only once.
function recordExerciseResult(profile, activity, level, result) {
  if (!profile || teacherPreview || profile.exerciseDifficulty?.[activity]) return false;
  const currentLevel = getExerciseDifficulty(profile, activity);
  if (level !== currentLevel) return false;
  profile.exercisePractice ||= {};
  const before = profile.exercisePractice[activity];
  const recent = [...(before?.recent || []), result].slice(-3);
  if (recent.length < 3) {
    profile.exercisePractice[activity] = {level, recent};
    return true;
  }
  if (recent.every(result => result === true)) level = Math.min(3, level + 1);
  if (recent.every(result => result === false)) level = Math.max(1, level - 1);
  profile.exercisePractice[activity] = {level, recent:[]};
  return true;
}

function renderExerciseDifficultySettings(profile) {
  document.querySelectorAll('[data-exercise-difficulty]').forEach(select => {
    select.value = String(profile.exerciseDifficulty?.[select.dataset.exerciseDifficulty] || 0);
    select.disabled = teacherPreview;
  });
  document.getElementById('saveExerciseDifficulty').disabled = teacherPreview;
  document.getElementById('exerciseDifficultyMessage').textContent = '';
}

document.getElementById('saveExerciseDifficulty').addEventListener('click', async event => {
  const profile = getTeacherProfile();
  if (!profile || teacherPreview) return;
  const button = event.currentTarget;
  const message = document.getElementById('exerciseDifficultyMessage');
  const local = teacherOnlineProfiles ? profiles.find(item => item.cloudId === profile.cloudId) : profile;
  const settings = {updatedAt:Math.max(Date.now(), (profile.exerciseDifficulty?.updatedAt || 0) + 1, (local?.exerciseDifficulty?.updatedAt || 0) + 1)};
  document.querySelectorAll('[data-exercise-difficulty]').forEach(select => {
    settings[select.dataset.exerciseDifficulty] = Number(select.value);
  });

  if (teacherOnlineProfiles) {
    button.disabled = true;
    try {
      if (await saveOnlineTeacherChanges(profile, {exerciseDifficulty:settings}, message) && local) {
        local.exerciseDifficulty = settings;
        saveProfiles(null);
      }
    } finally { button.disabled = false; }
    return;
  }

  profile.exerciseDifficulty = settings;
  saveProfiles(profile);
  message.textContent = 'Gespeichert.';
});
