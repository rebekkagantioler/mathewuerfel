const assert=(ok,message)=>{if(!ok)throw Error(message)};
const profile={id:'game-points',name:'Test',emoji:'🌟',areaStars:{mal:49},areaRecent:{},facts:{}};
profiles=[profile];
activeProfileId=profile.id;
teacherPreview=false;
const timeout=window.setTimeout;
window.setTimeout=()=>0;
const star=()=>getTotalStars(profile);
try{
 pipeState.op='+';
 catchPipeStar();
 assert(star()===50&&getRewardLevel(profile)===2,'Pipe star did not count toward the 50 shared points');
 wrongPipeClick(true);
 assert(star()===49&&getRewardLevel(profile)===1,'Pipe bomb did not remove one level point');
 pipeState.settings={limit:20};
 wrongPipeClick(false,4);
 assert(star()===49,'Ordinary wrong answer cost a level point');
 const tally=(id,key)=>document.querySelector(`#${id} [data-level-points="${key}"]`).textContent;
 addRoundLevelPoint(pipeState,'+','answers');
 finishPipeGame();
 assert(tally('pipeLevelPoints','answers')==='+1'&&tally('pipeLevelPoints','stars')==='+1'&&tally('pipeLevelPoints','bombs')==='−1'&&tally('pipeLevelPoints','total')==='+1','Pipe summary does not match the posted points');
 const startingCatch=star();

 showScreen('catch');
 catchState={...catchState,question:0,score:1,levelPoints:{answers:0,stars:0,bombs:0},operation:'-',settings:{limit:20},running:true,lastTime:0,basketX:50,bubbles:[]};
 for(const bonus of [{star:true},{bomb:true}]){
  const node=document.createElement('div');
  elements.catchArena.append(node);
  catchState.bubbles=[{node,...bonus,x:57,y:elements.catchArena.clientHeight-80,speed:0}];
  animateCatchWave(0);
  cancelAnimationFrame(catchState.frame);
  assert(star()===startingCatch+(bonus.star?1:0),'Catching did not award or remove a shared point');
 }
 assert(catchState.score===0&&catchState.question===1,'Bonus stars or bombs counted as correct tasks');
 finishCatchGame();
 assert(tally('catchLevelPoints','answers')==='0'&&tally('catchLevelPoints','stars')==='+1'&&tally('catchLevelPoints','bombs')==='−1'&&tally('catchLevelPoints','total')==='0','Catch summary does not match the posted points');

 for(let i=0;i<5;i++)recordGamePractice(profile,'+',100,true);
 assert(adaptiveGameLimit(profile,'+',100)===20&&adaptiveGameLimit(profile,'-',100)===10,'Adaptation was not separate per operation');
 for(let i=0;i<5;i++)recordGamePractice(profile,'+',100,false);
 assert(adaptiveGameLimit(profile,'+',100)===10,'Difficulty did not ease after mistakes');
 profile.areaStars={};
 assert(!changeGameLevelPoints('+',-1)&&star()===0,'Bomb deducted below zero');
 return 'Passed: bonus stars affect shared levels, bombs deduct, zero floor and per-operation adaptive progress';
}finally{
 stopActiveGame();window.setTimeout=timeout;
 pendingLevelUps=[];elements.levelUpModal.classList.add('hidden');
 showScreen('activities');
}
