const assert=(ok,message)=>{if(!ok)throw Error(message)};
const timeout=window.setTimeout;let advance;window.setTimeout=(fn,delay)=>{if(delay===1450)advance=fn;return 0};
try{
 teacherPreview=false;
 profiles=[{id:'minus',name:'Test',emoji:'🌟',facts:{},areaStars:Object.fromEntries(AREAS.map(a=>[a,0])),areaRecent:Object.fromEntries(AREAS.map(a=>[a,[]]))}];activeProfileId='minus';
 const profile=getProfile();
 for(const range of [100,1000,10000]){
  for(let n=0;n<500;n++){
   const {a,b}=makeMinusTask(profile,range);
   assert(a>0&&a<=range&&b>0&&a>=b,'Out of range');
   for(const unit of [1,10,100,1000])assert(Math.floor(a/unit)%10>=Math.floor(b/unit)%10,'Beginner needs borrowing');
  }
  const stats=minusLearning(profile,range);stats.correct=25;stats.recent=Array(10).fill(true);
  let exchanges=0;
  for(let n=0;n<500;n++){
   const {a,b}=makeMinusTask(profile,range);assert(a<=range&&a>=b,'Advanced range');
   if([1,10,100,1000].some(unit=>Math.floor(a/unit)%10<Math.floor(b/unit)%10))exchanges++;
  }
  assert(exchanges>0&&exchanges<230,'Missing easy/advanced mixture');
 }
 const bridge={};
 for(let attempt=0;attempt<30;attempt++){
  const {a,b}=makeMinusTask(bridge,1000,attempt%6);
  assert(a>=100&&a%10===0&&b===a%100,'Entry did not start by subtracting all the tens');
 }
 const bridgeStats=minusLearning(bridge,1000);
 bridgeStats.correct=25;bridgeStats.recent=Array(10).fill(true);
 for(let attempt=0;attempt<30;attempt++){
  const simple=makeMinusTask(bridge,1000,1);
  const challenge=makeMinusTask(bridge,1000,2);
  assert(simple.b===simple.a%100,'Advanced practice lost easy review');
  const unit=Math.pow(10,Math.floor(Math.log10(challenge.b)));
  assert(Math.floor(challenge.a/unit)%10===0,'Advanced challenge did not require an exchange');
 }
 profile.minusPractice={};
 const stats=minusLearning(profile,10000);
 const hidden=()=>elements.placeValueHouses.classList.contains('hidden');
 const submit=value=>{
  for(const digit of String(value))workshopAnswerInput(digit);
  checkPlaceValue();
 };
 const buildAnswer=()=>{
  placeValueState.counts=PLACE_VALUES.map(unit=>Math.floor(placeValueState.target/unit)%10);
  checkPlaceValue();
 };
 document.getElementById('minusRange').value='10000';
 startPlaceValueGame('minus');
 assert(hidden()&&document.getElementById('minusStage').textContent.includes('0 von 15'),'Missing estimate-first flow or progress');
 checkPlaceValue();
 assert(hidden()&&stats.recent.length===0,'Empty estimate revealed the houses or changed progress');
 submit(99999);
 assert(elements.placeValueReading.classList.contains('hidden'),'Representation gave away the total');
 assert(!hidden()&&stats.recent.at(-1)===false,'First answer did not reveal the houses or record the attempt');
 const answer=placeValueState.firstAnswer;
 buildAnswer();
 assert(!placeValueState.locked&&!advance,'Wrong answer moved on to the next task');
 placeValueState.answer='';
 submit(placeValueState.target);
 assert(placeValueState.firstAnswer===answer,'Comparison lost the first answer');
 assert(stats.solved===1&&stats.correct===0&&stats.recent.length===1,'Corrected task should count as solved once');
 assert(elements.placeValueFeedback.textContent.includes(formatNumber(Number(answer))),'Missing comparison with original answer');
 assert(minusLearning(profile,100).correct===0,'Range progress mixed');
 advance();
 assert(hidden()&&document.getElementById('minusStage').textContent.includes('1 von 15'),'Next task did not reset the houses or update progress');

 stats.solved=14;
 submit(99999);buildAnswer();placeValueState.answer=String(placeValueState.target);checkPlaceValue();advance();
 assert(stats.solved===15&&getMinusStage(stats)==='Mehr Stellen','Correction cannot progress out of entry level');
 stats.correct=24;stats.recent=Array(9).fill(true);
 submit(placeValueState.target);buildAnswer();advance();
 assert(stats.correct===25&&getMinusStage(stats)==='Mit Entbündeln im Wechsel','Correct mental answers did not unlock occasional exchanges');
 const saved=JSON.parse(localStorage.getItem(STORAGE_KEY))[0].minusPractice['10000'];
 assert(saved.solved===16&&saved.correct===25&&saved.recent.at(-1)===true,'Progress was not persisted');

 // Use the existing exchange interaction after a first estimate.
 placeValueState.startValue=7000;placeValueState.secondNumber=500;placeValueState.target=6500;
 placeValueState.initial=[7,0,0,0];placeValueState.counts=[...placeValueState.initial];submit(6500);
 assert(exchangePlaceSelection(0,1,1),'Could not split thousand');
 for(let i=0;i<5;i++)removePlaceCount(1);
 assert(placeValueNumber(placeValueState.counts)===6500,'Borrowing changed value');

 // The same locations stay filled, including across an exchange.
 nextPlaceValueQuestion();
 placeValueState.initial=[0,0,5,4];placeValueState.counts=[...placeValueState.initial];
 submit(1);
 const house=index=>elements.placeValueHouses.children[index];
 const occupied=index=>[...house(index).querySelectorAll('.filled')].map(point=>point.dataset.slot);
 const [first,second,...rest]=occupied(2);
 house(2).querySelector(`[data-slot="${second}"]`).click();
 assert(occupied(2).join()=== [first,...rest].join(),'Tapped point shifted other points');
 assert(house(2).querySelectorAll('.removed-point').length===1,'Missing empty marker at removed position');
 const previousOnes=occupied(3);
 house(2).querySelector(`[data-slot="${first}"]`).dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
 assert(occupied(2).join()===rest.join(),'Exchange moved the wrong source point');
 const onesAfter=occupied(3);
 assert(onesAfter.length===14&&onesAfter.slice(10).map(position=>Number(position)-10).join()===previousOnes.join(),'A full ten did not appear before the unchanged partial group');
 const blocks=house(3).querySelectorAll('.place-ten');
 assert(blocks[0].getBoundingClientRect().top===blocks[1].getBoundingClientRect().top
  &&blocks[0].getBoundingClientRect().right<=blocks[1].getBoundingClientRect().left,'Ten blocks are not side-by-side');
 house(3).querySelector(`[data-slot="${onesAfter[8]}"]`).click();
 assert(occupied(3).join()===onesAfter.filter((_,index)=>index!==8).join(),'Removing an exchanged point shifted other points');
 resetPlaceValue();
 assert(occupied(2).join()===[first,second,...rest].join()&&occupied(3).join()===previousOnes.join(),'Reset did not restore the original positions');

 openTeacherArea();
 const input=document.querySelector('[data-minus-without-houses="10000"]');
 input.checked=true;saveTeacherMinusSettings();
 assert(stats.tryWithoutHouses===true&&!minusLearning(profile,100).tryWithoutHouses,'Teacher range setting mixed');
 assert(JSON.parse(localStorage.getItem(STORAGE_KEY))[0].minusPractice['10000'].tryWithoutHouses===true,'Teacher setting not persisted');
 showScreen('placeValue');nextPlaceValueQuestion();
 assert(hidden(),'Teacher shortcut revealed houses before answer');
 submit(placeValueState.target);
 const shortcut=document.getElementById('placeMinusContinue');
 assert(!shortcut.classList.contains('hidden')&&!hidden(),'Correct first answer did not offer optional shortcut');
 shortcut.click();
 assert(placeValueState.locked,'Mental shortcut failed');
 advance();
 submit(99999);
 assert(shortcut.classList.contains('hidden')&&!hidden(),'Wrong first answer allowed skipping the comparison');
 showScreen('activities');return 'Passed: generated tasks, separate ranges, estimate before houses, corrected tasks advance, confident answers unlock borrowing, saved progress, optional teacher shortcut, 7000−500';
}finally{window.setTimeout=timeout;teacherPreview=false}
