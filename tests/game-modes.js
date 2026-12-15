const assert=(ok,message)=>{if(!ok)throw Error(message)};
const profile={id:'game-modes',name:'Test',emoji:'🌟',areaStars:{},areaRecent:{},facts:{}};
profiles=[profile];
activeProfileId=profile.id;
teacherPreview=true;
renderProfileHeader();
const settings=new Map(gameSettings);
const prevRows=[...activeRows];
const dialog=document.getElementById('rowsDialog');
const rows=document.getElementById('rowsOptions');
const operations=document.getElementById('gameOperations');
const choose=list=>{
 operations.querySelectorAll('input').forEach(input=>{input.checked=list.includes(input.value)});
 operations.dispatchEvent(new Event('change'));
};
const start=()=>document.getElementById('rowsStart').click();
try{
 openGamesCategory('mal');
 for(const id of ['gamesDuelCard','gamesRaceCard','gamesCatchCard','gamesPipeCard']){
  assert(document.getElementById(id).classList.contains('hidden'),'Game still shown in maths practice');
 }
 showScreen('activities');
 document.getElementById('playActivity').click();
 assert(document.getElementById('gamesTitle').textContent==='Rechenspiele','Independent game area missing');
 document.getElementById('gamesDuelCard').click();
 choose([]);
 start();
 assert(dialog.open&&document.getElementById('rowsError').textContent.includes('Rechenart'),'Empty operation selection accepted');
 choose(['+','-']);
 const range=document.getElementById('gameRange');
 const preview=document.getElementById('gameRangePreview');
 range.value='100';
 range.dispatchEvent(new Event('change'));
 assert(preview.textContent.includes('Plus bis 10')&&preview.textContent.includes('Minus bis 10'),'Range preview did not show actual starting difficulties');
 profile.gamePractice={'+:100':{level:1,recent:[]}};
 range.dispatchEvent(new Event('change'));
 assert(preview.textContent.includes('Plus bis 20')&&preview.textContent.includes('Minus bis 10'),'Range preview did not follow profile progress');
 rows.querySelectorAll('input').forEach(input=>{input.checked=false});
 assert(rows.classList.contains('hidden'),'Addition/subtraction unnecessarily requires multiplication rows');
 assert(!document.getElementById('duelRouteLabel').classList.contains('hidden'),'Track selection lost');
 start();
 assert(!dialog.open&&duelState.tasks.length===10,'Duel cannot start with plus and minus');
 assert(duelState.tasks.every(t=>['+','-'].includes(t.operation)&&t.a<=20&&t.result>=0&&t.result===(t.operation==='+'?t.a+t.b:t.a-t.b)),'Duel contains invalid arithmetic');
 assert(new Set(duelState.tasks.map(t=>t.operation)).size===2,'Mixed duel omitted an operation');
 assert(duelState.players[0].tasks.every(task=>duelState.players[1].tasks.includes(task)),'Players received different tasks');
 stopDuel();

 openGamesCategory('play');
 elements.gamesRaceCard.click();
 choose(['-']);start();
 assert(!screens.race.classList.contains('hidden'),'Tempo-Rennen did not start');
 for(let i=0;i<20;i++){nextRaceQuestion();assert(raceState.operation==='-'&&raceState.result===raceState.a-raceState.b,'Tempo-Rennen ignored the selected operation')}
 stopActiveGame();
 openGamesCategory('play');
 elements.gamesPipeCard.click();
 choose(['+']);start();
 assert(pipeState.op==='+'&&pipeState.result===pipeState.a+pipeState.b,'Rohr-Rechnen ignored the operation');
 stopActiveGame();
 openGamesCategory('play');
 elements.gamesCatchCard.click();
 choose(['/']);
 rows.querySelectorAll('input').forEach(input=>{input.checked=input.value==='7'});
 start();
 nextCatchWaveQuestion();
 assert(catchState.operation==='/'&&catchState.b===7&&catchState.result===catchState.a/7,'Fangen ignored division or selected rows');
 assert(catchState.bubbles.some(bubble=>bubble.correct&&bubble.value===catchState.result),'Wrong answer in falling bubbles');
 return 'Passed: separate game area, operation choices for all four games, arithmetic without rows, fair mixed duel, division rows';
}finally{
 stopActiveGame();stopDuel();
 if(dialog.open)dialog.close();
 gameSettings.clear();for(const [key,value] of settings)gameSettings.set(key,value);
 activeRows=prevRows;
 teacherPreview=false;
 showScreen('activities');
}
