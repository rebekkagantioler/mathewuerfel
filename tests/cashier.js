const assert=(ok,message)=>{if(!ok)throw Error(message)};
const get=suffix=>document.getElementById('cashier'+suffix);
const cents=text=>{
 const label=text.trim();
 return label.endsWith('ct')?Number.parseInt(label,10):Math.round(Number.parseFloat(label.replace(',','.'))*100);
};
const profile={id:'cashier-test',name:'Test',emoji:'🌟',areaStars:{},areaRecent:{}};
profiles=[profile];
activeProfileId=profile.id;
teacherPreview=false;
document.getElementById('gamesStoriesCard').click();
assert(!screens.storyMenu.classList.contains('hidden'),'Missing story menu');
document.getElementById('storyCashier').click();
assert(!screens.cashier.classList.contains('hidden'),'Cashier not reachable from stories');
for(const level of [1,2,3]){
 profile.exerciseDifficulty={cashier:level,updatedAt:level};
 document.getElementById('storyCashier').click();
 const total=[...get('Items').querySelectorAll('strong')].reduce((sum,item)=>sum+cents(item.textContent),0);
 assert(get('Change').classList.contains('hidden'),'Customer payment shown before computing price');
 get('Price').value='0';
 get('PriceForm').requestSubmit();
 assert(get('Feedback').classList.contains('wrong'),'Incorrect price accepted');
 get('Price').value='';
 assert(get('Price').readOnly&&get('Price').inputMode==='none','System keyboard available at the till');
 for(const key of (total/100).toFixed(2).replace('.',',')){
  document.querySelector(`[data-number-pad="cashierPrice"] [data-key="${key}"]`).click();
 }
 get('PriceForm').requestSubmit();
 assert(!get('Change').classList.contains('hidden'),'Correct price rejected');
 const paid=[...get('Payment').children].reduce((sum,item)=>sum+cents(item.textContent),0);
 assert(paid>total,'No change due');
 get('CheckChange').click();
 assert(get('Feedback').classList.contains('wrong'),'Empty change accepted');
 const drawer=[...get('Drawer').querySelectorAll('button')];
 assert(drawer.length===[0,6,7,12][level],'Wrong denominations in the drawer');
 await Promise.all(drawer.map(button=>button.querySelector('img').decode()));
 const first=drawer[0];
 first.click();
 get('Tray').querySelector('button').click();
 assert(cents(get('ChangeTotal').value)===0,'Returning a piece did not clear it');
 let remaining=paid-total;
 for(const button of drawer){
  const value=Number(button.dataset.value);
  while(remaining>=value){button.click();remaining-=value}
 }
 assert(remaining===0,'Expected change cannot be represented');
 get('CheckChange').click();
 assert(get('Feedback').classList.contains('correct'),'Correct change rejected');
 get('CheckChange').click();
 assert(profile.areaStars.minus===level,'Incorrect or repeated reward');
 assert(document.documentElement.scrollWidth<=innerWidth+1,'Cashier screen overflows');
 get('Next').click();
 assert(get('Change').classList.contains('hidden')&&get('Price').value==='','Next customer did not reset the sale');
}
get('Back').click();
assert(!screens.storyMenu.classList.contains('hidden'),'Back did not return to story menu');
return 'Passed: story entrance, whole euros and cents, price and change validation, real money images, undo, rewards, reset and back';
