document.querySelectorAll('[data-number-pad]').forEach(pad => {
  const input = document.getElementById(pad.dataset.numberPad);
  const decimal = pad.hasAttribute('data-decimal');

  function enterKey(key) {
    if (input.disabled) return;
    if (key === 'Backspace') input.value = input.value.slice(0, -1);
    else if (input.value.length < input.maxLength && (key !== ',' || !input.value.includes(','))) {
      input.value += key === ',' && !input.value ? '0,' : key;
    }
  }

  for (const key of ['1','2','3','4','5','6','7','8','9','0',...(decimal ? [','] : []),'Backspace']) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.key = key;
    button.textContent = key === 'Backspace' ? '⌫' : key;
    if (key === 'Backspace') {
      button.classList.add('math-key-wide');
      button.setAttribute('aria-label', 'Letzte Ziffer löschen');
    }
    button.addEventListener('click', () => enterKey(key));
    pad.append(button);
  }

  input.form.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || input.disabled) return;
    const key = decimal && event.key === '.' ? ',' : event.key;
    if (/^\d$/.test(key) || key === 'Backspace' || (decimal && key === ',')) {
      event.preventDefault();
      enterKey(key);
    } else if (event.key === 'Enter' && event.target === input) {
      event.preventDefault();
      input.form.requestSubmit();
    }
  });
});
