const assert=(ok,message)=>{if(!ok)throw Error(message)};
const get=suffix=>document.getElementById('petRoom'+suffix);
const enter=()=>document.getElementById('openPetRoom').click();
const buy=id=>get('Shop').querySelector(`[data-item="${id}"]`).click();
const submit=value=>{
 get('Answer').value=String(value);
 get('Form').requestSubmit();
};
const profile={id:'pet-room-test',name:'Test',emoji:'🌟'};
teacherPreview=false;
profiles=[profile];
activeProfileId=profile.id;
showScreen('activities');
enter();
const room=profile.petRoom;
assert(!screens.petRoom.classList.contains('hidden')&&get('Name').textContent==='Mila','Pet room not reachable at the start');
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
 get('Play').click();
 const tasks=room.round.tasks;
 assert(tasks.length===4,'Wrong number of mixed tasks');
 assert(['×',/\+|−/,'Hälfte','Doppelte'].every(category=>tasks.filter(task=>task.question.match(category)).length===1),'Missing or duplicate mixed task type');
 const before=room.coins;
 submit(-1);
 assert(room.coins===before&&room.round.index===0,'Wrong answer changed progress');
 for(const task of tasks){
  assert(get('Question').textContent===task.question,'Displayed question differs from round');
  submit(task.answer);
 }
 get('Form').requestSubmit();
 assert(!room.round&&room.coins===before+12,'Wrong reward or reward granted twice');
}
assert(room.energy===0&&get('Play').classList.contains('hidden'),'Playing remains available with an empty battery');
buy('pear');
get('ShowDining').click();
assert(room.food.pear===1&&room.food.apple===1&&room.coins===21,'Purchased food not added to the existing stock');
selectFood('pear');
assert(get('BowlFood').dataset.foodArt==='pear','Selected food not shown in the bowl');
await checkArtwork(get('BowlFood'));
get('Feed').click();
assert(room.food.pear===0&&room.food.apple===1&&get('Feed').disabled,'Feeding used a different item or did not clear the selected food');
selectFood('apple');
get('Feed').click();
assert(room.food.apple===0&&get('PantryMessage').textContent.includes('leer'),'Starter food did not feed the pet or empty stock was not shown');
get('ShowBedroom').click();
buy('rug');
buy('rug');
assert(room.furniture.rug&&room.coins===12&&!get('Rug').classList.contains('hidden'),'Room purchase not shown or charged twice');
buy('lamp');
assert(room.furniture.lamp&&room.coins===0&&!get('Lamp').classList.contains('hidden'),'Lamp purchase missing');
get('Wash').click();
assert(room.cleanliness===100,'Washing did not restore cleanliness');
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
}finally{Date.now=now}
assert(document.documentElement.scrollWidth<=innerWidth+1,'Pet room overflows');
get('Back').click();
return 'Passed: default pet, fun mixed rounds, rewards, empty battery, sleep persistence, recharge, dining room and explicit food selection, washing, purchases, navigation';
