const assert=(ok,message)=>{if(!ok)throw Error(message)};
const get=suffix=>document.getElementById('numberLinks'+suffix);
const profile={id:'number-links',name:'Test',emoji:'🌟',areaStars:{},areaRecent:{}};
profiles=[profile];activeProfileId=profile.id;teacherPreview=false;
const timeout=window.setTimeout;
let advance;
window.setTimeout=(fn,delay)=>{if(delay===2000){advance=fn;return 0}return timeout(fn,delay)};
const start=mode=>document.querySelector(`[data-number-links="${mode}"]`).click();
const submit=value=>{
 get('Answer').value=String(value);
 get('Form').requestSubmit();
};
try{
 showScreen('activities');
 document.getElementById('plusMinusActivity').click();
 assert(!screens.games.classList.contains('hidden'),'Practice menu missing');
 start('ten');
 const found=new Set();
 get('Picture').open=false;
 for(let i=0;i<9;i++){
  const whole=get('Board').querySelectorAll('.number-links-ten-house .dice-spot').length;
  const given=get('Board').querySelectorAll('.number-links-ten-house .filled').length;
  found.add(given);
  const floors=get('Board').querySelectorAll('.number-links-ten-house .dice-five');
  assert(floors.length===2&&floors[0].querySelectorAll('.filled').length===Math.max(0,given-5)
   &&floors[1].querySelectorAll('.filled').length===Math.min(5,given),'Ten partners do not fill the lower floor first');
  if(i===0){
   submit(99);
   assert(get('Feedback').classList.contains('wrong')&&!advance,'Wrong complement allowed advancement');
  }
  assert(whole===10&&given>=1&&given<=9,'Invalid ten-frame');
  const missing=10-given;
  submit(missing);
  assert(get('Feedback').textContent.includes(`10 − ${given} = ${missing}`),'Missing inverse for ten partners');
  advance();
  assert(!get('Picture').open,'Picture closed by the learner reopened');
 }
 assert(found.size===9&&profile.areaStars.plus===9,'Not all partner directions practiced');
 get('Back').click();
 start('inverse');
 const known=get('Board').querySelectorAll('.number-link-house .filled').length;
 const missing=get('Board').querySelectorAll('.number-link-missing').length;
 const total=known+missing;
 assert(known>0&&missing>0&&get('Picture').textContent.includes('Würfelhäuser'),'Inverse worksheet is missing place-based picture help');
 submit(total-known);
 assert(get('Before').textContent===`${total} − ${known} =`,'Inverse subtraction missing');
 assert(get('Board').querySelectorAll('.number-link-taken').length===known
  &&get('Board').querySelectorAll('.number-link-house .filled').length===missing,'The same positions were not used for the inverse');
 assert(!profile.areaStars.minus,'Points given before solving both equations');
 submit(total-known);
 assert(profile.areaStars.minus===1&&get('Feedback').classList.contains('correct'),'Inverse could not be completed');

 get('Back').click();
 assert(!screens.games.classList.contains('hidden')&&elements.gamesTitle.textContent==='Plus & Minus','Incorrect return from the inverse exercise');
 document.getElementById('malActivity').click();
 assert(!document.querySelector('[data-number-links="times"]').classList.contains('hidden'),'Repeated addition is missing from Mal & Geteilt');
 start('times');
 const groups=[...get('Board').querySelectorAll('.number-link-house')];
 const each=groups[0].querySelectorAll('.dice-spot.filled').length;
 assert(groups.every(group=>group.querySelectorAll('.place-token-leaf').length===each),'House did not use the original green unit points');
 assert(groups.every(group=>group.querySelectorAll('.dice-spot.filled').length===each),'Unequal groups in multiplication picture');
 assert(get('Answer').readOnly&&get('Answer').inputMode==='none','System keyboard can open');
 submit(groups.length);
 assert(get('Before').textContent===`${groups.length} ×`,'Groups were not used as first factor');
 submit(each);
 assert(profile.areaStars.mal===1&&get('Feedback').textContent.includes(`${groups.length} × ${each} = ${groups.length*each}`),'Matching multiplication not shown');
 assert(document.documentElement.scrollWidth<=innerWidth+1,'Practice screen overflows');
 return 'Passed: partners to ten, optional frame, all pairs in both directions, linked inverse equations, repeated addition and separate keypad';
}finally{
 get('Back').click();window.setTimeout=timeout;showScreen('activities');
}
