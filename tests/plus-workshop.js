const assert=(ok,message)=>{if(!ok)throw Error(message)};
teacherPreview=false;
const profile={id:'plus-workshop',name:'Test',emoji:'🌟',areaStars:{},areaRecent:{}};
profiles=[profile];
activeProfileId=profile.id;
for(const range of [100,1000,10000]){
 for(const level of [0,15,25]){
  const stats=workshopPractice(profile,range,'plus');
  stats.solved=level;stats.correct=level;stats.recent=Array(10).fill(true);
  for(let question=0;question<6;question++)for(let attempt=0;attempt<30;attempt++){
   const {a,b}=makeWorkshopTask(profile,range,'plus',question);
   assert(a>0&&b>0&&a+b<=range,'Addition outside selected range');
   const carries=[1,10,100,1000].some(power=>Math.floor(a/power)%10+Math.floor(b/power)%10>=10);
   assert(carries===(level===25&&question%3===2),'Wrong mix of reviews and carrying tasks');
  }
 }
}
for(const range of [100,1000,10000]){
 const stats=workshopPractice(profile,range,'plus');
 stats.solved=0;stats.correct=0;
 const step=range/100;
 const addends=new Set();
 for(let attempt=0;attempt<80;attempt++){
  const {a,b}=makeWorkshopTask(profile,range,'plus',0);
  assert(b>=2*step&&b%step===0,'Intro always adds a single unit or uses the wrong place');
  addends.add(b);
 }
 assert(addends.size>=3,'Intro addends are not varied');
 stats.solved=3;
 assert(makeWorkshopTask(profile,range,'plus',0).b%(range/10)===0,'Intro did not vary the place being added');
}
delete profile.plusPractice;
document.getElementById('minusRange').value='1000';
document.getElementById('plusMinusActivity').click();
document.querySelector('[data-workshop="plus"]').click();
document.querySelector('[data-place-mode="plus"]').click();
assert(elements.placeValueModeTitle.textContent==='Plus-Werkstatt','Plus not reachable from the workshop menu');
assert(elements.placeValueHouses.classList.contains('hidden'),'Plus displayed houses before answer');
const s=placeValueState;
s.startValue=850;s.secondNumber=70;s.target=920;
s.counts=[0,8,5,0];s.initial=[...s.counts];s.initialAddends=[0,0,7,0];s.remainingAddends=[...s.initialAddends];
document.getElementById('placeArithmeticHelp').click();
assert(!elements.placeValueHouses.classList.contains('hidden')&&s.answer==='','Plus help required typing first');
for(const digit of '920')workshopAnswerInput(digit);
assert(elements.placeValueReading.classList.contains('hidden'),'Numeric representation should be hidden');
checkPlaceValue();
assert(!s.locked,'Plus accepted without placing its second summand');
const house=index=>elements.placeValueHouses.children[index];
const supply=()=>elements.placeValueTray.querySelector('[data-place-add="2"]');
assert(elements.placeValueTray.querySelectorAll('.plus-supply-token').length===4,'Missing one of the four denominations');
const drawnToken=supply().querySelector('.place-token-visual');
assert(drawnToken&&drawnToken.getBoundingClientRect().height>=28,'Supply token has no visible height');
assert(drawnToken.querySelectorAll('.place-token-dot').length===10,'The ten token does not show its ten dots');
const dragTo=index=>{
 const token=supply();
 token.setPointerCapture=()=>{};
 const destination=house(index).querySelector('header');
 destination.scrollIntoView({block:'center'});
 const source=token.getBoundingClientRect(),target=destination.getBoundingClientRect();
 const pointer=(type,x,y)=>token.dispatchEvent(new PointerEvent(type,{pointerId:53,pointerType:'touch',clientX:x,clientY:y,bubbles:true,cancelable:true}));
 pointer('pointerdown',source.x+10,source.y+10);
 pointer('pointermove',target.x+target.width/2,target.y+10);
 pointer('pointerup',target.x+target.width/2,target.y+10);
};
supply().dispatchEvent(new MouseEvent('click',{detail:1,bubbles:true}));
assert(s.remainingAddends[2]===7,'Pointer click added a point without dragging');
dragTo(1);
assert(s.remainingAddends[2]===7,'Dropped a ten in the hundreds house');
for(let point=0;point<7;point++){
 assert(!supply().disabled,'The supply failed to replenish');
 dragTo(2);
 assert(s.remainingAddends[2]===6-point,'Drag did not consume exactly one ten');
}
assert(supply().disabled,'Supply allowed too many tens');
assert(s.counts[2]===12&&!s.remainingAddends.some(Boolean),'Place-value addition failed');
const blocks=[...house(2).querySelectorAll('.place-ten')];
assert(blocks[0].querySelectorAll('.filled').length===10&&blocks[1].querySelectorAll('.filled').length===2,'12 did not render as 10 and 2');
assert(blocks[0].getBoundingClientRect().top===blocks[1].getBoundingClientRect().top
 &&blocks[0].getBoundingClientRect().right<=blocks[1].getBoundingClientRect().left,'The two blocks are not side-by-side');
checkPlaceValue();
assert(!s.locked,'Unbundled result accepted');
const points=()=>house(2).querySelectorAll('.filled');
for(let point=0;point<10;point++)points()[point].click();
assert(house(2).querySelectorAll('.selected-token').length===10,'Selected points not marked');
house(1).querySelector('.place-house-destination').click();
assert(s.counts[1]===9&&s.counts[2]===2,'Ten identical points did not bundle to the next house');
checkPlaceValue();
assert(s.locked&&workshopPractice(profile,1000,'plus').solved===1&&minusLearning(profile,1000).correct===0,'Plus result or separate progress incorrect');
openGamesCategory('mal');
document.getElementById('gamesTimesWorkshop').click();
const m=placeValueState;
m.multiplier=3;m.remainingGroups=3;m.secondNumber=4;m.target=12;
document.getElementById('placeArithmeticHelp').click();
for(let group=0;group<3;group++)elements.placeValueTray.querySelector('button').click();
assert(m.counts[3]===12&&!m.remainingGroups,'Missing equal groups for multiplication');
const ones=()=>elements.placeValueHouses.children[3].querySelectorAll('.filled');
for(let point=0;point<10;point++)ones()[point].click();
elements.placeValueHouses.children[2].querySelector('.place-house-destination').click();
for(const digit of '12')workshopAnswerInput(digit);
checkPlaceValue();
assert(m.locked,'Multiplication with houses did not solve');
showScreen('activities');
return 'Passed: bounded generated additions, easy review, separate progress, estimate before houses, adding and carrying with real point selection';
