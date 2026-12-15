const assert=(ok,message)=>{if(!ok)throw Error(message)};
const get=suffix=>document.getElementById('tiles'+suffix);
const profile={id:'tiles-test',name:'Test',emoji:'🌟',areaStars:{},areaRecent:{}};
profiles=[profile];
activeProfileId=profile.id;
teacherPreview=false;
document.getElementById('gamesStoriesCard').click();
for(const id of ['storyClassic','storyCashier','storyTiles','gamesShopCard']){
 assert(document.getElementById(id).getBoundingClientRect().width>0,'Missing story menu entry: '+id);
}
document.getElementById('storyClassic').click();
assert(!screens.stories.classList.contains('hidden'),'Classic stories not reachable');
document.getElementById('storyHome').click();
assert(!screens.storyMenu.classList.contains('hidden'),'Classic stories did not return to menu');
document.getElementById('storyTiles').click();
assert(!screens.tiles.classList.contains('hidden'),'Tile workshop not reachable');
for(const [index,mode] of ['lay','rectangle','corner'].entries()){
 profile.exerciseDifficulty={tiles:index+1,updatedAt:index+1};
 document.getElementById('storyTiles').click();
 const [width,height,cutWidth=0,cutHeight=0]=[...get('Measure').textContent.matchAll(/(\d+) m(?: |\.)/g)].map(match=>Number(match[1]));
 const area=width*height-cutWidth*cutHeight;
 assert(area>0,'Invalid floor dimensions');
 const buttons=[...get('Board').querySelectorAll('button')];
 get('Answer').value=String(area);
 if(mode==='lay'){
  assert(buttons.length===area&&get('Count').textContent.startsWith('0 '),'Invalid starting tile grid');
  get('Form').requestSubmit();
  assert(get('Feedback').classList.contains('wrong'),'Unlaid floor accepted');
  buttons.forEach(button=>button.click());
  assert(get('Count').textContent.startsWith(area+' '),'Incorrect tile count');
  buttons[0].click();
  assert(buttons[0].getAttribute('aria-pressed')==='false','Tile could not be removed');
  buttons[0].click();
 }
 if(mode==='corner'){
  get('Hint').click();
  assert(get('Board').classList.contains('tiles-split'),'Missing split in hint');
  assert(get('Board').children.length===2,'Incorrect L shape');
 }
 get('Answer').value='0';
 get('Form').requestSubmit();
 assert(get('Feedback').classList.contains('wrong'),'Incorrect area accepted');
 get('Answer').value=String(area);
 get('Form').requestSubmit();
 get('Form').requestSubmit();
 assert(get('Feedback').classList.contains('correct'),'Correct area rejected');
 assert(profile.areaStars.mal===index+1,'Missing or repeated reward');
 assert(document.documentElement.scrollWidth<=innerWidth+1,'Tiles screen overflows');
 get('Next').click();
 assert(get('Next').classList.contains('hidden')&&get('Answer').value==='','New floor did not reset the exercise');
}
get('Back').click();
assert(!screens.storyMenu.classList.contains('hidden'),'Back did not return to story menu');
return 'Passed: story navigation, placing and removing tiles, rectangles, L-shaped figures, hints, validation, rewards and next floor';
