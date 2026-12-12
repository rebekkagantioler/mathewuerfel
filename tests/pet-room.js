const assert=(ok,message)=>{if(!ok)throw Error(message)};
const get=suffix=>document.getElementById('petRoom'+suffix);
const enter=()=>document.getElementById('openPetRoom').click();
const buy=id=>get('Shop').querySelector(`[data-item="${id}"]`).click();
const key=value=>document.querySelector(`[data-number-pad="petRoomAnswer"] [data-key="${value}"]`).click();
const submit=value=>{
 for(const digit of String(value))key(digit);
 get('Form').requestSubmit();
};
const point=element=>{
 const rect=element.getBoundingClientRect();
 return {x:rect.left+rect.width/2,y:rect.top+rect.height/2};
};
const pointer=(element,type,{x,y},pointerType='touch')=>element.dispatchEvent(new PointerEvent(type,{
 pointerId:7,pointerType,button:0,buttons:type==='pointerup'?0:1,clientX:x,clientY:y,bubbles:true
}));
const profile={id:'pet-room-test',name:'Test',emoji:'🌟'};
teacherPreview=false;
profiles=[profile];
activeProfileId=profile.id;
showScreen('activities');
enter();
const room=profile.petRoom;
assert(!screens.petRoom.classList.contains('hidden')&&get('Name').textContent==='Mila','Pet room not reachable at the start');
assert(get('Animal').dataset.tiredness==='awake','Pet should start alert');
const checkArtwork=async element=>{
 const background=getComputedStyle(element).backgroundImage;
 const source=/url\("(.*)"\)/.exec(background)?.[1];
 assert(source,'Illustration missing');
 const img=new Image();
 img.src=source;
 await img.decode();
};
const sprite=get('Animal').querySelector('.pet-bedroom-sprite');
await checkArtwork(get('Bedroom'));
await checkArtwork(sprite);
buy('rug');
assert(room.coins===0&&!room.furniture.rug,'Unfunded purchase accepted');
const selectFood=id=>get('FoodList').querySelector(`[data-food="${id}"]`).click();
get('ShowDining').click();
assert(!get('Pantry').classList.contains('hidden')&&get('BedroomActions').classList.contains('hidden'),'Dining room did not open');
await checkArtwork(get('Bedroom'));
assert(get('FoodList').children.length===6&&get('Feed').disabled,'Missing food choices or a food was selected automatically');
selectFood('pear');
assert(get('Feed').disabled,'Unavailable food can be selected');
get('ShowBedroom').click();
assert(get('Pantry').classList.contains('hidden'),'Feeding is visible in the bedroom');

for(let round=0;round<2;round++){
 get(round===0?'Play':'Replay').click();
 assert(!screens.petGame.classList.contains('hidden')&&screens.petRoom.classList.contains('hidden'),'Playing does not open its own screen');
 assert(get('Answer').readOnly&&get('Answer').inputMode==='none','System keyboard can open');
 if(round===0){
  get('GameBack').click();
  assert(get('Play').textContent==='Runde fortsetzen'&&room.round.index===0,'Returning to the room lost the current round');
  get('Play').click();
 }
 const tasks=room.round.tasks;
 assert(tasks.length===4,'Wrong number of mixed tasks');
 assert(['×',/\+|−/,'Hälfte','Doppelte'].every(category=>tasks.filter(task=>task.question.match(category)).length===1),'Missing or duplicate mixed task type');
 const before=room.coins;
 submit(999);
 for(let digit=0;digit<3;digit++)key('Backspace');
 assert(room.coins===before&&room.round.index===0,'Wrong answer changed progress');
 for(const task of tasks){
  assert(get('Question').textContent===task.question,'Displayed question differs from round');
  const explanation=/Hälfte|Doppelte/.test(task.question);
  assert(get('Lesson').classList.contains('hidden')!==explanation,'Wrong teaching hint visibility');
  if(explanation){
   const half=task.question.includes('Hälfte');
   const choices=[...get('Lesson').querySelectorAll('button.double-dice-picture')];
   assert(choices.length===(half?2:3),'Interactive dice pictures are missing');
   submit(task.answer);
   assert(room.round.tasks[room.round.index]===task,'Answer accepted before working with dice');
   for(const digit of String(task.answer))key('Backspace');
   choices.find(button=>button.querySelectorAll('i').length===(half?task.answer:task.answer/2)).click();
  }
  submit(task.answer);
 }
 get('Form').requestSubmit();
 assert(!room.round&&room.coins===before+12,'Wrong reward or reward granted twice');
 assert(get('Animal').dataset.tiredness===(round===0?'tired':'exhausted'),'Pet appearance did not follow its energy');
}
assert(room.energy===0&&get('Replay').classList.contains('hidden'),'Playing remains available with an empty battery');
get('FinishBack').click();
assert(!screens.petRoom.classList.contains('hidden')&&get('Play').classList.contains('hidden'),'Room did not show the empty battery');
assert(getComputedStyle(sprite).backgroundImage.includes('animals-tired.png'),'Drooping eyelids illustration missing');
await checkArtwork(sprite);
buy('pear');
get('ShowDining').click();
assert(room.food.pear===1&&room.food.apple===1&&room.coins===21,'Purchased food not added to the existing stock');
selectFood('pear');
assert(get('BowlFood').dataset.foodArt==='pear','Selected food not shown in the bowl');
await checkArtwork(get('BowlFood'));
get('Feed').click();
assert(room.food.pear===0&&room.food.apple===1&&get('Feed').disabled,'Feeding used a different item or did not clear the selected food');
const apple=get('FoodList').querySelector('[data-food="apple"] .pet-food-art');
pointer(apple,'pointerdown',point(apple));
pointer(apple,'pointermove',point(get('BowlTarget')));
pointer(apple,'pointercancel',point(get('BowlTarget')));
assert(room.food.apple===1&&!document.querySelector('.pet-drag-ghost'),'Cancelled drag consumed food or left a ghost');
pointer(apple,'pointerdown',point(apple));
pointer(apple,'pointermove',point(get('BowlTarget')));
pointer(apple,'pointerup',point(get('BowlTarget')));
assert(room.food.apple===0&&get('PantryMessage').textContent.includes('leer'),'Food dragged to bowl was not served');
get('ShowBedroom').click();
buy('rug');
buy('rug');
assert(room.furniture.rug&&room.coins===12&&!get('Rug').classList.contains('hidden'),'Room purchase not shown or charged twice');
buy('lamp');
assert(room.furniture.lamp&&room.coins===0&&!get('Lamp').classList.contains('hidden'),'Lamp purchase missing');
get('ShowBath').click();
await checkArtwork(get('Bedroom'));
const dirt=get('Dirt');
const visibleDirt=()=>dirt.querySelectorAll('i:not(.hidden)').length;
assert(visibleDirt()===4&&!get('Sponge').disabled,'Missing visible dirt or sponge');
const sponge=get('Sponge').querySelector('span');
const mud=dirt.getBoundingClientRect();
const left={x:mud.left+3,y:mud.top+mud.height/2};
const right={x:mud.right-3,y:left.y};
pointer(sponge,'pointerdown',point(sponge),'mouse');
pointer(sponge,'pointermove',left,'mouse');
assert(room.cleanliness===60,'Holding the sponge cleaned without rubbing');
pointer(sponge,'pointermove',right,'mouse');
assert(room.cleanliness===70&&visibleDirt()===3,'Rubbing did not clean a visible spot');
pointer(sponge,'pointermove',left,'mouse');
pointer(sponge,'pointerup',left,'mouse');
assert(room.cleanliness===80&&!document.querySelector('.pet-drag-ghost'),'Partial rubbing did not persist or left a ghost');
get('Sponge').click();
assert(room.cleanliness===90,'Tapping should remove just one spot');
get('Sponge').click();
assert(room.cleanliness===100&&visibleDirt()===0&&get('Sponge').disabled,'Cleaning did not finish');
get('ShowBedroom').click();
get('Sleep').click();
assert(room.wakeAt>Date.now()&&get('Bedroom').classList.contains('is-sleeping'),'Sleep did not start');
get('ShowDining').click();
assert(get('Feed').disabled&&get('PantryMessage').textContent.includes('schläft'),'Sleeping animal can be fed');
get('ShowBedroom').click();
assert(getComputedStyle(sprite).backgroundImage.includes('animals-asleep.png'),'Sleeping illustration missing');
await checkArtwork(sprite);
get('Back').click();
profiles=JSON.parse(localStorage.getItem(STORAGE_KEY));
enter();
assert(getProfile().petRoom.wakeAt===room.wakeAt,'Sleep state lost after loading stored profile');
const now=Date.now;
try{
 Date.now=()=>room.wakeAt+100;
 get('Back').click();
 enter();
 assert(getProfile().petRoom.energy===8&&!get('Play').classList.contains('hidden'),'Energy did not recharge after sleeping');
 assert(get('Animal').dataset.tiredness==='awake','Pet still looks tired after sleeping');
}finally{Date.now=now}
assert(document.documentElement.scrollWidth<=innerWidth+1,'Pet room overflows');
get('Back').click();
return 'Passed: default pet, fun mixed rounds, rewards, empty battery, sleep persistence, recharge, dining room and explicit food selection and dragging, rubbing and visible dirt, purchases, navigation';
