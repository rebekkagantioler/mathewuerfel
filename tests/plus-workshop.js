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
delete profile.plusPractice;
document.getElementById('minusRange').value='1000';
openPlaceValueWorkshop();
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
const add=()=>elements.placeValueTray.querySelector('[data-place-add="2"]').click();
for(let point=0;point<7;point++)add();
assert(s.counts[2]===12&&!s.remainingAddends.some(Boolean),'Place-value addition failed');
checkPlaceValue();
assert(!s.locked,'Unbundled result accepted');
const house=index=>elements.placeValueHouses.children[index];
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
