const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const source=fs.readFileSync('app.js','utf8');
const helper=source.slice(source.indexOf('async function openWithPasswordOrReset('),source.indexOf('async function generateRecoveryCode('));
async function run(responses,answers){
  const calls=[],alerts=[],pins=new Map([['student','old']]),saves=new Map([['student',{}]]);
  const context={cloudClient:{rpc:async(name,args)=>{calls.push({name,args});assert.ok(responses.length,'Unexpected RPC');return responses.shift()}},window:{prompt:()=>answers.shift(),alert:text=>alerts.push(text)},forgetCloudDevice:id=>pins.delete(id),pendingCloudSaves:saves};
  vm.createContext(context);vm.runInContext(helper,context);
  const result=await context.openWithPasswordOrReset('student','1234567890123456');
  return {result,calls,alerts,pins,saves};
}
(async()=>{
  let test=await run([{data:[{id:'student'}]}],[]);
  assert.equal(test.calls.length,1);assert.equal(test.result.pin,'1234567890123456');
  test=await run([{data:[]},{data:false}],[]);assert.equal(test.calls.length,2);
  for(const answers of [[null],['123'],['123456','654321'],['123456',null]]){
    test=await run([{data:[]},{data:true}],answers);assert.equal(test.result.cancelled,true);assert.equal(test.calls.length,2);assert.equal(test.pins.size,1);
  }
  test=await run([{data:[]},{data:true},{data:true},{data:[{id:'student'}]}],['654321','654321']);
  assert.equal(test.result.pin,'654321');assert.equal(test.calls[2].name,'reset_student_password');assert.equal(test.calls[2].args.p_code,'1234567890123456');assert.equal(test.calls[3].args.p_pin,'654321');assert.equal(test.pins.size,0);assert.equal(test.saves.size,1);
  test=await run([{data:[]},{data:true},{error:{message:'expired'}}],['654321','654321']);assert.equal(test.result.cancelled,true);assert.equal(test.calls.length,3);
  test=await run([{error:{message:'offline'}}],[]);assert.equal(test.calls.length,1);
  const profile={id:'local',cloudId:'student'};
  const token='device_'+'a'.repeat(64);
  const screens=[];
  let response={data:[{id:'student'}]},opens=0,prompts=0,selected;
  const savedContext={
    cloudPins:new Map([['student',token]]),
    cloudClient:{rpc:async(name,args)=>{
      assert.equal(name,'open_student_profile_by_id');
      assert.equal(args.p_pin,token);
      return response;
    }},
    navigator:{onLine:true},
    showCloudProfile:async()=>{opens++},
    selectProfile:id=>{selected=id},
    showScreen:screen=>screens.push(screen),
    window:{prompt:()=>{prompts++;return null}},
    forgetCloudDevice:id=>savedContext.cloudPins.delete(id)
  };
  vm.createContext(savedContext);
  vm.runInContext(source.slice(source.indexOf('let savedProfileOpening='),source.indexOf('function clearTeacherResetCode(')),savedContext);
  await savedContext.openSavedProfile(profile);
  assert.equal(opens,1);assert.equal(prompts,0);
  response={error:{message:'network'}};
  await savedContext.openSavedProfile(profile);
  assert.equal(selected,'local');assert.equal(screens.pop(),'activities');assert.equal(prompts,0);
  response={data:[]};
  await savedContext.openSavedProfile(profile);
  assert.equal(prompts,1);assert.equal(savedContext.cloudPins.size,0);
  console.log('Passed: normal login, invalid code, cancellation, validation, confirmation mismatch, successful reset, failed reset, connection error');
})().catch(error=>{console.error(error);process.exitCode=1});
