const assert=(ok,message)=>{if(!ok)throw Error(message)};
const profile={id:'loop-test',name:'Test',emoji:'🌟',areaStars:{},areaRecent:{}};
profiles=[profile];
activeProfileId=profile.id;
teacherPreview=false;
const previousRoute=selectedDuelRoute;
selectedDuelRoute='loop-park';
try{
 beginDuel();
 cancelAnimationFrame(duelState.frame);
 const p=duelState.players[0];
 const other=duelState.players[1];
 assert(duelRoute.id==='loop-park'&&DUEL_COURSE.loops.length===2,'Looping Park not accessible');
 assert(makeDuelCourse().loops.length===0,'A normal course gained loops');
 assert(DUEL_COURSE.loops.every(loop=>DUEL_COURSE.gates.every(gate=>gate<loop.start-26||gate>loop.end+26)),'A checkpoint intersects a loop');

 let frames=0,checkedPause=false,gateChecks=0;
 while(duelState.running&&frames<12000){
  if(p.phase==='question'){
   for(const digit of String(p.tasks[p.step].result))duelInput(0,digit);
   duelInput(0,'Prüfen');
   gateChecks++;
  }
  if(p.loop&&!checkedPause){
   setDuelControl(0,'up','test',false);
   const still=p.loop.fraction;
   for(let frame=0;frame<50;frame++)updateDuelPlayer(0,.01);
   assert(p.loop.fraction===still,'Loop moved without gas');
   drawDuel();
   checkedPause=true;
  }
  const target=duelCoursePoint(Math.min(DUEL_COURSE.length,p.progress+42));
  let turn=Math.atan2(target.y-p.y,target.x-p.x)-p.heading;
  turn=Math.atan2(Math.sin(turn),Math.cos(turn));
  setDuelControl(0,'up','test',true);
  setDuelControl(0,'left','test',turn<-.04);
  setDuelControl(0,'right','test',turn>.04);
  updateDuelPlayer(0,.01);
  frames++;
 }
 assert(checkedPause&&p.loopsDone.size===2,'Missing loop traversal');
 assert(other.loopsDone.size===0&&!other.loop,'Loop affected the other player');
 assert(gateChecks===10&&!duelState.running,'The route did not finish normally');
 return 'Passed: unlocked Looping Park, two loops, gas-pause behavior, both players independent and all ten gates';
}finally{
 stopDuel();
 selectedDuelRoute=previousRoute;
 showScreen('games');
}
