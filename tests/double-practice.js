const assert=(ok,message)=>{if(!ok)throw Error(message)};
const get=suffix=>document.getElementById('doublePractice'+suffix);
const profile={id:'double-practice-test',name:'Test',emoji:'🌟',areaStars:{},areaRecent:{}};
profiles=[profile];
activeProfileId=profile.id;
teacherPreview=false;
document.getElementById('numbersActivity').click();
document.getElementById('gamesDoubleChainCard').click();
assert(!screens.doublePracticeStart.classList.contains('hidden'),'Dedicated mode menu missing');
const setMode=mode=>document.querySelector(`[data-double-mode="${mode}"]`).click();
const setTimeoutOriginal=window.setTimeout;
let advance;
window.setTimeout=(callback,delay)=>{
 if(delay===1800){advance=callback;return 0}
 return setTimeoutOriginal(callback,delay);
};
try {
const drawCircle=(container,targets)=>{
 const canvas=container.querySelector('canvas');
 const boxes=targets.map(target=>target.getBoundingClientRect());
 const l=Math.min(...boxes.map(box=>box.left))-3;
 const r=Math.max(...boxes.map(box=>box.right))+3;
 const t=Math.min(...boxes.map(box=>box.top))-3;
 const b=Math.max(...boxes.map(box=>box.bottom))+3;
 const points=[[l,t],[(l+r)/2,t],[r,t],[r,(t+b)/2],[r,b],[l,b],[l,(t+b)/2],[l,t]];
 points.forEach(([clientX,clientY],index)=>{
  canvas.dispatchEvent(new PointerEvent(index===0?'pointerdown':index===points.length-1?'pointerup':'pointermove',{
   pointerId:23,button:0,clientX,clientY,bubbles:true
  }));
 });
};
const count=picture=>picture.querySelectorAll('i').length;
const submit=value=>{
 get('Answer').value=String(value);
 get('Form').requestSubmit();
};
setMode('mixed');
const start=get('Dice').querySelector('.double-dice-pictures .double-dice-picture');
assert(count(start)===2,'Practice did not start with a small dice pattern');
submit(4);
assert(get('Feedback').classList.contains('wrong'),'Number accepted before matching dice pattern');
const pictures=[...get('Dice').querySelectorAll('.double-dice-picture')];
drawCircle(get('Dice'),pictures.slice(0,1));
submit(4);
assert(get('Feedback').classList.contains('wrong'),'Circling one picture accepted in doubling');
drawCircle(get('Dice'),pictures);
submit(4);
get('Form').requestSubmit();
assert(profile.areaStars.mal===1&&get('Feedback').textContent.includes('4 : 2 = 2'),'Missing star or inverse equation');
advance();
const halves=[...get('Dice').querySelectorAll('.double-dice-picture')];
assert(halves.length===2&&halves.every(picture=>count(picture)===2),'Mixed practice did not reuse the same pattern for its inverse');
assert(halves[0].getBoundingClientRect().top<halves[1].getBoundingClientRect().top,'Dice groups are not stacked vertically');
submit(2);
assert(get('Feedback').classList.contains('wrong'),'Answer accepted before circling half');
drawCircle(get('Dice'),halves);
submit(2);
assert(get('Feedback').classList.contains('wrong'),'Circling both groups accepted in halving');
drawCircle(get('Dice'),halves.slice(1));
submit(2);
assert(profile.areaStars.geteilt===1&&get('Feedback').classList.contains('correct'),'Half rejected');
advance();
assert(count(get('Dice').querySelector('.double-dice-pictures .double-dice-picture'))===3,'Next pair did not grow by one point per group');
assert(document.documentElement.scrollWidth<=innerWidth+1,'Practice screen overflows');
get('Back').click();
assert(!screens.doublePracticeStart.classList.contains('hidden'),'Back did not return to mode menu');
get('MenuBack').click();
assert(!screens.games.classList.contains('hidden'),'Menu back did not return to games');
return 'Passed: dice patterns, matching double, circling half, adjacent and inverse pairs, rewards and navigation';

} finally {window.setTimeout=setTimeoutOriginal}
