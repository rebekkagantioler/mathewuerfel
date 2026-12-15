(() => {
  const ui=Object.fromEntries(['MenuBack','Back','Title','Task','Picture','Board','Form','Label','Before','After','Answer','Check','Feedback']
    .map(key=>[key,document.getElementById(`numberLinks${key}`)]));
  const names={ten:'Verliebte Zahlen',inverse:'Plus und Minus gehören zusammen',times:'Von Plus zu Mal'};
  let round;
  let nextTimer;

  function newTask(){
    const {mode}=round;
    let task;
    if(mode==='times'){
      let groups,each;
      do{
        groups=randomInt(2,5);
        each=randomInt(2,10);
      }while(round.task?.groups===groups&&round.task?.each===each);
      task={groups,each,answers:[groups,each]};
    }else{
      if(!round.queue.length){
        round.queue=shuffled(Array.from({length:9},(_,index)=>index+1));
        if(round.queue[0]===round.task?.given)round.queue.push(round.queue.shift());
      }
      const given=round.queue.shift();
      const whole=mode==='ten'?10:randomInt(Math.max(8,given+1),20);
      const missing=whole-given;
      task={given,whole,answers:mode==='ten'?[missing]:[missing,missing]};
    }
    round.task={...task,step:0,solved:false};
    feedback('');
    render();
  }

  function makeLinkHouse(count,title,description){
    const house=document.createElement('div');
    const roof=document.createElement('strong');
    const dice=makeDiceBoard(count,{compact:true});
    dice.querySelectorAll('.filled').forEach(spot=>spot.replaceChildren(makePlaceToken(3)));
    house.className='number-link-house';
    house.setAttribute('role','img');
    house.setAttribute('aria-label',description);
    roof.textContent=title;
    dice.setAttribute('aria-hidden','true');
    house.append(roof,dice);
    return house;
  }

  function renderPicture(task){
    ui.Board.replaceChildren();
    ui.Picture.querySelector('summary').textContent=round.mode==='ten'?'Würfelhaus':'Würfelhäuser als Bildhilfe';
    if(round.mode==='times'){
      for(let group=0;group<task.groups;group++){
        ui.Board.append(makeLinkHouse(task.each,`Gruppe ${group+1}`,`Gruppe ${group+1} mit ${task.each} Punkten. Sie gehört zu einem Summanden.`));
      }
      return;
    }
    if(round.mode==='inverse'){
      const adding=task.step===0;
      const house=makeLinkHouse(task.whole,adding?`Ergänze bis ${task.whole}`:`Nimm ${task.given} weg`,
        adding?`${task.given} Punkte sind da. Ergänze auf ${task.whole}.`:`Von ${task.whole} Punkten werden ${task.given} weggenommen.`);
      const points=[...house.querySelectorAll('.filled')];
      points.forEach((point,index)=>{
        if(adding&&index>=task.given){
          point.classList.remove('filled');
          point.classList.add('number-link-missing');
          point.textContent='';
        }else if(!adding&&index<task.given){
          point.classList.remove('filled');
          point.classList.add('number-link-taken');
          point.textContent='×';
        }
      });
      ui.Board.append(house);
      return;
    }
    const house=document.createElement('div');
    house.className='number-links-ten-house';
    house.setAttribute('role','img');
    house.setAttribute('aria-label',`Einerhaus mit ${task.given} grünen und ${task.whole-task.given} freien Plätzen`);
    const roof=document.createElement('strong');
    roof.textContent='E';
    const dice=makeDiceBoard(task.whole,{icon:''});
    [...dice.children].forEach((floor,index)=>{
      const count=index===0?Math.max(0,task.given-5):Math.min(5,task.given);
      [...floor.children].forEach((dot,spot)=>{
        dot.classList.toggle('filled',DICE5_PATTERNS[count].includes(spot));
      });
    });
    house.append(roof,dice);
    ui.Board.append(house);
  }

  function render(){
    const {mode,task}=round;
    ui.Title.textContent=names[mode];
    ui.Answer.value='';
    ui.Answer.disabled=false;
    ui.Check.disabled=false;
    if(mode==='times'){
      ui.Task.textContent=Array(task.groups).fill(task.each).join(' + ');
      ui.Label.textContent=task.step===0?'Wie viele gleiche Gruppen sind es?':'Wie viele Punkte sind in jeder Gruppe?';
      ui.Before.textContent=task.step===0?'':`${task.groups} ×`;
      ui.After.textContent=task.step===0?'× □':'';
    }else{
      ui.Task.textContent=mode==='ten'?`Was fehlt von ${task.given} bis 10?`:'Finde die Zahl, die in beide Lücken passt.';
      ui.Label.textContent=task.step===0?'Fehlende Zahl':'Jetzt die Umkehraufgabe';
      ui.Before.textContent=task.step===0?`${task.given} +`:`${task.whole} − ${task.given} =`;
      ui.After.textContent=task.step===0?`= ${task.whole}`:'';
    }
    renderPicture(task);
  }

  function feedback(text,kind=''){
    ui.Feedback.textContent=text;
    ui.Feedback.className=`feedback ${kind}`;
  }

  function openMenu(){
    window.clearTimeout(nextTimer);
    showScreen('numberLinksMenu');
  }
  document.getElementById('openNumberLinks').addEventListener('click',openMenu);
  ui.MenuBack.addEventListener('click',()=>showScreen('activities'));
  ui.Back.addEventListener('click',openMenu);
  document.querySelectorAll('[data-number-links]').forEach(button=>button.addEventListener('click',()=>{
    const profile=getProfile();
    if(!profile)return showProfileSelection();
    round={mode:button.dataset.numberLinks,profileId:profile.id,queue:[],task:null};
    ui.Picture.open=true;
    showScreen('numberLinks');
    newTask();
    ui.Task.focus();
  }));

  ui.Form.addEventListener('submit',event=>{
    event.preventDefault();
    const profile=getProfile();
    if(!round||profile?.id!==round.profileId||round.task.solved)return;
    const {mode,task}=round;
    const answer=ui.Answer.value;
    if(!answer||Number(answer)!==task.answers[task.step]){
      feedback(!answer?'Gib eine Zahl ein.':mode==='times'?'Schau auf die Anzahl der Gruppen und die Punkte in jeder Gruppe.':mode==='inverse'&&task.step===1?'Schau, wie viele Punkte nach dem Wegnehmen übrig bleiben.':'Prüfe, wie viele Felder noch frei sind.','wrong');
      return;
    }
    task.step++;
    if(task.step<task.answers.length){
      render();
      feedback('Richtig! Ergänze jetzt die zweite Lücke.','correct');
      return;
    }

    task.solved=true;
    ui.Answer.disabled=true;
    ui.Check.disabled=true;
    const missing=task.answers[0];
    const equation=mode==='times'
      ? `${Array(task.groups).fill(task.each).join(' + ')} = ${task.groups} × ${task.each} = ${task.groups*task.each}`
      : `${task.given} + ${missing} = ${task.whole} und ${task.whole} − ${task.given} = ${missing}`;
    feedback(equation,'correct');
    if(!teacherPreview){
      addAreaStars(profile,mode==='times'?'mal':mode==='inverse'?'minus':'plus',1);
      saveProfiles();
      renderProfileHeader();
      maybeShowLevelUp();
    }
    const finishedRound=round;
    nextTimer=window.setTimeout(()=>{
      if(round!==finishedRound||getProfile()?.id!==round.profileId||screens.numberLinks.classList.contains('hidden'))return;
      newTask();
      ui.Task.focus();
    },2000);
  });
})();
