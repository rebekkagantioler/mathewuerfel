const FREE_QUESTIONS = 15;
const SHOP_QUESTIONS = 7;
const STORAGE_KEY = 'malMagieProfilesV1';
const EMOJIS = [
  { icon: '🌟', level: 1 }, { icon: '🐰', level: 1 }, { icon: '🐱', level: 1 },
  { icon: '🐶', level: 1 }, { icon: '🐸', level: 1 }, { icon: '🐨', level: 1 },
  { icon: '🦊', level: 2 }, { icon: '🐼', level: 3 }, { icon: '🦁', level: 4 },
  { icon: '🦋', level: 5 }, { icon: '🦄', level: 6 }, { icon: '🐲', level: 7 },
  { icon: '🧚', level: 8 }, { icon: '🐙', level: 9 }, { icon: '🚀', level: 10 },
  { icon: '🍭', level: 12 }, { icon: '💎', level: 14 }, { icon: '👑', level: 16 },
  { icon: '🏰', level: 18 }, { icon: '🌈', level: 20 }, { icon: '🔮', level: 25 },
];
const THEMES = [
  { id:'classic', name:'Zahlen-Abenteuer', icon:'✨', level:1 },
  { id:'mint', name:'Minzwiese', icon:'🌿' },
  { id:'sunset', name:'Sonnenuntergang', icon:'🌅' },
  { id:'ocean', name:'Meeresbrise', icon:'🐚' },
  { id:'forest', name:'Zauberwald', icon:'🌲' },
  { id:'peach', name:'Pfirsichgarten', icon:'🍑' },
  { id:'night', name:'Sternennacht', icon:'🌙' },
  { id:'ice', name:'Eispalast', icon:'❄️' },
  { id:'candy', name:'Zuckerwatte', icon:'🍬' },
  { id:'aurora', name:'Polarlicht', icon:'🌌' },
];
const TILE_STYLES = [
  { id:'classic', name:'Klassisch', icon:'🔢', level:1 },
  { id:'rainbow', name:'Regenbogen', icon:'🌈' },
  { id:'wood', name:'Holzschatz', icon:'🪵' },
  { id:'ocean', name:'Meeresperlen', icon:'🫧' },
  { id:'flower', name:'Blüten', icon:'🌸' },
  { id:'gold', name:'Gold', icon:'🏆' },
  { id:'space', name:'Weltraum', icon:'🪐' },
  { id:'crystal', name:'Kristall', icon:'💠' },
  { id:'lava', name:'Lava', icon:'🌋' },
];
const GAME_REWARDS=[
  ...[{name:'Schranken-Rennen',icon:'🏎️'},{name:'Einmaleins üben',icon:'✖️'},{name:'Geteilt üben',icon:'➗'},
  {name:'Nachbaraufgaben-Domino',icon:'🁣'},{name:'Verdopplungskette',icon:'🔗'},{name:'Ladenwelt',icon:'🛒'},
  {name:'Zahl bauen',icon:'🏗️'},{name:'Tausch-Challenge',icon:'🔄'},{name:'Minus-Werkstatt',icon:'✂️'},
  {name:'Zahlenstrahl',icon:'📏'},{name:'Rechengeschichten',icon:'🗺️'}].map(item=>({...item,level:1})),
  {id:'catch',name:'Lösungen auffangen',icon:'🧺'},
  {id:'pipe',name:'Rohr-Rechnen',icon:'🚰'},
  {id:'race',name:'Tempo-Rennen',icon:'⏱️'},
  {id:'bakery',name:'Bäckerei im Laden',icon:'🥨'},
  {id:'checkout',name:'Kasse im Laden',icon:'🧾'},
  {id:'stock',name:'Lager im Laden',icon:'📦'},
];
const RACE_ROUTES=[
  {id:'meadow',name:'Wiesenrunde',icon:'🌳',level:1,layout:0,ground:'#9fca80',road:'#59636f'},
  {id:'coast',name:'Küstenkurven',icon:'🏖️',layout:1,ground:'#efdb9c',road:'#637e91'},
  {id:'forest',name:'Waldschleife',icon:'🌲',layout:2,ground:'#709e70',road:'#566657'},
  {id:'desert',name:'Wüstenrallye',icon:'🏜️',layout:1,ground:'#e9bd80',road:'#966d57'},
  {id:'snow',name:'Schneepass',icon:'🏔️',layout:2,ground:'#e0edf5',road:'#8495ad'},
  {id:'volcano',name:'Vulkanroute',icon:'🌋',layout:0,ground:'#69505b',road:'#a17463'},
  {id:'moon',name:'Mondparcours',icon:'🌕',layout:2,ground:'#9b96b3',road:'#55516f'},
  {id:'loop-park',name:'Looping-Park',icon:'🎢',level:1,layout:3,ground:'#a9d8a9',road:'#665883'},
];
// One reward at each shared level. The order is also the roadmap.
const REWARD_ORDER=[
  'emoji:🦊','theme:mint','tile:rainbow','emoji:🐼','route:coast','emoji:🦁',
  'game:bakery','theme:sunset','emoji:🦋','tile:wood','game:catch','emoji:🦄',
  'route:forest','theme:ocean','emoji:🐲','tile:ocean','game:checkout','emoji:🧚',
  'route:desert','theme:forest','emoji:🐙','tile:flower','game:pipe','emoji:🚀',
  'theme:peach','route:snow','emoji:🍭','tile:gold','game:stock','emoji:💎',
  'theme:night','route:volcano','emoji:👑','tile:space','game:race','emoji:🏰',
  'theme:ice','tile:crystal','emoji:🌈','route:moon','theme:candy','tile:lava',
  'emoji:🔮','theme:aurora',
];
const REWARD_GROUPS={emoji:EMOJIS,theme:THEMES,tile:TILE_STYLES,game:GAME_REWARDS,route:RACE_ROUTES};
REWARD_ORDER.forEach((key,index)=>{const [kind,id]=key.split(':');const item=REWARD_GROUPS[kind].find(item=>(kind==='emoji'?item.icon:item.id)===id);item.level=index+2});
function gameRewardLevel(id){return GAME_REWARDS.find(item=>item.id===id).level}
function hasGameReward(id){return teacherPreview||getRewardLevel(getProfile())>=gameRewardLevel(id)}
const AREAS=['plus','minus','mal','geteilt','stellenwert'];
const AREA_NAMES={plus:'Plus',minus:'Minus',mal:'Mal',geteilt:'Geteilt',stellenwert:'Stellenwert'};
const OP_TO_AREA={'+':'plus','-':'minus','*':'mal','/':'geteilt'};

const screens = {
  numberLinksMenu: document.querySelector('#numberLinksMenuScreen'),
  numberLinks: document.querySelector('#numberLinksScreen'),
  petRoom: document.querySelector('#petRoomScreen'),
  petGame: document.querySelector('#petGameScreen'),
  storyMenu: document.querySelector('#storyMenuScreen'),
  stories: document.querySelector('#storiesScreen'),
  tiles: document.querySelector('#tilesScreen'),
  cashier: document.querySelector('#cashierScreen'),
  duel: document.querySelector('#duelScreen'),
  profiles: document.querySelector('#profileScreen'),
  activities: document.querySelector('#activityScreen'),
  start: document.querySelector('#startScreen'),
  game: document.querySelector('#gameScreen'),
  finish: document.querySelector('#finishScreen'),
  shopWorld: document.querySelector('#shopWorldScreen'),
  shop: document.querySelector('#shopScreen'),
  shopFinish: document.querySelector('#shopFinishScreen'),
  catchStart: document.querySelector('#catchStartScreen'), catch: document.querySelector('#catchScreen'), catchFinish: document.querySelector('#catchFinishScreen'),
  pipe: document.querySelector('#pipeScreen'), pipeFinish: document.querySelector('#pipeFinishScreen'),
  divisionStart: document.querySelector('#divisionStartScreen'), division: document.querySelector('#divisionScreen'), divisionFinish: document.querySelector('#divisionFinishScreen'),
  teacher: document.querySelector('#teacherScreen'),
  games: document.querySelector('#gamesScreen'),
  conceptStart: document.querySelector('#conceptStartScreen'), concept: document.querySelector('#conceptScreen'), conceptFinish: document.querySelector('#conceptFinishScreen'),
  numberLine:document.querySelector('#numberLineScreen'),numberLineFinish:document.querySelector('#numberLineFinishScreen'),
  placeValueStart:document.querySelector('#placeValueStartScreen'),placeValue:document.querySelector('#placeValueScreen'),placeValueFinish:document.querySelector('#placeValueFinishScreen'),
  familyStart:document.querySelector('#familyStartScreen'),family:document.querySelector('#familyScreen'),familyFinish:document.querySelector('#familyFinishScreen'),
  race:document.querySelector('#raceScreen'),raceFinish:document.querySelector('#raceFinishScreen'),
  kingTower:document.querySelector('#kingTowerScreen'),kingTowerFinish:document.querySelector('#kingTowerFinishScreen'),
  neighbor:document.querySelector('#neighborScreen'),neighborFinish:document.querySelector('#neighborFinishScreen'),
  doublePracticeStart:document.querySelector('#doublePracticeStartScreen'),
  doublePractice:document.querySelector('#doublePracticeScreen'),
  doubleChain:document.querySelector('#doubleChainScreen'),doubleChainFinish:document.querySelector('#doubleChainFinishScreen'),
};

const elements = {
  modeGrid: document.querySelector('#modeGrid'),
  mixedMode: document.querySelector('#mixedMode'),
  currentMode: document.querySelector('#currentMode'),
  factorOne: document.querySelector('#factorOne'),
  factorTwo: document.querySelector('#factorTwo'),
  answerZone: document.querySelector('#answerZone'),
  numberTray: document.querySelector('#numberTray'),
  checkButton: document.querySelector('#checkButton'),
  deleteButton: document.querySelector('#deleteButton'),
  homeButton: document.querySelector('#homeButton'),
  feedback: document.querySelector('#feedback'),
  score: document.querySelector('#score'),
  streakCount: document.querySelector('#streakCount'),
  progressBar: document.querySelector('#progressBar'),
  finalScore: document.querySelector('#finalScore'),
  finalTotal: document.querySelector('#finalTotal'),
  finishText: document.querySelector('#finishText'),
  againButton: document.querySelector('#againButton'),
  chooseButton: document.querySelector('#chooseButton'),
  profileButton: document.querySelector('#profileButton'), profileEmoji: document.querySelector('#profileEmoji'),
  profileName: document.querySelector('#profileName'), gameEmoji: document.querySelector('#gameEmoji'),
  activityProfileButton: document.querySelector('#activityProfileButton'), activityProfileEmoji: document.querySelector('#activityProfileEmoji'),
  activityProfileName: document.querySelector('#activityProfileName'),
  backToActivities: document.querySelector('#backToActivities'),
  profileModal: document.querySelector('#profileModal'), closeProfiles: document.querySelector('#closeProfiles'),
  profileSelectGrid: document.querySelector('#profileSelectGrid'), addProfileButton: document.querySelector('#addProfileButton'), openCloudProfileButton: document.querySelector('#openCloudProfileButton'), cloudProfileModal: document.querySelector('#cloudProfileModal'), closeCloudProfiles: document.querySelector('#closeCloudProfiles'), cloudSearchArea: document.querySelector('#cloudSearchArea'), cloudProfileSearch: document.querySelector('#cloudProfileSearch'), cloudProfileMatches: document.querySelector('#cloudProfileMatches'), cloudProfileSelected: document.querySelector('#cloudProfileSelected'), cloudProfilePin: document.querySelector('#cloudProfilePin'), cloudProfileMessage: document.querySelector('#cloudProfileMessage'), loadCloudProfile: document.querySelector('#loadCloudProfile'),
  profileForm: document.querySelector('#profileForm'), starterEmojiGrid: document.querySelector('#starterEmojiGrid'),
  newProfileName: document.querySelector('#newProfileName'), newProfilePin: document.querySelector('#newProfilePin'), emojiPicker: document.querySelector('#emojiPicker'),
  emojiGrid: document.querySelector('#emojiGrid'), profileModalTitle: document.querySelector('#profileModalTitle'),
  profileLevelSummary: document.querySelector('#profileLevelSummary'), switchProfileButton: document.querySelector('#switchProfileButton'),
  editProfileName: document.querySelector('#editProfileName'), saveProfileName: document.querySelector('#saveProfileName'), cloudBackupButton: document.querySelector('#cloudBackupButton'),
  activityRewardsButton: document.querySelector('#activityRewardsButton'), levelOverview:document.querySelector('#levelOverview'),
  rewardsModal: document.querySelector('#rewardsModal'), closeRewards: document.querySelector('#closeRewards'),
  rewardSummary: document.querySelector('#rewardSummary'), themeGrid: document.querySelector('#themeGrid'), tileGrid: document.querySelector('#tileGrid'), gameRewardGrid:document.querySelector('#gameRewardGrid'),
  shopHomeButton: document.querySelector('#shopHomeButton'), shopEmoji: document.querySelector('#shopEmoji'), shopScore: document.querySelector('#shopScore'),
  shopProgress: document.querySelector('#shopProgress'), shopScene: document.querySelector('#shopScene'), shopStory: document.querySelector('#shopStory'),
  operationChoices: document.querySelector('#operationChoices'),
  shopFeedback: document.querySelector('#shopFeedback'),
  shopFinalScore: document.querySelector('#shopFinalScore'), shopFinishText: document.querySelector('#shopFinishText'),
  shopAgain: document.querySelector('#shopAgain'), shopChoose: document.querySelector('#shopChoose'),
  leaveShopButton: document.querySelector('#leaveShopButton'), shopBuilding: document.querySelector('#shopBuilding'),
  shopLevelLabel: document.querySelector('#shopLevelLabel'), worldEmoji: document.querySelector('#worldEmoji'), worldLevel: document.querySelector('#worldLevel'),
  shopInstruction: document.querySelector('#shopInstruction'),
  shopPreviewA: document.querySelector('#shopPreviewA'), shopPreviewB: document.querySelector('#shopPreviewB'),
  catchHome: document.querySelector('#catchHome'), catchQuestion: document.querySelector('#catchQuestion'), catchScore: document.querySelector('#catchScore'),
  catchBack: document.querySelector('#catchBack'), catchModeGrid: document.querySelector('#catchModeGrid'), catchMixedMode: document.querySelector('#catchMixedMode'),
  catchProgress: document.querySelector('#catchProgress'), catchArena: document.querySelector('#catchArena'), fallingAnswer: document.querySelector('#fallingAnswer'),
  catchQuestionBoard: document.querySelector('#catchQuestionBoard'),
  catchBasket: document.querySelector('#catchBasket'), catchFeedback: document.querySelector('#catchFeedback'), catchFinalScore: document.querySelector('#catchFinalScore'),
  catchFinishText: document.querySelector('#catchFinishText'), catchAgain: document.querySelector('#catchAgain'), catchChoose: document.querySelector('#catchChoose'),
  pipeHome: document.querySelector('#pipeHome'), pipeScore: document.querySelector('#pipeScore'), pipeProgress: document.querySelector('#pipeProgress'), pipeQuestionBoard: document.querySelector('#pipeQuestionBoard'), pipeArena: document.querySelector('#pipeArena'), pipeFeedback: document.querySelector('#pipeFeedback'), pipeFinalScore: document.querySelector('#pipeFinalScore'), pipeFinishText: document.querySelector('#pipeFinishText'), pipeAgain: document.querySelector('#pipeAgain'), pipeChoose: document.querySelector('#pipeChoose'),
  divisionHome: document.querySelector('#divisionHome'), divisionKind: document.querySelector('#divisionKind'),
  divisionScore: document.querySelector('#divisionScore'), divisionProgress: document.querySelector('#divisionProgress'), divisionObjects: document.querySelector('#divisionObjects'),
  divisionStory: document.querySelector('#divisionStory'), divisionA: document.querySelector('#divisionA'), divisionB: document.querySelector('#divisionB'),
  divisionAnswerZone: document.querySelector('#divisionAnswerZone'), divisionFeedback: document.querySelector('#divisionFeedback'),
  divisionInverse: document.querySelector('#divisionInverse'), divisionInverseEquation: document.querySelector('#divisionInverseEquation'),
  divisionConceptControls: document.querySelector('#divisionConceptControls'), divisionConceptText: document.querySelector('#divisionConceptText'), divisionConceptButton: document.querySelector('#divisionConceptButton'),
  divisionDelete: document.querySelector('#divisionDelete'), divisionCheck: document.querySelector('#divisionCheck'), divisionNumberTray: document.querySelector('#divisionNumberTray'),
  divisionFinishText: document.querySelector('#divisionFinishText'), divisionFinalScore: document.querySelector('#divisionFinalScore'), divisionAgain: document.querySelector('#divisionAgain'), divisionChoose: document.querySelector('#divisionChoose'),
  divisionBack: document.querySelector('#divisionBack'), divisionModeGrid: document.querySelector('#divisionModeGrid'), divisionMixed: document.querySelector('#divisionMixed'),
  teacherAreaButton: document.querySelector('#teacherAreaButton'), teacherBack: document.querySelector('#teacherBack'), teacherEmpty: document.querySelector('#teacherEmpty'), teacherContent: document.querySelector('#teacherContent'),
  teacherProfileSelect: document.querySelector('#teacherProfileSelect'), teacherStats: document.querySelector('#teacherStats'), weakFacts: document.querySelector('#weakFacts'), operationStats: document.querySelector('#operationStats'),
  assignmentActivity: document.querySelector('#assignmentActivity'), assignmentTarget: document.querySelector('#assignmentTarget'), assignmentNote: document.querySelector('#assignmentNote'), saveAssignment: document.querySelector('#saveAssignment'), removeAssignment: document.querySelector('#removeAssignment'), teacherMessage: document.querySelector('#teacherMessage'),
  studentAssignment: document.querySelector('#studentAssignment'), assignmentTitle: document.querySelector('#assignmentTitle'), assignmentBar: document.querySelector('#assignmentBar'), assignmentStatus: document.querySelector('#assignmentStatus'),
  levelAvatar: document.querySelector('#levelAvatar'), levelNow: document.querySelector('#levelNow'), levelRewardText: document.querySelector('#levelRewardText'), levelProgressBar: document.querySelector('#levelProgressBar'), levelProgressText: document.querySelector('#levelProgressText'), levelAreaProgress: document.querySelector('#levelAreaProgress'), teacherPreviewBanner: document.querySelector('#teacherPreviewBanner'), endPreview: document.querySelector('#endPreview'), teacherPreviewButton: document.querySelector('#teacherPreviewButton'),
  catchFlash: document.querySelector('#catchFlash'),
  leaveModal: document.querySelector('#leaveModal'), leaveLevelText: document.querySelector('#leaveLevelText'), leaveLevelBar: document.querySelector('#leaveLevelBar'), leaveRewardText: document.querySelector('#leaveRewardText'), stayButton: document.querySelector('#stayButton'), leaveButton: document.querySelector('#leaveButton'),
  levelUpModal: document.querySelector('#levelUpModal'), levelUpNumber: document.querySelector('#levelUpNumber'), levelUpUnlocks: document.querySelector('#levelUpUnlocks'), levelUpClose: document.querySelector('#levelUpClose'),
  understandActivity: document.querySelector('#understandActivity'), malActivity: document.querySelector('#malActivity'), numbersActivity: document.querySelector('#numbersActivity'), everydayActivity: document.querySelector('#everydayActivity'), gamesBack: document.querySelector('#gamesBack'), gamesEyebrow: document.querySelector('#gamesEyebrow'), gamesTitle: document.querySelector('#gamesTitle'), gamesDescription: document.querySelector('#gamesDescription'), conceptBack: document.querySelector('#conceptBack'), conceptHome: document.querySelector('#conceptHome'),
  gamesTimesCard: document.querySelector('#gamesTimesCard'), gamesDivisionCard: document.querySelector('#gamesDivisionCard'), gamesFamilyCard: document.querySelector('#gamesFamilyCard'),
  gamesCatchCard: document.querySelector('#gamesCatchCard'), gamesCatchStatus: document.querySelector('#gamesCatchStatus'), gamesCatchLock: document.querySelector('#gamesCatchLock'),
  gamesPipeCard: document.querySelector('#gamesPipeCard'), gamesPipeStatus: document.querySelector('#gamesPipeStatus'), gamesPipeLock: document.querySelector('#gamesPipeLock'),
  gamesRaceCard: document.querySelector('#gamesRaceCard'), gamesRaceStatus: document.querySelector('#gamesRaceStatus'), gamesRaceLock: document.querySelector('#gamesRaceLock'), gamesShopCard: document.querySelector('#gamesShopCard'), gamesPlaceValueCard: document.querySelector('#gamesPlaceValueCard'), gamesNumberLineCard: document.querySelector('#gamesNumberLineCard'),
  conceptTitle: document.querySelector('#conceptTitle'), conceptSymbol: document.querySelector('#conceptSymbol'), conceptScore: document.querySelector('#conceptScore'), conceptProgress: document.querySelector('#conceptProgress'), conceptStory: document.querySelector('#conceptStory'), conceptObjects: document.querySelector('#conceptObjects'), conceptLiveEquation: document.querySelector('#conceptLiveEquation'), conceptInstruction: document.querySelector('#conceptInstruction'), conceptAction: document.querySelector('#conceptAction'), conceptAnswerArea: document.querySelector('#conceptAnswerArea'), conceptAnswerZone: document.querySelector('#conceptAnswerZone'), conceptRemainderArea: document.querySelector('#conceptRemainderArea'), conceptRemainderZone: document.querySelector('#conceptRemainderZone'), conceptDelete: document.querySelector('#conceptDelete'), conceptCheck: document.querySelector('#conceptCheck'), conceptFeedback: document.querySelector('#conceptFeedback'), conceptNumberArea: document.querySelector('#conceptNumberArea'), conceptNumberTray: document.querySelector('#conceptNumberTray'), conceptFinishText: document.querySelector('#conceptFinishText'), conceptFinalScore: document.querySelector('#conceptFinalScore'), conceptAgain: document.querySelector('#conceptAgain'), conceptChoose: document.querySelector('#conceptChoose'),
  conceptDragArea: document.querySelector('#conceptDragArea'), conceptAppleToken: document.querySelector('#conceptAppleToken'), conceptDropZone: document.querySelector('#conceptDropZone'),
  numberLineHome:document.querySelector('#numberLineHome'),numberLineScore:document.querySelector('#numberLineScore'),numberLineProgress:document.querySelector('#numberLineProgress'),numberLineTask:document.querySelector('#numberLineTask'),numberLineHint:document.querySelector('#numberLineHint'),numberLineVisual:document.querySelector('#numberLineVisual'),numberLineFeedback:document.querySelector('#numberLineFeedback'),numberLineCheck:document.querySelector('#numberLineCheck'),numberLineFinalScore:document.querySelector('#numberLineFinalScore'),numberLineFinishText:document.querySelector('#numberLineFinishText'),numberLineAgain:document.querySelector('#numberLineAgain'),numberLineChoose:document.querySelector('#numberLineChoose'),
  placeValueBack:document.querySelector('#placeValueBack'),placeValueHome:document.querySelector('#placeValueHome'),placeValueModeTitle:document.querySelector('#placeValueModeTitle'),placeValueScore:document.querySelector('#placeValueScore'),placeValueProgress:document.querySelector('#placeValueProgress'),placeValueInstruction:document.querySelector('#placeValueInstruction'),placeValueTask:document.querySelector('#placeValueTask'),placeValueHouses:document.querySelector('#placeValueHouses'),placeValueTray:document.querySelector('#placeValueTray'),placeValueActions:document.querySelector('#placeValueActions'),placeValueReading:document.querySelector('#placeValueReading'),placeValueFeedback:document.querySelector('#placeValueFeedback'),placeValueReset:document.querySelector('#placeValueReset'),placeValueCheck:document.querySelector('#placeValueCheck'),placeValueFinalScore:document.querySelector('#placeValueFinalScore'),placeValueFinishText:document.querySelector('#placeValueFinishText'),placeValueAgain:document.querySelector('#placeValueAgain'),placeValueChoose:document.querySelector('#placeValueChoose'),
  familyBack:document.querySelector('#familyBack'),familyExactMode:document.querySelector('#familyExactMode'),familyRemainderMode:document.querySelector('#familyRemainderMode'),familyHome:document.querySelector('#familyHome'),familyKind:document.querySelector('#familyKind'),familyPairs:document.querySelector('#familyPairs'),familyPrompt:document.querySelector('#familyPrompt'),familySource:document.querySelector('#familySource'),familyGrid:document.querySelector('#familyGrid'),familyFeedback:document.querySelector('#familyFeedback'),familyFinishText:document.querySelector('#familyFinishText'),familyAgain:document.querySelector('#familyAgain'),familyChoose:document.querySelector('#familyChoose'),
  raceHome:document.querySelector('#raceHome'),raceTimer:document.querySelector('#raceTimer'),raceProgress:document.querySelector('#raceProgress'),raceA:document.querySelector('#raceA'),raceOperator:document.querySelector('#raceOperator'),raceB:document.querySelector('#raceB'),raceAnswerZone:document.querySelector('#raceAnswerZone'),raceDelete:document.querySelector('#raceDelete'),raceCheck:document.querySelector('#raceCheck'),raceFeedback:document.querySelector('#raceFeedback'),raceNumberTray:document.querySelector('#raceNumberTray'),raceScore:document.querySelector('#raceScore'),raceFinalScore:document.querySelector('#raceFinalScore'),raceFinishText:document.querySelector('#raceFinishText'),raceAgain:document.querySelector('#raceAgain'),raceChoose:document.querySelector('#raceChoose'),
  gamesKingTowerCard:document.querySelector('#gamesKingTowerCard'),kingTowerHome:document.querySelector('#kingTowerHome'),kingTowerScore:document.querySelector('#kingTowerScore'),kingTowerProgress:document.querySelector('#kingTowerProgress'),kingTowerA:document.querySelector('#kingTowerA'),kingTowerB:document.querySelector('#kingTowerB'),kingTowerInstruction:document.querySelector('#kingTowerInstruction'),kingTowerTiles:document.querySelector('#kingTowerTiles'),kingTowerOps:document.querySelector('#kingTowerOps'),kingTowerSum:document.querySelector('#kingTowerSum'),kingTowerCheck:document.querySelector('#kingTowerCheck'),kingTowerFeedback:document.querySelector('#kingTowerFeedback'),kingTowerFinalScore:document.querySelector('#kingTowerFinalScore'),kingTowerFinishText:document.querySelector('#kingTowerFinishText'),kingTowerAgain:document.querySelector('#kingTowerAgain'),kingTowerChoose:document.querySelector('#kingTowerChoose'),
  gamesNeighborCard:document.querySelector('#gamesNeighborCard'),neighborHome:document.querySelector('#neighborHome'),neighborScore:document.querySelector('#neighborScore'),neighborProgress:document.querySelector('#neighborProgress'),neighborKnownEquation:document.querySelector('#neighborKnownEquation'),neighborOpChoice:document.querySelector('#neighborOpChoice'),neighborTargetEquation:document.querySelector('#neighborTargetEquation'),neighborAnswerZone:document.querySelector('#neighborAnswerZone'),neighborDelete:document.querySelector('#neighborDelete'),neighborCheck:document.querySelector('#neighborCheck'),neighborFeedback:document.querySelector('#neighborFeedback'),neighborNumberTray:document.querySelector('#neighborNumberTray'),neighborFinalScore:document.querySelector('#neighborFinalScore'),neighborFinishText:document.querySelector('#neighborFinishText'),neighborAgain:document.querySelector('#neighborAgain'),neighborChoose:document.querySelector('#neighborChoose'),
  gamesDoubleChainCard:document.querySelector('#gamesDoubleChainCard'),doubleChainHome:document.querySelector('#doubleChainHome'),doubleChainScore:document.querySelector('#doubleChainScore'),doubleChainProgress:document.querySelector('#doubleChainProgress'),doubleChainDirection:document.querySelector('#doubleChainDirection'),doubleChainLinks:document.querySelector('#doubleChainLinks'),doubleChainInstruction:document.querySelector('#doubleChainInstruction'),doubleChainAnswerZone:document.querySelector('#doubleChainAnswerZone'),doubleChainDelete:document.querySelector('#doubleChainDelete'),doubleChainCheck:document.querySelector('#doubleChainCheck'),doubleChainFeedback:document.querySelector('#doubleChainFeedback'),doubleChainNumberTray:document.querySelector('#doubleChainNumberTray'),doubleChainFinalScore:document.querySelector('#doubleChainFinalScore'),doubleChainFinishText:document.querySelector('#doubleChainFinishText'),doubleChainAgain:document.querySelector('#doubleChainAgain'),doubleChainChoose:document.querySelector('#doubleChainChoose'),
};

let state = { mode: 2, question: 0, score: 0, streak: 0, a: 2, b: 1, answer: '', locked: false, retryCount: 0, total: FREE_QUESTIONS, roundFacts:{} };
let profiles = loadProfiles();
let activeProfileId = localStorage.getItem(`${STORAGE_KEY}:active`) || null;
const cloudClient = window.SUPABASE_CONFIG && window.supabase ? window.supabase.createClient(window.SUPABASE_CONFIG.url, window.SUPABASE_CONFIG.publishableKey) : null;
const cloudPins = new Map();
let cloudSyncTimer;
let cloudSearchTimer;
let cloudProfileMatches=[];
let lastFact = '';
let confidenceBoost = false;
let starterEmoji = 'cat';
let shopState = { question: 0, score: 0, task: null, operationChosen: false, locked: false, hadHelp: false, operations: [], station: 'fruit' };
let catchState = { question: 0, score: 0, a: 2, b: 2, queue: [], y: -75, x: 0, basketX: 0, lastTime: 0, frame: 0, running: false, mistake: false, bubbles: [] };
const PIPE_COUNT = 9;
let pipeState = { question: 0, score: 0, a: 2, b: 2, op: '*', result: 4, running: false, bubbles: [], pipesBusy: new Array(PIPE_COUNT).fill(false), lastTime: 0, nextSpawnAt: 0, frame: 0 };
let divisionState = { question:0, score:0, total:12, divisor:3, result:4, type:'share', answer:'', retry:0, locked:false, mode:'understand', conceptStep:0 };
let conceptState={operation:'+',question:0,score:0,a:3,b:2,result:5,step:0,answer:'',locked:false,retry:0,perChild:[]};
let numberLineState={question:0,score:0,start:0,jump:0,result:0,step:10,locked:false};
let placeValueState={mode:'build',question:0,score:0,target:0,counts:[0,0,0,0],initial:[],tradeIndex:3,locked:false};
let familyState={mode:'exact',question:0,score:0,selected:[],choices:[],locked:false};
let raceState={score:0,timeLeft:60,a:2,b:2,operation:'*',result:4,answer:'',locked:false,timer:null,running:false};
let kingTowerState={question:0,score:0,a:6,b:7,target:42,rule:null,tiles:[],selected:[],op:null,locked:false};
let neighborState={question:0,score:0,a:4,b:8,target:32,helperB:7,helperResult:28,op:'+',answer:'',opChosen:null,locked:false};
let doubleChainState={question:0,score:0,n:2,direction:'up',step:0,values:[0,0,0],answer:'',locked:false};
let teacherPreview=false;
let teacherPreviewSnapshot=null;
let teacherPreviewActiveProfileId=null;
let pendingLeaveAction=null;

function showScreen(name) {
  if(name!=='numberLine'){numberLineState.dragCancel?.();window.clearTimeout(numberLineState.nextTimer)}
  document.body.classList.toggle('duel-active', name === 'duel');
  if(name==='duel')window.scrollTo(0,0);
  if(name !== 'duel' && typeof duelState !== 'undefined') stopDuel();
  if(typeof renderCloudSyncStatus==='function')window.setTimeout(renderCloudSyncStatus,0);
  document.getElementById('companionSpot').classList.toggle('hidden',['profiles','teacher','duel','petRoom','petGame'].includes(name));
  Object.entries(screens).forEach(([key, screen]) => screen.classList.toggle('hidden', key !== name));
  if(name==='profiles')window.setTimeout(()=>window.applyPendingAppUpdate?.(),0);
}

function stopActiveGame(){
  catchState.running=false;clearCatchBubbles();pipeState.running=false;clearPipeBubbles();raceState.running=false;clearInterval(raceState.timer);
}
function addGlobalHomeButtons(){
  document.querySelectorAll('.game-header').forEach(header=>{
    if(header.querySelector('.global-home-button'))return;
    const button=document.createElement('button');button.type='button';button.className='icon-button global-home-button';button.setAttribute('aria-label','Zur Startseite');button.title='Zur Startseite';button.textContent='⌂';
    button.addEventListener('click',()=>confirmLeaveGame('activities',stopActiveGame));header.prepend(button);
  });
}

function openGamesCategory(category) {
  const copy={play:['Spiele','Wähle ein Spiel und dann deine Rechenarten'],mal:['Mal & Geteilt','Rechnen, verstehen und spielen'],zahlen:['Große Zahlen','Stellenwerte bauen und Zahlensprünge entdecken'],alltag:['Rechnen im Alltag','Finde die passende Rechenart in Geschichten']}[category];
  document.querySelectorAll('[data-game-category]').forEach(item=>item.classList.toggle('hidden',item.dataset.gameCategory!==category));
  elements.gamesEyebrow.textContent=category==='play'?'Mit Mathe spielen':'Mathe trainieren';elements.gamesTitle.textContent=copy[0];elements.gamesDescription.textContent=copy[1];showScreen('games');
}

function confirmLeaveGame(destination, stopAction = null) {
  const profile=getProfile();const{area,level,progress,missing,target}=getLevelProgress(profile,getActiveArea());
  const round=screens.catch&&!screens.catch.classList.contains('hidden')?catchState.score:screens.pipe&&!screens.pipe.classList.contains('hidden')?pipeState.score:screens.placeValue&&!screens.placeValue.classList.contains('hidden')?placeValueState.score:screens.numberLine&&!screens.numberLine.classList.contains('hidden')?numberLineState.score:screens.race&&!screens.race.classList.contains('hidden')?raceState.score:screens.kingTower&&!screens.kingTower.classList.contains('hidden')?kingTowerState.score:screens.neighbor&&!screens.neighbor.classList.contains('hidden')?neighborState.score:screens.doubleChain&&!screens.doubleChain.classList.contains('hidden')?doubleChainState.score:screens.game&&!screens.game.classList.contains('hidden')?state.score:0;
  elements.leaveLevelText.textContent=teacherPreview?'Lehrpersonen-Testmodus':`Noch ${missing} ${missing===1?'Stern':'Sterne'} bis Level ${level+1}`;elements.leaveLevelBar.style.width=`${progress/target*100}%`;elements.leaveRewardText.textContent=teacherPreview?`${round} in dieser Testrunde gesammelt – der Profilstand wird dabei nicht verändert.`:`${round} in dieser Runde · ${progress} von ${target} Punkten im aktuellen Level.`;elements.leaveModal.classList.remove('hidden');pendingLeaveAction=()=>{stopAction?.();showScreen(destination)};
}

function closeLeaveModal(){elements.leaveModal.classList.add('hidden');pendingLeaveAction=null}

function flashCatchError(message='⚡ Falsch gefangen!'){
  elements.catchFlash.textContent=message;
  elements.catchFlash.classList.remove('show');
  elements.catchArena.classList.remove('wrong-catch');
  void elements.catchFlash.offsetWidth;
  elements.catchFlash.classList.add('show');
  elements.catchArena.classList.add('wrong-catch');
  window.setTimeout(()=>{elements.catchFlash.classList.remove('show');elements.catchArena.classList.remove('wrong-catch')},1250);
}

function workshopPractice(profile,range,mode){
  if(!profile)return {correct:0,recent:[]};
  const key=mode==='times'?'timesPractice':mode==='plus'?'plusPractice':'minusPractice';
  profile[key]||={};
  return profile[key][range]||={correct:0,recent:[]};
}
function minusLearning(profile,range){return workshopPractice(profile,range,'minus')}
function getMinusStage(stats,mode='minus'){
  if((stats.solved??stats.correct)<15)return 'Einstieg';
  const recent=stats.recent.slice(-10);
  if(stats.correct>=25&&recent.filter(Boolean).length>=8)return mode==='plus'?'Mit Bündeln im Wechsel':'Mit Entbündeln im Wechsel';
  return 'Mehr Stellen';
}
function makeWorkshopTask(profile,range,mode,question){
  const stats=workshopPractice(profile,range,mode);
  const stage=getMinusStage(stats,mode);
  const plus=mode==='plus';
  const highest=range/10;
  const powers=PLACE_VALUES.filter(power=>power<=highest);
  const step=Math.min(9,stats.solved??stats.correct);
  const slot=(question??randomInt(0,5))%3;
  const review=stage!=='Einstieg'&&slot===1;
  if(stage==='Einstieg'||review){
    const base=stage==='Einstieg'?step:0;
    const activeUnit=Math.max(1,highest/(base>=6?100:10));
    const digit=randomInt(2,7);
    const leadingDigit=randomInt(2,7);
    const a=leadingDigit*highest+digit*activeUnit;
    if(plus&&base>=3&&base<6&&base%2===1){
      return {a,b:randomInt(2,9-leadingDigit)*highest};
    }
    const amount=plus?randomInt(review?1:2,9-digit):base<3?digit:randomInt(1,digit-1);
    const b=amount*activeUnit+(base>=6?highest:0);
    return {a,b};
  }

  const digits=powers.map(()=>randomInt(2,7));
  const tens=powers.length-1;
  const index=randomInt(1,tens);
  const exchange=stage.startsWith('Mit ')&&slot===2;
  let b;
  if(exchange){
    if(plus){
      b=randomInt(10-digits[index],9)*powers[index];
    }else{
      digits[index]=0;
      b=randomInt(1,9)*powers[index];
    }
  }else{
    const other=powers.length===2?0:(index===tens?index-1:index+1);
    b=randomInt(1,plus?9-digits[index]:digits[index])*powers[index]
      +randomInt(1,plus?9-digits[other]:digits[other])*powers[other];
  }
  return {a:digits.reduce((sum,digit,index)=>sum+digit*powers[index],0),b};
}
function makeMinusTask(profile,range,question){return makeWorkshopTask(profile,range,'minus',question)}
function isArithmeticWorkshop(mode){return mode==='minus'||mode==='plus'||mode==='times'}
function startConceptGame(operation){
  if(operation==='*'&&requestRows('concept',()=>startConceptGame(operation)))return;conceptState={operation,question:0,score:0,a:3,b:2,result:5,step:0,answer:'',remainderAnswer:'',activeAnswerField:'quotient',hasRemainder:false,remainder:0,locked:false,retry:0,faded:false};elements.conceptScore.textContent='0';showScreen('concept');nextConceptQuestion()}
function nextConceptQuestion(){
  if(conceptState.question>=6)return finishConceptGame();
  const op=conceptState.operation;const prevA=conceptState.a,prevB=conceptState.b,prevRemainder=conceptState.remainder;
  let a,b,hasRemainder,remainder,tries=0;
  do{
    a=op==='*'?pickRow():randomInt(op==='-'?6:2,op==='-'?12:5);b=randomInt(2,5);if(op==='-'&&b>=a)b=a-1;
    hasRemainder=op==='/'&&Math.random()<0.4;remainder=hasRemainder?randomInt(1,a-1):0;
    tries+=1;
  }while(conceptState.question>0&&tries<30&&a===prevA&&b===prevB&&remainder===prevRemainder);
  conceptState.a=a;conceptState.b=b;conceptState.hasRemainder=hasRemainder;conceptState.remainder=remainder;
  conceptState.result=op==='+'?conceptState.a+conceptState.b:op==='-'?conceptState.a-conceptState.b:op==='*'?conceptState.a*conceptState.b:conceptState.b;conceptState.total=op==='/'?conceptState.a*conceptState.b+conceptState.remainder:null;conceptState.perChild=op==='/'?new Array(conceptState.a).fill(0):[];conceptState.step=0;conceptState.answer='';conceptState.remainderAnswer='';conceptState.activeAnswerField='quotient';conceptState.locked=false;conceptState.retry=0;const names={'+':'Plus','-':'Minus','*':'Mal','/':'Geteilt'};elements.conceptTitle.textContent=names[op];elements.conceptSymbol.textContent={'+':'＋','-':'−','*':'×','/':'÷'}[op];elements.conceptProgress.style.width=`${conceptState.question/6*100}%`;elements.conceptFeedback.textContent='';elements.conceptFeedback.className='feedback';renderConcept()}
const DICE5_PATTERNS=[[],[2],[0,4],[0,2,4],[0,1,3,4],[0,1,2,3,4]];
function drawConceptQuantity(filled,capacity,splitAt=null,showRemoved=false){const patterns=DICE5_PATTERNS;const panels=Math.ceil(capacity/5);const board=document.createElement('div');board.className='dice-board';for(let panel=0;panel<panels;panel+=1){const five=document.createElement('span');five.className='dice-five';const filledHere=Math.max(0,Math.min(5,filled-panel*5));const capacityHere=Math.max(0,Math.min(5,capacity-panel*5));const active=patterns[filledHere],possible=patterns[capacityHere];for(let spot=0;spot<5;spot+=1){const dot=document.createElement('i');dot.className='dice-spot';const rank=active.indexOf(spot);if(rank>=0){const itemIndex=panel*5+rank;dot.textContent='🍎';dot.classList.add('filled');if(splitAt!==null&&itemIndex>=splitAt)dot.classList.add('added');if(conceptState.operation==='-'&&conceptState.step<conceptState.b)enablePoolDrag(dot)}else{dot.textContent='•';if(showRemoved&&possible.includes(spot))dot.classList.add('removed')}five.append(dot)}board.append(five)}elements.conceptObjects.append(board)}
function enablePoolDrag(dot){dot.draggable=true;dot.classList.add('removable');dot.addEventListener('dragstart',event=>event.dataTransfer.setData('text/plain','pool-item'));let ghost=null,hoverTarget=null;dot.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')return;dot.setPointerCapture(event.pointerId);ghost=document.createElement('div');ghost.className='concept-apple-ghost';ghost.textContent='🍎';document.body.append(ghost);move(event)});dot.addEventListener('pointermove',event=>{if(!ghost)return;move(event);const target=document.elementFromPoint(event.clientX,event.clientY);const dz=target&&target.closest('.concept-drop-target');if(dz!==hoverTarget){hoverTarget?.classList.remove('drag-over');dz?.classList.add('drag-over');hoverTarget=dz}});dot.addEventListener('pointerup',event=>{if(!ghost)return;const target=document.elementFromPoint(event.clientX,event.clientY);const dz=target&&target.closest('.concept-drop-target');if(dz)advanceConcept(dz.dataset.childIndex!==undefined?Number(dz.dataset.childIndex):undefined);ghost.remove();ghost=null;hoverTarget?.classList.remove('drag-over');hoverTarget=null});function move(event){ghost.style.left=`${event.clientX}px`;ghost.style.top=`${event.clientY}px`}}
function enableConceptDropTarget(el,childIndex){el.classList.add('concept-drop-target');if(childIndex!==undefined)el.dataset.childIndex=childIndex;el.addEventListener('dragover',event=>{event.preventDefault();el.classList.add('drag-over')});el.addEventListener('dragleave',()=>el.classList.remove('drag-over'));el.addEventListener('drop',event=>{event.preventDefault();el.classList.remove('drag-over');advanceConcept(childIndex)})}
function makeDiceBoard(count,{draggable=false,icon='🍎',compact=false}={}){const board=document.createElement('div');board.className=compact?'dice-board compact':'dice-board';const panels=Math.max(1,Math.ceil(count/5));for(let panel=0;panel<panels;panel+=1){const five=document.createElement('span');five.className='dice-five';const filledHere=Math.max(0,Math.min(5,count-panel*5));const active=DICE5_PATTERNS[filledHere];for(let spot=0;spot<5;spot+=1){const dot=document.createElement('i');dot.className='dice-spot';if(active.includes(spot)){dot.textContent=icon;dot.classList.add('filled');if(draggable)enablePoolDrag(dot)}else dot.textContent='•';five.append(dot)}board.append(five)}return board}
function makeDivisionGroup(count,label,{draggable=false,kind='group',icon='🍎',compact=false}={}){const box=document.createElement('span');box.className=`concept-group kind-${kind}`;const title=document.createElement('small');title.textContent=label;box.append(title);box.append(makeDiceBoard(count,{draggable,icon,compact}));return box}
function drawConceptGroups(groups,each,placed){for(let g=0;g<groups;g+=1){const count=Math.max(0,Math.min(each,placed-g*each));elements.conceptObjects.append(makeMiniDice(count,`Gruppe ${g+1} · ${count}/${each}`,{kind:'group'}))}}
function drawConceptDivision(children,distributed,total,active,showAsRest=false){const s=conceptState;const remaining=total-distributed;const pool=document.createElement('span');pool.className='concept-pool';if(remaining===0)pool.innerHTML='<small>Noch übrig</small><b>–</b>';else pool.append(makeDivisionGroup(remaining,showAsRest?`Rest: ${remaining}`:`Noch ${remaining} im Vorrat:`,{kind:showAsRest?'rest':'pool',draggable:active}));elements.conceptObjects.append(pool);for(let c=0;c<children;c+=1){const count=s.perChild[c]||0;const childBox=makeDivisionGroup(count,`Kind ${c+1} · ${count}`,{kind:'child',compact:true});if(active)enableConceptDropTarget(childBox,c);elements.conceptObjects.append(childBox)}}
function makeMiniDice(count,label,{draggable=false,kind='group',icon='🍎'}={}){const patterns=DICE5_PATTERNS;const box=document.createElement('span');box.className=`concept-group mini-dice-group kind-${kind}`;const title=document.createElement('small');title.textContent=label;box.append(title);const dice=document.createElement('b');dice.className='mini-dice';for(let spot=0;spot<5;spot+=1){const dot=document.createElement('i');const filled=patterns[count].includes(spot);dot.textContent=filled?icon:'•';dot.className=filled?'mini-filled':'';if(filled&&draggable)enablePoolDrag(dot);dice.append(dot)}box.append(dice);return box}
function appendDiceGroup(container,count,icon='🍓'){if(count<=0){const empty=document.createElement('span');empty.className='dice-group-empty';empty.textContent='–';container.append(empty);return}for(let panel=0;panel<Math.ceil(count/5);panel+=1)container.append(makeMiniDice(Math.min(5,count-panel*5),'',{icon}))}
function renderConcept(){
  const s=conceptState,o=s.operation;s.faded=getConceptStage(getProfile(),o)==='faded';elements.conceptObjects.replaceChildren();
  if(s.faded)return renderConceptFaded();
  let equation,instruction,action,done=false;
  if(o==='+'){done=s.step>=s.b;equation=`${s.a} + ${s.b} = ?`;instruction=done?'Beide Mengen liegen jetzt zusammen.':'Lege genau einen weiteren Apfel dazu.';action='Einen Apfel dazulegen';elements.conceptStory.textContent=`Zu ${s.a} Äpfeln kommen ${s.b} weitere dazu.`;drawConceptQuantity(s.a+s.step,s.a+s.b,s.a)}
  else if(o==='-'){done=s.step>=s.b;equation=`${s.a} − ${s.b} = ?`;instruction=done?'Die Äpfel im Korb wurden wirklich weggenommen.':'Nimm genau einen Apfel aus dem Würfelbild.';action='Einen Apfel wegnehmen';elements.conceptStory.textContent=`Von ${s.a} Äpfeln werden ${s.b} weggenommen.`;drawConceptQuantity(s.a-s.step,s.a,null,true)}
  else if(o==='*'){done=s.step>=s.a*s.b;equation=`${s.a} × ${s.b} = ?`;const group=Math.min(s.a,Math.floor(s.step/s.b)+1);instruction=done?`${s.a} gleich große Gruppen mit je ${s.b} Äpfeln sind entstanden – nichts wurde verteilt, alles kam neu dazu.`:`Du hast unendlich viele Äpfel zur Verfügung. Lege genau einen weiteren Apfel in Gruppe ${group}.`;action='Einen Apfel in die nächste Gruppe legen';elements.conceptStory.textContent=`Baue ${s.a} gleich große Gruppen mit jeweils ${s.b} Äpfeln. Äpfel gibt es unbegrenzt.`;drawConceptGroups(s.a,s.b,s.step)}
  else{const fair=s.a*s.b;done=s.step>=fair;equation=s.hasRemainder?`${s.total} ÷ ${s.a} = ? Rest ?`:`${s.total} ÷ ${s.a} = ?`;const child=s.step%s.a+1;instruction=done?(s.hasRemainder?`Jedes Kind hat gleich viele Äpfel. ${s.remainder} ${s.remainder===1?'Apfel bleibt':'Äpfel bleiben'} übrig – sie lassen sich nicht mehr gerecht verteilen. Das ist der Rest.`:`Alle ${s.total} Äpfel aus dem Vorrat sind verteilt. Jedes Kind hat gleich viele.`):`Zieh Äpfel aus dem Vorrat direkt zu einem Kind – du entscheidest, wie viele. Am Ende müssen alle Kinder gleich viele haben.`;action=`Einen Apfel aus dem Vorrat an Kind ${child} geben`;elements.conceptStory.textContent=`Du hast genau ${s.total} Äpfel im Vorrat – nicht mehr. Verteile sie gerecht auf ${s.a} Kinder.`;drawConceptDivision(s.a,s.step,s.total,!done,done&&s.hasRemainder)}
  elements.conceptLiveEquation.textContent=equation;elements.conceptInstruction.textContent=instruction;elements.conceptDropZone.textContent=o==='+'?'Dazulegen':o==='-'?'Wegnehm-Korb':o==='*'?'Nächste Gruppe':'Nächstes Kind';elements.conceptDragArea.classList.toggle('hidden',done);elements.conceptAction.classList.remove('hidden');elements.conceptAction.textContent=done?'Handlung abgeschlossen ✓':`${action} (ohne Ziehen)`;elements.conceptAction.disabled=done;renderConceptAnswer();
}
function renderConceptFaded(){
  const s=conceptState,o=s.operation;
  const equation=o==='+'?`${s.a} + ${s.b} = ?`:o==='-'?`${s.a} − ${s.b} = ?`:o==='*'?`${s.a} × ${s.b} = ?`:s.hasRemainder?`${s.total} ÷ ${s.a} = ? Rest ?`:`${s.total} ÷ ${s.a} = ?`;
  const story={'+':`Zu ${s.a} Äpfeln kommen ${s.b} weitere dazu.`,'-':`Von ${s.a} Äpfeln werden ${s.b} weggenommen.`,'*':`Baue ${s.a} gleich große Gruppen mit jeweils ${s.b} Äpfeln.`,'/':`${s.total} Äpfel werden gerecht auf ${s.a} Kinder verteilt.`}[o];
  elements.conceptStory.textContent=story;elements.conceptLiveEquation.textContent=equation;elements.conceptInstruction.textContent='Du kannst das schon im Kopf rechnen – trag dein Ergebnis ein!';
  const prompt=document.createElement('div');prompt.className='concept-faded-prompt';prompt.innerHTML='<span>🧠</span><small>Ohne Würfelbild – du schaffst das!</small>';
  elements.conceptObjects.append(prompt);
  elements.conceptDragArea.classList.add('hidden');elements.conceptAction.classList.add('hidden');
  renderConceptAnswer();
}
function advanceConcept(childIndex){const s=conceptState,o=s.operation;const limit=o==='*'?s.a*s.b:o==='/'?s.a*s.b:s.b;if(s.step>=limit)return;const idx=childIndex!==undefined?childIndex:s.step%s.a;s.step+=1;if(o==='/')s.perChild[idx]=(s.perChild[idx]||0)+1;renderConcept()}
function addConceptDigit(d){const s=conceptState;if(s.locked)return;if(s.activeAnswerField==='remainder'){if(s.remainderAnswer.length>=1)return;s.remainderAnswer+=d}else{if(s.answer.length>=2)return;s.answer+=d}renderConceptAnswer()}
function removeConceptDigit(){const s=conceptState;if(s.locked)return;if(s.activeAnswerField==='remainder')s.remainderAnswer=s.remainderAnswer.slice(0,-1);else s.answer=s.answer.slice(0,-1);renderConceptAnswer()}
function setConceptAnswerField(field){if(conceptState.locked)return;conceptState.activeAnswerField=field;renderConceptAnswer()}
function renderConceptAnswer(){const s=conceptState,o=s.operation;const ready=s.faded?true:s.step>=(o==='*'?s.a*s.b:o==='/'?s.a*s.b:s.b);elements.conceptAnswerArea.classList.remove('hidden');elements.conceptNumberArea.classList.remove('hidden');if(s.faded||o==='/'){elements.conceptDragArea.classList.add('hidden')}else{const takeFromPicture=o==='-';elements.conceptAppleToken.classList.toggle('hidden',takeFromPicture);elements.conceptDragArea.querySelector('span').textContent=takeFromPicture?'vom Bild hierhin ziehen':'direkt ins Bild ziehen';elements.conceptDropZone.classList.toggle('basket-with-dice',takeFromPicture);elements.conceptDropZone.classList.toggle('direct-picture-drop',!takeFromPicture);if(takeFromPicture){elements.conceptDragArea.append(elements.conceptDropZone);elements.conceptDropZone.replaceChildren(makeMiniDice(s.step,'Weggenommen'))}else{elements.conceptObjects.append(elements.conceptDropZone)}}elements.conceptRemainderArea.classList.toggle('hidden',!(o==='/'&&s.hasRemainder));elements.conceptAnswerZone.textContent=s.answer||'?';elements.conceptAnswerZone.classList.toggle('active',s.activeAnswerField==='quotient');elements.conceptRemainderZone.textContent=s.remainderAnswer||'?';elements.conceptRemainderZone.classList.toggle('active',s.activeAnswerField==='remainder');const needsRemainder=o==='/'&&s.hasRemainder;elements.conceptCheck.disabled=!s.answer||s.locked||!ready||(needsRemainder&&!s.remainderAnswer)}
function checkConceptAnswer(){const s=conceptState;if(!s.answer||s.locked)return;const needsRemainder=s.operation==='/'&&s.hasRemainder;if(needsRemainder&&!s.remainderAnswer)return;const wrong=Number(s.answer)!==s.result||(needsRemainder&&Number(s.remainderAnswer)!==s.remainder);const area=OP_TO_AREA[s.operation];if(wrong){s.retry+=1;s.answer='';s.remainderAnswer='';s.activeAnswerField='quotient';const profile=getProfile();if(profile){pushAreaRecent(profile,area,false);saveProfiles()}elements.conceptFeedback.textContent='Schau noch einmal auf die Handlung und das Würfelbild.';elements.conceptFeedback.className='feedback wrong';renderConceptAnswer();return}s.locked=true;s.question+=1;if(s.retry===0)s.score+=1;const profile=getProfile();if(profile){addAreaStars(profile,area,1);pushAreaRecent(profile,area,true);profile.concepts||={};profile.concepts[s.operation]=(profile.concepts[s.operation]||0)+1;saveProfiles();renderProfileHeader()}const o=s.operation;elements.conceptLiveEquation.textContent=o==='+'?`${s.a} + ${s.b} = ${s.result}`:o==='-'?`${s.a} − ${s.b} = ${s.result}`:o==='*'?`${s.a} × ${s.b} = ${s.result}`:s.hasRemainder?`${s.total} ÷ ${s.a} = ${s.result} Rest ${s.remainder}`:`${s.a} × ${s.b} = ${s.total}  ↔  ${s.total} ÷ ${s.a} = ${s.result}`;elements.conceptScore.textContent=s.score;elements.conceptFeedback.textContent='Du hast die Handlung richtig verstanden! ✨';elements.conceptFeedback.className='feedback correct';window.setTimeout(nextConceptQuestion,850)}
function finishConceptGame(){elements.conceptFinalScore.textContent=conceptState.score;elements.conceptFinishText.textContent=`${conceptState.score} von 6 Aufgaben hast du ohne Hilfe gelöst.`;showScreen('conceptFinish');maybeShowLevelUp()}

function formatNumber(value){return new Intl.NumberFormat('de-DE').format(value)}
const NUMBER_LINE_MAX=10000;
const NUMBER_LINE_STEP=10;
const NUMBER_LINE_TICK_WIDTH=48;
const NUMBER_LINE_PADDING=28;
function startNumberLineGame(mode='guided'){
  numberLineState.dragCancel?.();window.clearTimeout(numberLineState.nextTimer);
  numberLineState={mode:mode==='free'?'free':'guided',question:0,score:0,locked:false,freeAwarded:false};
  elements.numberLineScore.textContent='0';showScreen('numberLine');nextNumberLineQuestion();
}
function nextNumberLineQuestion(){
  const previous=numberLineState;previous.dragCancel?.();window.clearTimeout(previous.nextTimer);
  if(previous.mode==='free'){
    numberLineState={...previous,labels:{},activeLabel:null,locked:false,retry:0};
    elements.numberLineTask.textContent='Dein eigener Zahlenstrahl';
    elements.numberLineHint.textContent='Beschrifte mindestens drei beliebige Striche. Du bestimmst die Anfangszahl und die Schrittweite. Gleiche Abstände müssen gleich große Zahlenschritte bedeuten.';
    document.querySelector('#numberLineEyebrow').textContent='Frei beschriften';
    elements.numberLineProgress.style.width='0%';
  }else{
    if(previous.question>=8)return finishNumberLineGame();
    const size=[20,100,50,200,10,300,1000,500][previous.question];
    const jump=size*(Math.random()<.5?-1:1);
    const start=randomInt(jump<0?size/10:0,jump>0?(NUMBER_LINE_MAX-size)/10:NUMBER_LINE_MAX/10)*10;
    numberLineState={mode:'guided',question:previous.question,score:previous.score,start,jump,result:start+jump,position:start,step:NUMBER_LINE_STEP,retry:0,locked:false};
    elements.numberLineTask.textContent=`${formatNumber(start)} ${jump<0?'−':'+'} ${formatNumber(size)} = ?`;
    elements.numberLineHint.textContent='Der Maßstab bleibt immer gleich: Ein kleiner Abstand bedeutet 10, zehn Abstände bedeuten 100. Verschiebe den Ausschnitt und markiere dein Ergebnis.';
    document.querySelector('#numberLineEyebrow').textContent='Ein fester Zahlenstrahl von 0 bis 10.000';
    elements.numberLineProgress.style.width=`${previous.question/8*100}%`;
  }
  elements.numberLineFeedback.textContent='';elements.numberLineFeedback.className='feedback';
  document.querySelectorAll('[data-number-line-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.numberLineMode===numberLineState.mode)));
  renderNumberLine();
}
function numberLinePixel(value){return NUMBER_LINE_PADDING+value/NUMBER_LINE_STEP*NUMBER_LINE_TICK_WIDTH}
function renderNumberLine(){
  elements.numberLineVisual.replaceChildren();
  elements.numberLineVisual.classList.toggle('free-number-line',numberLineState.mode==='free');
  if(numberLineState.mode==='free'){renderFreeNumberLine();return}
  const s=numberLineState;
  const viewport=document.createElement('div');viewport.className='ruler-viewport';viewport.id='numberLineViewport';viewport.tabIndex=0;viewport.setAttribute('aria-label','Zahlenstrahl von 0 bis 10.000, horizontal verschiebbar');
  const ruler=document.createElement('div');ruler.className='fixed-ruler';ruler.style.width=`${numberLinePixel(NUMBER_LINE_MAX)+NUMBER_LINE_PADDING}px`;
  const rail=document.createElement('div');rail.className='fixed-ruler-rail';ruler.append(rail);
  for(let value=0;value<=NUMBER_LINE_MAX;value+=NUMBER_LINE_STEP){
    const tick=document.createElement('button');tick.type='button';tick.className=`ruler-tick${value%100===0?' major-tick':''}`;tick.dataset.value=value;tick.style.left=`${numberLinePixel(value)}px`;tick.setAttribute('aria-label',`${formatNumber(value)} markieren`);
    // The marker and arrow keys provide a single keyboard control; don't add 1,001 tab stops.
    tick.tabIndex=-1;
    const label=document.createElement('span');label.className='number-line-label';label.textContent=formatNumber(value);tick.append(label);
    tick.addEventListener('click',()=>{if(s.locked)return;s.position=value;positionNumberLineHandle()});ruler.append(tick);
  }
  const start=document.createElement('div');start.className='fixed-ruler-start';start.style.left=`${numberLinePixel(s.start)}px`;start.textContent=`Start · ${formatNumber(s.start)}`;ruler.append(start);
  const arrow=document.createElement('div');arrow.id='numberLineArrow';arrow.className='fixed-ruler-arrow';ruler.append(arrow);
  const handle=document.createElement('button');handle.type='button';handle.id='numberLineHandle';handle.className='fixed-ruler-handle';handle.setAttribute('aria-label','Ergebnis markieren, mit Pfeiltasten um 10 verschieben');handle.textContent='●';ruler.append(handle);
  handle.addEventListener('keydown',event=>{
    if(!s.locked&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();s.position=Math.max(0,Math.min(NUMBER_LINE_MAX,s.position+(event.key==='ArrowRight'?10:-10)));positionNumberLineHandle();scrollNumberLineTo(s.position)}
  });
  viewport.append(ruler);elements.numberLineVisual.append(viewport);
  const navigation=document.createElement('div');navigation.className='ruler-navigation';
  for(const [label,action] of [['← Ausschnitt',()=>viewport.scrollLeft-=viewport.clientWidth*.75],['Zur Markierung',()=>scrollNumberLineTo(s.position)],['Ausschnitt →',()=>viewport.scrollLeft+=viewport.clientWidth*.75]]){
    const button=document.createElement('button');button.type='button';button.className='secondary-button';button.textContent=label;button.addEventListener('click',action);navigation.append(button);
  }
  elements.numberLineVisual.append(navigation);
  const overview=document.createElement('label');overview.className='ruler-overview';overview.innerHTML='<span>0</span><span class="ruler-overview-title">Ausschnitt verschieben</span><span>10.000</span>';
  const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=NUMBER_LINE_MAX;slider.step=10;slider.value=s.start;slider.setAttribute('aria-label','Sichtbaren Ausschnitt des Zahlenstrahls verschieben');slider.addEventListener('input',()=>scrollNumberLineTo(Number(slider.value)));overview.append(slider);elements.numberLineVisual.append(overview);
  viewport.addEventListener('scroll',()=>{slider.value=Math.round(Math.max(0,Math.min(NUMBER_LINE_MAX,(viewport.scrollLeft+viewport.clientWidth/2-NUMBER_LINE_PADDING)/NUMBER_LINE_TICK_WIDTH*NUMBER_LINE_STEP)))},{passive:true});
  const badge=document.createElement('p');badge.id='numberLineJumpBadge';badge.className='ruler-position';badge.setAttribute('aria-live','polite');elements.numberLineVisual.append(badge);
  positionNumberLineHandle();enableNumberLineDrag(handle,viewport);scrollNumberLineTo(s.start);
}
function scrollNumberLineTo(value){
  const viewport=document.querySelector('#numberLineViewport');if(viewport)viewport.scrollLeft=Math.max(0,numberLinePixel(value)-viewport.clientWidth/2);
}
function positionNumberLineHandle(){
  const s=numberLineState,handle=document.querySelector('#numberLineHandle');if(!handle)return;
  handle.style.left=`${numberLinePixel(s.position)}px`;
  const arrow=document.querySelector('#numberLineArrow');arrow.style.left=`${numberLinePixel(Math.min(s.start,s.position))}px`;arrow.style.width=`${Math.abs(s.position-s.start)/NUMBER_LINE_STEP*NUMBER_LINE_TICK_WIDTH}px`;
  document.querySelector('#numberLineJumpBadge').textContent=`Markiert: ${formatNumber(s.position)} · Veränderung: ${s.position-s.start<0?'−':'+'}${formatNumber(Math.abs(s.position-s.start))}`;
}
function enableNumberLineDrag(handle,viewport){
  const s=numberLineState;let pointer=null,clientX=0,frame=0,lastTime=0;
  const stop=()=>{pointer=null;cancelAnimationFrame(frame);window.removeEventListener('blur',stop)};s.dragCancel=stop;
  function moveMarker(){
    const bounds=viewport.getBoundingClientRect();const px=viewport.scrollLeft+clientX-bounds.left-NUMBER_LINE_PADDING;
    s.position=Math.max(0,Math.min(NUMBER_LINE_MAX,Math.round(px/NUMBER_LINE_TICK_WIDTH)*NUMBER_LINE_STEP));positionNumberLineHandle();
  }
  function autoScroll(time){
    if(pointer===null||s.locked||screens.numberLine.classList.contains('hidden')){stop();return}
    const dt=lastTime?Math.min(.04,(time-lastTime)/1000):0;lastTime=time;
    const bounds=viewport.getBoundingClientRect();
    const edge=clientX<bounds.left+38?-1:clientX>bounds.right-38?1:0;
    if(edge){viewport.scrollLeft+=edge*300*dt;moveMarker()}
    frame=requestAnimationFrame(autoScroll);
  }
  handle.addEventListener('pointerdown',event=>{
    if(s.locked||pointer!==null)return;event.preventDefault();pointer=event.pointerId;clientX=event.clientX;lastTime=0;handle.setPointerCapture(pointer);window.addEventListener('blur',stop);moveMarker();frame=requestAnimationFrame(autoScroll);
  });
  handle.addEventListener('pointermove',event=>{if(pointer!==event.pointerId)return;clientX=event.clientX;moveMarker()});
  handle.addEventListener('pointerup',stop);handle.addEventListener('pointercancel',stop);handle.addEventListener('lostpointercapture',stop);
}
function renderFreeNumberLine(){
  const s=numberLineState,rail=document.createElement('div');rail.className='free-ruler';rail.setAttribute('aria-label','Leerer Zahlenstrahl mit elf gleich weit entfernten Strichen');
  for(let index=0;index<=10;index++){
    const tick=document.createElement('button');tick.type='button';tick.className='free-ruler-tick';tick.dataset.tick=index;tick.style.left=`${index*10}%`;tick.setAttribute('aria-label',`Strich ${index+1} beschriften`);tick.classList.toggle('active-label',s.activeLabel===index);
    const label=document.createElement('span');label.className='free-ruler-label';label.textContent=s.labels[index]||'';tick.append(label);
    tick.addEventListener('click',()=>{s.activeLabel=index;updateFreeNumberLineEditor()});rail.append(tick);
  }
  const viewport=document.createElement('div');viewport.className='free-ruler-viewport';viewport.append(rail);elements.numberLineVisual.append(viewport);
  const editor=document.createElement('div');editor.className='ruler-label-editor';editor.innerHTML='<label for="numberLineLabelValue" id="numberLineLabelCaption">Tippe auf einen Strich.</label><input id="numberLineLabelValue" readonly inputmode="none" aria-label="Beschriftung des ausgewählten Strichs"><button id="numberLineLabelClear" class="text-button" type="button">Beschriftung entfernen</button>';
  editor.querySelector('button').addEventListener('click',()=>numberLineLabelInput('Löschen'));elements.numberLineVisual.append(editor);
  const keys=document.createElement('div');keys.className='math-keypad number-line-keypad';
  for(const key of ['1','2','3','4','5','6','7','8','9','−','0',',','⌫']){const button=document.createElement('button');button.type='button';button.textContent=key;button.addEventListener('pointerdown',event=>event.preventDefault());button.addEventListener('click',()=>numberLineLabelInput(key));keys.append(button)}
  elements.numberLineVisual.append(keys);
  editor.querySelector('input').addEventListener('keydown',event=>{
    if(/^[0-9,.-]$/.test(event.key)||event.key==='Backspace'){event.preventDefault();numberLineLabelInput(event.key==='Backspace'?'⌫':event.key)}
  });
  const reset=document.createElement('button');reset.type='button';reset.className='text-button';reset.textContent='Zahlenstrahl leeren';reset.addEventListener('click',()=>{s.labels={};s.activeLabel=null;s.freeAwarded=false;elements.numberLineFeedback.textContent='';elements.numberLineFeedback.className='feedback';renderNumberLine()});elements.numberLineVisual.append(reset);
  updateFreeNumberLineEditor();
}
function updateFreeNumberLineEditor(){
  const s=numberLineState,selected=s.activeLabel!==null;
  elements.numberLineVisual.querySelectorAll('.free-ruler-tick').forEach(tick=>{tick.classList.toggle('active-label',Number(tick.dataset.tick)===s.activeLabel);tick.querySelector('span').textContent=s.labels[tick.dataset.tick]||''});
  document.querySelector('#numberLineLabelCaption').textContent=selected?`Beschriftung für Strich ${s.activeLabel+1}`:'Tippe auf einen Strich.';
  document.querySelector('#numberLineLabelValue').value=selected?s.labels[s.activeLabel]||'':'';
  document.querySelector('#numberLineLabelClear').disabled=!selected;
  elements.numberLineVisual.querySelectorAll('.math-keypad button').forEach(button=>button.disabled=!selected);
}
function numberLineLabelInput(key){
  const s=numberLineState;if(s.mode!=='free'||s.activeLabel===null)return;
  const field=document.querySelector('#numberLineLabelValue');
  let start=field.selectionStart??field.value.length,end=field.selectionEnd??start,insert=key;
  if(key==='⌫'){if(start===end)start=Math.max(0,start-1);insert=''}
  if(key==='Löschen'){start=0;end=field.value.length;insert=''}
  if(insert&&!/^[\d,.-−]$/.test(insert))return;
  if(field.value.length-(end-start)+insert.length>12)return;
  field.setRangeText(insert,start,end,'end');s.labels[s.activeLabel]=field.value;
  const caret=field.selectionStart;updateFreeNumberLineEditor();field.setSelectionRange(caret,caret);
  elements.numberLineFeedback.textContent='';elements.numberLineFeedback.className='feedback';
}
function validateFreeNumberLine(labels){
  const entries=Object.entries(labels).filter(([,value])=>String(value).trim()!=='').map(([index,value])=>({index:Number(index),text:String(value).replace(/−/g,'-')})).sort((a,b)=>a.index-b.index);
  if(entries.length<3)return {ok:false,message:'Beschrifte mindestens drei verschiedene Striche. Dann können wir auch die Abstände prüfen.'};
  if(entries.some(entry=>!/^[-+]?\d+(?:[.,]\d+)?$/.test(entry.text)))return {ok:false,message:'Eine Beschriftung ist noch keine vollständige Zahl. Prüfe Minuszeichen und Kommas.'};
  entries.forEach(entry=>entry.value=Number(entry.text.replace(',','.')));
  const first=entries[0],second=entries[1],step=(second.value-first.value)/(second.index-first.index);
  if(!Number.isFinite(step)||step<=0)return {ok:false,message:'Die Zahlen müssen von links nach rechts größer werden.'};
  if(entries.some(entry=>Math.abs(entry.value-(first.value+(entry.index-first.index)*step))>Number.EPSILON*32*Math.max(1,Math.abs(entry.value),Math.abs(first.value))))return {ok:false,message:'Die Abstände passen noch nicht: Bei gleich weiten Strichen muss die Zahl immer um gleich viel wachsen. Leere Striche zählen dabei mit.'};
  return {ok:true,step};
}
function awardNumberLineStar(){
  const profile=getProfile();if(profile&&!teacherPreview){addAreaStars(profile,'stellenwert',1);incrementActivity('numberLine');saveProfiles();renderProfileHeader()}
}
function checkNumberLine(){
  const s=numberLineState;
  if(s.mode==='free'){
    const verdict=validateFreeNumberLine(s.labels);
    elements.numberLineFeedback.textContent=verdict.ok?`Das passt! Ein Abstand bedeutet ${new Intl.NumberFormat('de-DE',{maximumSignificantDigits:12}).format(verdict.step)}. Deine Beschriftung ist stimmig.`:verdict.message;
    elements.numberLineFeedback.className=`feedback ${verdict.ok?'correct':'wrong'}`;
    if(verdict.ok&&!s.freeAwarded){s.freeAwarded=true;s.score++;elements.numberLineScore.textContent=s.score;awardNumberLineStar();maybeShowLevelUp()}
    return;
  }
  if(s.locked)return;
  if(s.position!==s.result){s.retry++;elements.numberLineFeedback.textContent=`Du hast ${formatNumber(s.position)} markiert. Rechne noch einmal und beachte: 10 sind ein kleiner Abstand, 100 sind zehn Abstände.`;elements.numberLineFeedback.className='feedback wrong';return}
  s.locked=true;s.dragCancel?.();s.question++;if(s.retry===0)s.score++;elements.numberLineScore.textContent=s.score;
  elements.numberLineFeedback.textContent=`Richtig: ${formatNumber(s.start)} ${s.jump<0?'−':'+'} ${formatNumber(Math.abs(s.jump))} = ${formatNumber(s.result)}!`;elements.numberLineFeedback.className='feedback correct';awardNumberLineStar();
  s.nextTimer=window.setTimeout(()=>{if(numberLineState===s&&!screens.numberLine.classList.contains('hidden'))nextNumberLineQuestion()},1100);
}
function finishNumberLineGame(){elements.numberLineFinalScore.textContent=numberLineState.score;elements.numberLineFinishText.textContent=`${numberLineState.score} von 8 Aufgaben auf dem festen Zahlenstrahl beim ersten Versuch geschafft.`;showScreen('numberLineFinish');maybeShowLevelUp()}

const PLACE_VALUES=[1000,100,10,1],PLACE_NAMES=['Tausender','Hunderter','Zehner','Einer'],PLACE_SHORT=['T','H','Z','E'];
function openPlaceValueWorkshop(){showScreen('placeValueStart')}
function startPlaceValueGame(mode){
  if(mode==='plus'||mode==='times')elements.placeValueHouses.before(elements.placeValueTray);
  else elements.placeValueHouses.after(elements.placeValueTray);
  placeValueState={mode,range:Number(document.getElementById('minusRange').value),question:0,score:0,target:0,counts:[0,0,0,0],initial:[],positions:[[],[],[],[]],tradeIndex:3,secondNumber:0,startValue:0,locked:false};elements.placeValueScore.textContent='0';elements.placeValueModeTitle.textContent=mode==='build'?'Zahl bauen':mode==='trade'?'Tausch-Challenge':mode==='plus'?'Plus-Werkstatt':mode==='times'?'Mal-Werkstatt':'Minus-Werkstatt';showScreen('placeValue');nextPlaceValueQuestion()}
function nextPlaceValueQuestion(){
  if(placeValueState.question>=6)return finishPlaceValueGame();
  const s=placeValueState;s.locked=false;s.comparing=false;s.workshopSlots=[];s.answer='';s.firstAnswerRecorded=false;
  const minusStage=document.getElementById('minusStage');
  minusStage.classList.toggle('hidden',!isArithmeticWorkshop(s.mode)||s.mode==='times');
  if(s.mode==='build'){
    s.target=randomInt(12,9999);s.counts=[0,0,0,0];s.initial=[0,0,0,0];s.positions=[[],[],[],[]];
    const digits=[Math.floor(s.target/1000)%10,Math.floor(s.target/100)%10,Math.floor(s.target/10)%10,s.target%10];
    let first=digits.findIndex(d=>d>0);if(first===-1)first=3;
    s.houseRange=[first,3];
    elements.placeValueInstruction.textContent='Zieh die passenden Punkte in die richtigen Häuser.';elements.placeValueTask.textContent=`Baue ${formatNumber(s.target)}`;
  }else if(s.mode==='trade'){
    s.counts=makePlaceTradeCounts(s.question);s.target=placeValueNumber(s.counts);s.initial=[...s.counts];
    s.goalCounts=[Math.floor(s.target/1000),Math.floor(s.target/100)%10,Math.floor(s.target/10)%10,s.target%10];
    elements.placeValueInstruction.textContent='Bündle immer zehn gleiche Punkte zu einem größeren. Am Ende sollen in jedem Haus höchstens neun Punkte liegen.';
    elements.placeValueTask.textContent=`Bündle ${formatNumber(s.target)}.`;
  }else if(s.mode==='times'){
    s.multiplier=randomInt(2,10);s.secondNumber=randomInt(2,10);
    s.target=s.multiplier*s.secondNumber;s.remainingGroups=s.multiplier;
    s.counts=[0,0,0,0];s.initial=[...s.counts];s.allowMentalFinish=false;
    elements.placeValueTask.textContent=`${s.multiplier} × ${s.secondNumber} = ?`;
    elements.placeValueInstruction.textContent='Gib dein Ergebnis ein oder öffne die Würfelhäuser als Hilfe.';
  }else{
    const profile=getProfile();
    const plus=s.mode==='plus';
    const stats=workshopPractice(profile,s.range,s.mode);
    const stage=getMinusStage(stats,s.mode);
    const solved=stats.solved??stats.correct;
    const correctRecent=stats.recent.slice(-10).filter(Boolean).length;
    const progress=stage==='Einstieg' ? `${solved} von 15 Aufgaben gelöst`
      : stage==='Mehr Stellen' ? `${Math.min(25,stats.correct)} von 25 richtigen ersten Antworten · zuletzt ${correctRecent} von 10 richtig (8 nötig)` : '';
    minusStage.textContent=[`Bis ${formatNumber(s.range)}`,stage,progress].filter(Boolean).join(' · ');
    let task=makeWorkshopTask(profile,s.range,s.mode,s.question);
    for(let retry=0;retry<12&&task.a===s.startValue&&task.b===s.secondNumber;retry++){
      task=makeWorkshopTask(profile,s.range,s.mode,s.question);
    }
    s.startValue=task.a;s.secondNumber=task.b;s.target=plus?task.a+task.b:task.a-task.b;
    if(plus){
      s.initialAddends=PLACE_VALUES.map(unit=>Math.floor(task.b/unit)%10);
      s.remainingAddends=[...s.initialAddends];
    }
    s.counts=PLACE_VALUES.map(unit=>Math.floor(task.a/unit)%10);s.initial=[...s.counts];
    s.allowMentalFinish=!plus&&stats.tryWithoutHouses===true;
    elements.placeValueInstruction.textContent=plus?'Gib dein Ergebnis ein oder öffne die Würfelhäuser als Hilfe.':'Gib zuerst dein Ergebnis ein. Danach kannst du es mit den Würfelhäusern vergleichen.';
    elements.placeValueTask.textContent=`${formatNumber(s.startValue)} ${plus?'+':'−'} ${formatNumber(s.secondNumber)} = ?`;

  }
  s.houseRange=[0,3];s.selectedTokens=[];s.selectedPlace=null;
  elements.placeValueProgress.style.width=`${s.question/6*100}%`;elements.placeValueFeedback.textContent='';elements.placeValueFeedback.className='feedback';renderPlaceValue();
}
// Every exercise starts unbundled. Later tasks need several exchanges, including carries.
function makePlaceTradeCounts(question){
  const patterns=[
    ()=>{const from=randomInt(1,3),counts=[0,0,0,0];counts[from]=randomInt(11,19);return counts},
    ()=>[randomInt(0,2),randomInt(10,15),randomInt(10,15),randomInt(0,9)],
    ()=>[randomInt(0,2),randomInt(0,5),9,randomInt(11,19)],
    ()=>[randomInt(0,2),randomInt(10,14),randomInt(10,14),randomInt(10,14)],
    ()=>[randomInt(0,2),9,9,randomInt(11,19)],
    ()=>[randomInt(0,2),randomInt(10,16),randomInt(10,16),randomInt(10,16)],
  ];
  return patterns[question%patterns.length]();
}
function placeValueNumber(counts){return counts.reduce((sum,count,index)=>sum+count*PLACE_VALUES[index],0)}
const PLACE_HOUSE_COLORS=['#7258d8','#df755f','#df9c37','#4ca57f'];
function makePlaceToken(index){
  if(index===3){const leaf=document.createElement('span');leaf.className='place-token-visual place-token-leaf';leaf.style.setProperty('--token-color',PLACE_HOUSE_COLORS[index]);return leaf}
  const oval=document.createElement('span');oval.className='place-token-visual place-token-oval';oval.style.setProperty('--token-color',PLACE_HOUSE_COLORS[index]);oval.style.setProperty('--dot-color',PLACE_HOUSE_COLORS[index+1]);
  for(let i=0;i<10;i+=1){const dot=document.createElement('i');dot.className='place-token-dot';oval.append(dot)}
  return oval;
}
function makePlaceFive(index,filledHere,offset=0,slots){
  const active=DICE5_PATTERNS[filledHere];
  const five=document.createElement('div');five.className='place-five';
  for(let spot=0;spot<5;spot+=1){
    const slot=document.createElement('button');slot.type='button';slot.className='place-slot';
    if(slots?slots[offset+spot]:active.includes(spot)){
      slot.classList.add('filled');
      slot.append(makePlaceToken(index));
      if(slots){
        slot.dataset.slot=offset+spot;
        slot.title='Zum Entfernen tippen';
      }
    }else{
      slot.disabled=true;
      if(slots?.[offset+spot]===false)slot.classList.add('removed-point');
    }
    five.append(slot);
  }
  return five;
}
function getWorkshopSlots(index){
  const s=placeValueState;
  const count=s.counts[index];
  const saved=s.workshopSlots[index];
  if(saved&&saved.filter(Boolean).length===count)return saved;
  const slots=[];
  for(let remaining=count;remaining>0;remaining-=10){
    const top=DICE5_PATTERNS[Math.max(0,Math.min(5,remaining-5))];
    const bottom=DICE5_PATTERNS[Math.min(5,remaining)];
    slots.push(...[top,bottom].flatMap(pattern=>Array.from({length:5},(_,spot)=>pattern.includes(spot)?true:null)));
  }
  s.workshopSlots[index]=slots;
  return slots;
}
function addWorkshopSlot(slots){
  const order=[7,5,9,6,8,2,0,4,1,3];
  for(let offset=0;offset<slots.length;offset+=10){
    const vacant=order.find(spot=>!slots[offset+spot]);
    if(vacant!==undefined){
      slots[offset+vacant]=true;
      return;
    }
  }
  slots.push(null,null,null,null,null,null,null,true,null,null);
}
function removePlaceCount(index,position){
  const s=placeValueState;if(s.locked||s.counts[index]<=0)return;
  if(s.mode==='minus'){
    const slots=getWorkshopSlots(index);
    const spot=position??slots.indexOf(true);
    if(!slots[spot])return;
    slots[spot]=false;
  }
  s.counts[index]-=1;renderPlaceValue();
}
const FREE_FALLBACK_SPOTS=[[22,20],[58,15],[80,38],[18,50],[48,45],[78,68],[28,78],[62,80],[12,32],[70,22]];
function fallbackFreePosition(order){
  const [x,y]=FREE_FALLBACK_SPOTS[order%FREE_FALLBACK_SPOTS.length];
  const jitter=Math.floor(order/FREE_FALLBACK_SPOTS.length)*3;
  return{x:Math.min(88,x+jitter),y:Math.min(88,y+jitter)};
}
function addPlaceSlot(index,pos){
  const s=placeValueState;if(s.locked)return;
  const maximum=s.mode==='build'?9:19;
  if(s.counts[index]>=maximum){elements.placeValueFeedback.textContent='Dieses Haus hat schon 9 Punkte – mehr passt an dieser Stelle nicht hin.';elements.placeValueFeedback.className='feedback wrong';return}
  s.counts[index]+=1;
  if(s.mode==='build'){s.positions[index]=s.positions[index]||[];s.positions[index].push(pos||fallbackFreePosition(s.positions[index].length))}
  renderPlaceValue();
}
function removeFreePosition(index,posIndex){
  const s=placeValueState;if(s.locked||!s.positions[index]||!s.positions[index].length)return;
  s.positions[index].splice(posIndex,1);s.counts[index]=Math.max(0,s.counts[index]-1);
  renderPlaceValue();
}
function renderWorkshopAnswer(){
  const s=placeValueState,arithmetic=isArithmeticWorkshop(s.mode);
  const comparing=arithmetic&&s.comparing;
  document.getElementById('minusAnswerArea').classList.toggle('hidden',!arithmetic);
  document.getElementById('minusAnswerKeys').classList.toggle('hidden',s.locked||(comparing&&s.firstAnswerRecorded&&Number(s.answer)===s.target));
  document.getElementById('placeArithmeticHelp').classList.toggle('hidden',s.mode==='minus'||!arithmetic||comparing||s.locked);
  document.getElementById('placeMinusContinue').classList.toggle('hidden',!comparing||!s.allowMentalFinish||Number(s.firstAnswer)!==s.target||s.locked);
  for(const element of [elements.placeValueHouses,elements.placeValueActions])element.classList.toggle('hidden',arithmetic&&!comparing);
  elements.placeValueReading.classList.toggle('hidden',arithmetic);
  document.getElementById('minusAnswer').textContent=s.answer?formatNumber(Number(s.answer)):'?';
  elements.placeValueCheck.textContent=!arithmetic?'Prüfen':s.locked?'Richtig':comparing?'Vergleich prüfen':s.mode==='minus'?'Mit Würfelhäusern vergleichen':'Prüfen';
}
function workshopAnswerInput(key){
  const s=placeValueState;if(!isArithmeticWorkshop(s.mode)||s.locked||(s.comparing&&s.firstAnswerRecorded&&Number(s.answer)===s.target))return;
  if(key==='⌫')s.answer=s.answer.slice(0,-1);else if(s.answer.length<5)s.answer+=key;
  renderWorkshopAnswer();
}
function recordWorkshopAnswer(success){
  const s=placeValueState;if(teacherPreview||!getProfile()||!isArithmeticWorkshop(s.mode))return;
  const stats=workshopPractice(getProfile(),s.range,s.mode);
  stats.solved??=stats.correct;
  stats.recent.push(success);
  stats.recent=stats.recent.slice(-20);
  if(success)stats.correct++;
}
function renderPlaceValue(){
  renderWorkshopAnswer();
  const s=placeValueState;elements.placeValueHouses.replaceChildren();
  elements.placeValueHouses.style.setProperty('--place-columns',s.houseRange[1]-s.houseRange[0]+1);
  for(let index=s.houseRange[0];index<=s.houseRange[1];index+=1){
    const count=s.counts[index];
    const house=document.createElement('section');house.className=`place-house place-${index}`;house.dataset.placeIndex=index;
    const roof=document.createElement('header');roof.innerHTML=`<b>${PLACE_SHORT[index]}</b><small>${PLACE_NAMES[index]} · Wert ${formatNumber(PLACE_VALUES[index])}</small>`;
    const field=document.createElement('div');field.className='place-field';
    if(s.mode==='build'){
      field.classList.add('place-field-free');
      (s.positions[index]||[]).forEach((pos,posIndex)=>{
        const tokenEl=document.createElement('button');tokenEl.type='button';tokenEl.className='place-free-token';
        tokenEl.style.left=`${pos.x}%`;tokenEl.style.top=`${pos.y}%`;
        tokenEl.append(makePlaceToken(index));tokenEl.title='Zum Entfernen tippen';
        tokenEl.addEventListener('click',()=>removeFreePosition(index,posIndex));
        field.append(tokenEl);
      });
    }else{
      field.classList.add('place-field-with-blocks');
      const blocksRow=document.createElement('div');
      blocksRow.className='place-blocks';
      const slots=isArithmeticWorkshop(s.mode)?getWorkshopSlots(index):null;
      const blocks=Math.max(1,slots?slots.length/10:Math.ceil(count/10));
      for(let block=0;block<blocks;block+=1){
        const offset=block*10;
        const blockCount=Math.max(0,Math.min(10,count-offset));
        const tenEl=document.createElement('div');tenEl.className='place-ten';
        const topCount=Math.max(0,blockCount-5);
        const bottomCount=Math.min(5,blockCount);
        tenEl.append(makePlaceFive(index,topCount,offset,slots),makePlaceFive(index,bottomCount,offset+5,slots));
        blocksRow.append(tenEl);
      }
      field.append(blocksRow);
      field.querySelectorAll('.place-slot.filled').forEach((token,ordinal)=>{
        const position=slots?Number(token.dataset.slot):ordinal;
        const selected=s.selectedPlace===index&&s.selectedTokens.includes(position);
        token.classList.toggle('selected-token',selected);
        token.setAttribute('aria-pressed',String(selected));
        token.setAttribute('aria-label',`${PLACE_NAMES[index]}-Punkt ${ordinal+1}: ${s.mode==='minus'?'wegnehmen oder zum Aufteilen ziehen':'zum Bündeln auswählen'}`);
        enablePlaceExchangeDrag(token,index,position);
      });
      const destination=document.createElement('button');destination.type='button';destination.className='place-house-destination';destination.textContent=`${PLACE_NAMES[index]}-Haus`;
      destination.addEventListener('click',()=>{if(s.selectedPlace!==null)exchangePlaceSelection(s.selectedPlace,s.selectedTokens.length,index);else{elements.placeValueFeedback.textContent='Wähle zuerst die Punkte aus, die du tauschen möchtest.';elements.placeValueFeedback.className='feedback'}});
      roof.append(destination);
    }
    house.append(roof,field);
    if(s.mode==='build')enableHouseDrop(house,index);
    elements.placeValueHouses.append(house);
  }
  elements.placeValueActions.replaceChildren();
  if(s.mode!=='build'){
    const hint=document.createElement('p');hint.className='place-selection-hint';hint.setAttribute('role','status');
    hint.textContent=s.selectedTokens.length?`${s.selectedTokens.length} ${PLACE_NAMES[s.selectedPlace]} ausgewählt · Ziehe sie in ein Nachbarhaus oder tippe dessen Überschrift an.`:s.mode==='minus'?'Punkt antippen: wegnehmen. Punkt ins kleinere Nachbarhaus ziehen: aufteilen.':'Wähle zehn gleiche Punkte und ziehe sie ins größere Nachbarhaus.';
    elements.placeValueActions.append(hint);
    const help=document.createElement('details');help.className='place-exchange-help';help.innerHTML=s.mode!=='minus'?'<summary>So bündelst du</summary><p>Tippe zehn gleiche Punkte an. Ziehe die Auswahl ins größere Nachbarhaus oder tippe auf dessen Hausüberschrift. Schau danach alle Häuser noch einmal an: Vielleicht sind dort jetzt wieder zehn Punkte. Der Gesamtwert bleibt gleich.</p>':'<summary>So teilst du auf</summary><p>Ziehe einen großen Punkt ins kleinere Nachbarhaus. Er wird dort zu zehn kleineren Punkten. Tippe die Punkte an, die du wegnehmen möchtest.</p>';elements.placeValueActions.append(help);
  }
  const current=placeValueNumber(s.counts);
  elements.placeValueReading.innerHTML=`Deine Darstellung: <strong>${formatNumber(current)}</strong><small>${s.counts.map((count,index)=>`${count} ${PLACE_SHORT[index]}`).join(' · ')}</small>`;
  renderPlaceValueTray();
}
function renderPlaceValueTray(){
  elements.placeValueTray.replaceChildren();
  const s=placeValueState;
  const adding=(s.mode==='plus'||s.mode==='times')&&s.comparing&&!s.locked;
  elements.placeValueTray.classList.toggle('hidden',s.mode!=='build'&&!adding);
  if(adding&&s.mode==='times'){
    const button=document.createElement('button');
    button.type='button';
    button.className='secondary-button place-plus-add';
    button.textContent=`Eine Gruppe mit ${s.secondNumber} Punkten dazulegen (${s.remainingGroups} übrig)`;
    button.disabled=!s.remainingGroups;
    button.addEventListener('click',()=>{
      if(s.locked||!s.remainingGroups)return;
      const slots=getWorkshopSlots(3);
      for(let point=0;point<s.secondNumber;point++)addWorkshopSlot(slots);
      s.counts[3]+=s.secondNumber;
      s.remainingGroups--;
      renderPlaceValue();
      (elements.placeValueTray.querySelector('button:enabled')||elements.placeValueCheck).focus();
    });
    elements.placeValueTray.append(button);
    return;
  }
  if(adding){
    const title=document.createElement('p');
    title.textContent='Zieh die Punkte ins passende Haus.';
    const supply=document.createElement('div');
    supply.className='plus-token-supply';
    supply.setAttribute('role','group');
    supply.setAttribute('aria-label','Punktevorrat zum Dazulegen');
    for(let index=0;index<4;index++){
      const count=s.remainingAddends[index];
      const button=document.createElement('button');
      button.type='button';
      button.className='place-tray-token plus-supply-token';
      button.dataset.placeAdd=index;
      button.disabled=!count;
      button.setAttribute('aria-label',`${PLACE_NAMES[index]} mit dem Wert ${formatNumber(PLACE_VALUES[index])}, ${count} zum Dazulegen`);
      const remaining=document.createElement('small');
      remaining.className='plus-supply-count';
      remaining.textContent=`×${count}`;
      button.append(makePlaceToken(index),remaining);
      button.addEventListener('click',event=>{
        if(event.detail===0)addPlusPoint(index,true);
      });
      enablePlaceTokenDrag(button,index,()=>addPlusPoint(index),false);
      supply.append(button);
    }
    elements.placeValueTray.append(title,supply);
    return;
  }
  if(s.mode!=='build')return;
  PLACE_SHORT.forEach((short,index)=>{
    if(index<s.houseRange[0]||index>s.houseRange[1])return;
    const row=document.createElement('div');row.className='place-tray-row';
    const label=document.createElement('small');label.textContent=PLACE_NAMES[index];row.append(label);
    const strip=document.createElement('div');strip.className='place-tray-strip';
    for(let i=0;i<6;i+=1){
      const token=document.createElement('button');token.type='button';token.className='place-tray-token';
      token.append(makePlaceToken(index));
      token.addEventListener('click',event=>{if(event.detail===0)addPlaceSlot(index)});
      enablePlaceTokenDrag(token,index);
      strip.append(token);
    }
    row.append(strip);
    elements.placeValueTray.append(row);
  });
}
function addPlusPoint(index,focus=false){
  const s=placeValueState;
  if(s.mode!=='plus'||!s.comparing||s.locked||!s.remainingAddends[index])return;
  addWorkshopSlot(getWorkshopSlots(index));
  s.counts[index]++;
  s.remainingAddends[index]--;
  renderPlaceValue();
  if(focus){
    const next=elements.placeValueTray.querySelector(`[data-place-add="${index}"]:enabled`);
    (next||elements.placeValueTray.querySelector('button:enabled')||elements.placeValueCheck).focus();
  }
}
function dropPositionInHouse(house,clientX,clientY){
  const field=house.querySelector('.place-field');const rect=field.getBoundingClientRect();
  return{x:Math.max(6,Math.min(88,((clientX-rect.left)/rect.width)*100)),y:Math.max(6,Math.min(88,((clientY-rect.top)/rect.height)*100))};
}
function enableHouseDrop(house,index){
  house.addEventListener('dragover',event=>{event.preventDefault();house.classList.add('drag-over')});
  house.addEventListener('dragleave',()=>house.classList.remove('drag-over'));
  house.addEventListener('drop',event=>{event.preventDefault();house.classList.remove('drag-over');const dragged=Number(event.dataTransfer.getData('text/plain'));if(dragged===index)addPlaceSlot(index,dropPositionInHouse(house,event.clientX,event.clientY));else flashPlaceMismatch(house,index)});
}
function flashPlaceMismatch(house,index){elements.placeValueFeedback.textContent=`Das gehört nicht hierher – das ist ein ${PLACE_NAMES[index]}-Punkt.`;elements.placeValueFeedback.className='feedback wrong';house.classList.add('shake');window.setTimeout(()=>house.classList.remove('shake'),400)}
function enablePlaceTokenDrag(token,index,place=position=>addPlaceSlot(index,position),tapToPlace=true){
  let origin=null,ghost=null,moved=false;
  function clear(){ghost?.remove();ghost=null;origin=null}
  token.addEventListener('pointerdown',event=>{if(placeValueState.locked||token.disabled||event.button!==0)return;event.preventDefault();origin={x:event.clientX,y:event.clientY};moved=false;token.setPointerCapture(event.pointerId)});
  token.addEventListener('pointermove',event=>{
    if(!origin)return;if(Math.hypot(event.clientX-origin.x,event.clientY-origin.y)>8)moved=true;if(!moved)return;
    if(!ghost){ghost=document.createElement('div');ghost.className='place-token-ghost';ghost.append(makePlaceToken(index));document.body.append(ghost)}
    ghost.style.left=`${event.clientX}px`;ghost.style.top=`${event.clientY}px`;
  });
  token.addEventListener('pointerup',event=>{
    if(!origin)return;const dragged=moved,house=document.elementFromPoint(event.clientX,event.clientY)?.closest('.place-house');clear();
    if(!dragged){if(tapToPlace)place();return}
    if(house){const target=Number(house.dataset.placeIndex);if(target===index)place(dropPositionInHouse(house,event.clientX,event.clientY));else flashPlaceMismatch(house,target)}
  });
  token.addEventListener('pointercancel',clear);token.addEventListener('lostpointercapture',clear);
}

function selectPlaceToken(index,ordinal){
  const s=placeValueState;if(s.locked)return;
  if(s.mode==='minus'){removePlaceCount(index,ordinal);return}
  if(s.selectedPlace!==index){s.selectedPlace=index;s.selectedTokens=[]}
  const at=s.selectedTokens.indexOf(ordinal);if(at<0)s.selectedTokens.push(ordinal);else s.selectedTokens.splice(at,1);
  renderPlaceValue();
}
function exchangePlaceSelection(from,amount,to,position){
  const s=placeValueState;if(s.locked||!amount||s.counts[from]<amount)return false;
  const splitting=to===from+1&&amount===1&&s.mode!=='trade'&&s.mode!=='plus'&&s.mode!=='times';
  const bundling=to===from-1&&amount===10;
  if(!splitting&&!bundling){
    elements.placeValueFeedback.textContent=s.mode!=='minus'?'Wähle genau zehn gleiche Punkte und bringe sie ins größere Nachbarhaus. Bereits gebündelte Punkte bleiben dort.':'Zum Aufteilen gehört ein Punkt ins nächstkleinere Haus. Zum Bündeln gehören genau zehn gleiche Punkte ins nächstgrößere Haus.';elements.placeValueFeedback.className='feedback wrong';return false;
  }
  const added=splitting?10:1;
  if(isArithmeticWorkshop(s.mode)){
    const source=getWorkshopSlots(from);
    const destination=getWorkshopSlots(to);
    if(splitting){
      const spot=position??source.indexOf(true);
      if(!source[spot])return false;
      source[spot]=false;
      destination.unshift(...Array(10).fill(true));
    }else{
      const selected=s.mode!=='minus'?s.selectedTokens:source.map((filled,index)=>filled?index:-1).filter(index=>index>=0).slice(0,10);
      if(selected.length!==10||selected.some(index=>!source[index]))return false;
      selected.forEach(index=>{source[index]=false});
      addWorkshopSlot(destination);
    }
  }
  s.counts[from]-=amount;s.counts[to]+=added;
  s.selectedTokens=[];s.selectedPlace=null;
  elements.placeValueFeedback.textContent=to>from?`1 ${PLACE_SHORT[from]} = 10 ${PLACE_SHORT[to]} · Der Wert bleibt gleich.`:`10 ${PLACE_SHORT[from]} = 1 ${PLACE_SHORT[to]} · Der Wert bleibt gleich.`;
  elements.placeValueFeedback.className='feedback correct';renderPlaceValue();return true;
}
function enablePlaceExchangeDrag(token,index,ordinal){
  let origin=null,ghost=null,moved=false;
  const clear=()=>{ghost?.remove();ghost=null;origin=null};
  token.addEventListener('pointerdown',event=>{
    if(placeValueState.locked)return;event.preventDefault();origin={x:event.clientX,y:event.clientY};moved=false;token.setPointerCapture(event.pointerId);
  });
  token.addEventListener('pointermove',event=>{
    if(!origin)return;
    if(Math.hypot(event.clientX-origin.x,event.clientY-origin.y)>8)moved=true;
    if(!moved)return;
    if(!ghost){ghost=document.createElement('div');ghost.className='place-token-ghost';ghost.append(makePlaceToken(index));const amount=placeValueState.selectedPlace===index&&placeValueState.selectedTokens.includes(ordinal)?placeValueState.selectedTokens.length:1;if(amount>1){const badge=document.createElement('b');badge.textContent=amount;ghost.append(badge)}document.body.append(ghost)}
    ghost.style.left=`${event.clientX}px`;ghost.style.top=`${event.clientY}px`;
  });
  token.addEventListener('pointerup',event=>{
    if(!origin)return;
    const dragged=moved,target=document.elementFromPoint(event.clientX,event.clientY)?.closest('.place-house');
    clear();
    if(dragged){if(target){const s=placeValueState,amount=s.selectedPlace===index&&s.selectedTokens.includes(ordinal)?s.selectedTokens.length:1;exchangePlaceSelection(index,amount,Number(target.dataset.placeIndex),ordinal)}}
    else selectPlaceToken(index,ordinal);
  });
  token.addEventListener('pointercancel',clear);token.addEventListener('lostpointercapture',clear);
  token.addEventListener('click',event=>{if(event.detail===0)selectPlaceToken(index,ordinal)});
  token.addEventListener('keydown',event=>{if(event.key==='ArrowRight'&&index<3){event.preventDefault();exchangePlaceSelection(index,1,index+1,ordinal)}});
}
function tradePlace(from){return exchangePlaceSelection(from,10,from-1)}
function untradePlace(from){return exchangePlaceSelection(from,1,from+1)}
function openWorkshopHouses(){
  const s=placeValueState;
  s.comparing=true;
  elements.placeValueInstruction.textContent=s.mode==='plus'?'Zieh die Punkte des zweiten Summanden ins passende Haus. Bündle, sobald zehn gleiche Punkte zusammenkommen.'
    :s.mode==='times'?'Lege die Gruppen nacheinander dazu und bündle zehn Einer zu einem Zehner.'
    :'Nimm die passenden Punkte weg und vergleiche, was übrig bleibt, mit deinem Ergebnis.';
  renderPlaceValue();
}

function checkPlaceValue(){
  const s=placeValueState;
  if(s.locked)return;
  if(isArithmeticWorkshop(s.mode)){
    if(!s.answer){
      elements.placeValueFeedback.textContent='Gib dein Ergebnis ein.';
      elements.placeValueFeedback.className='feedback wrong';
      return;
    }
    const correct=Number(s.answer)===s.target;
    if(!s.firstAnswerRecorded){
      s.firstAnswerRecorded=true;
      s.firstAnswer=s.answer;
      recordWorkshopAnswer(!s.comparing&&correct);
      saveProfiles();
    }
    if(!s.comparing){
      if(s.mode==='minus'){
        elements.placeValueFeedback.textContent='';
        openWorkshopHouses();
        return;
      }
      if(correct){completePlaceValue();return}
    }
    if(!correct){
      elements.placeValueFeedback.textContent='Dein Ergebnis stimmt noch nicht. Rechne noch einmal nach oder nutze die Häuser.';
      elements.placeValueFeedback.className='feedback wrong';
      return;
    }
    if((s.mode==='plus'&&s.remainingAddends.some(Boolean))||(s.mode==='times'&&s.remainingGroups)){
      elements.placeValueFeedback.textContent='Lege zuerst alle Punkte dazu.';
      elements.placeValueFeedback.className='feedback wrong';
      return;
    }
  }
  const rightValue=placeValueNumber(s.counts)===s.target;
  const correctRepresentation=s.mode==='trade'?s.counts.every((count,index)=>count===s.goalCounts[index]):!isArithmeticWorkshop(s.mode)||s.counts.every(count=>count<10);
  if(!rightValue||!correctRepresentation){
    elements.placeValueFeedback.textContent=!rightValue?(s.mode==='minus'?'Vergleiche, wie viel du schon weggenommen hast, mit der Aufgabe.':'Der Wert stimmt noch nicht. Achte darauf, in welchem Haus ein Punkt liegt.'):'Der Wert stimmt, aber du kannst noch zehn gleiche Punkte gegen einen größeren tauschen.';
    elements.placeValueFeedback.className='feedback wrong';return;
  }
  completePlaceValue();
}
function completePlaceValue(){
  const s=placeValueState;
  s.locked=true;s.score+=1;s.question+=1;elements.placeValueScore.textContent=s.score;
  if(isArithmeticWorkshop(s.mode)){
    const comparison=Number(s.firstAnswer)===s.target?'Dein erstes Ergebnis stimmt!':`Dein erstes Ergebnis war ${formatNumber(Number(s.firstAnswer))}.`;
    elements.placeValueFeedback.textContent=`${s.mode==='times'?s.multiplier:formatNumber(s.startValue)} ${s.mode==='times'?'×':s.mode==='plus'?'+':'−'} ${formatNumber(s.secondNumber)} = ${formatNumber(s.target)}. ${comparison}`;
    renderWorkshopAnswer();
  }else elements.placeValueFeedback.textContent='Richtig gebaut – jede Stelle hat ihren Wert! ✨';
  elements.placeValueFeedback.className='feedback correct';
  const profile=getProfile();
  if(profile&&!teacherPreview){
    if(isArithmeticWorkshop(s.mode)){
      const stats=workshopPractice(profile,s.range,s.mode);
      stats.solved=(stats.solved??stats.correct)+1;
    }
    addAreaStars(profile,'stellenwert',1);incrementActivity('placeValue');saveProfiles();renderProfileHeader();
  }
  window.setTimeout(()=>{
    if(placeValueState===s&&!screens.placeValue.classList.contains('hidden'))nextPlaceValueQuestion();
  },isArithmeticWorkshop(s.mode)?1450:850);
}
function resetPlaceValue(){
  const s=placeValueState;
  if(s.locked)return;
  if(!s.comparing)s.answer='';
  s.counts=[...s.initial];s.workshopSlots=[];s.selectedPlace=null;s.selectedTokens=[];
  if(s.mode==='build')s.positions=[[],[],[],[]];
  if(s.mode==='plus')s.remainingAddends=[...s.initialAddends];
  if(s.mode==='times')s.remainingGroups=s.multiplier;
  elements.placeValueFeedback.textContent='Noch einmal von vorne.';
  elements.placeValueFeedback.className='feedback';renderPlaceValue();
}
function finishPlaceValueGame(){elements.placeValueFinalScore.textContent=placeValueState.score;elements.placeValueFinishText.textContent=`${placeValueState.score} von 6 Stellenwert-Aufgaben geschafft.`;showScreen('placeValueFinish');maybeShowLevelUp()}
function startFamilyGame(mode='exact'){familyState={mode,question:0,score:0,selected:[],choices:[],locked:false};elements.familyPairs.textContent='0/6';elements.familyKind.textContent=mode==='exact'?'Mal ↔ Geteilt ohne Rest':'Geteilt mit Rest';showScreen('family');nextFamilyQuestion()}
function nextFamilyQuestion(){const s=familyState;if(s.question>=6)return finishFamilyGame();s.selected=[];s.locked=false;elements.familyPairs.textContent=`${s.score}/6`;elements.familyFeedback.textContent='';elements.familyFeedback.className='feedback';if(s.mode==='exact'){const a=randomInt(2,10),b=randomInt(2,10),result=a*b;s.source=`${Array(a).fill(b).join(' + ')} = ${result}`;elements.familyPrompt.textContent='Wähle Mal-Aufgabe und Geteilt-Aufgabe, die diesen Weg beschreiben.';s.choices=shuffled([{text:`${a} × ${b} = ${result}`,correct:true,label:'Mal-Aufgabe'},{text:`${result} ÷ ${a} = ${b}`,correct:true,label:'Geteilt-Aufgabe'},{text:`${a} × ${Math.max(1,b-1)} = ${a*Math.max(1,b-1)}`,correct:false,label:'Mal-Aufgabe'},{text:`${result} ÷ ${b} = ${a+1}`,correct:false,label:'Geteilt-Aufgabe'}])}else{const divisor=randomInt(2,9),quotient=randomInt(2,9),remainder=randomInt(1,divisor-1),total=divisor*quotient+remainder;s.source=`${total} Murmeln werden auf ${divisor} Kinder verteilt. Es bleiben ${remainder} Murmel(n) übrig.`;elements.familyPrompt.textContent='Wähle die Geteilt-Aufgabe und den Malweg mit Rest.';s.choices=shuffled([{text:`${total} ÷ ${divisor} = ${quotient} Rest ${remainder}`,correct:true,label:'Geteilt-Aufgabe'},{text:`${quotient} × ${divisor} + ${remainder} = ${total}`,correct:true,label:'Malweg mit Rest'},{text:`${total} ÷ ${divisor} = ${quotient+1}`,correct:false,label:'Geteilt-Aufgabe'},{text:`${quotient} × ${divisor} = ${total}`,correct:false,label:'Malweg'}])}renderFamilyChoices()}
function renderFamilyChoices(){elements.familyGrid.replaceChildren();familyState.choices.forEach((choice,index)=>{const button=document.createElement('button');button.type='button';button.className=`family-choice${familyState.selected.includes(index)?' selected':''}`;button.disabled=familyState.locked;button.innerHTML=`<small>${choice.label}</small><strong>${choice.text}</strong>`;button.addEventListener('click',()=>chooseFamilyPath(index));elements.familyGrid.append(button)})}
function chooseFamilyPath(index){const s=familyState;if(s.locked||s.selected.includes(index))return;s.selected.push(index);renderFamilyChoices();if(s.selected.length<2)return;const correct=s.selected.every(choiceIndex=>s.choices[choiceIndex].correct);if(correct){s.locked=true;s.score+=1;s.question+=1;elements.familyPairs.textContent=`${s.score}/6`;elements.familyFeedback.textContent='Genau, diese beiden Wege gehören zusammen! ✨';elements.familyFeedback.className='feedback correct';const profile=getProfile();if(profile&&!teacherPreview){addAreaStars(profile,'mal',1);addAreaStars(profile,'geteilt',1);incrementActivity('family');saveProfiles();renderProfileHeader()}window.setTimeout(nextFamilyQuestion,850)}else{s.locked=true;elements.familyFeedback.textContent='Schau noch einmal: Beide Karten müssen genau dieselbe Rechengeschichte beschreiben.';elements.familyFeedback.className='feedback wrong';window.setTimeout(()=>{s.selected=[];s.locked=false;renderFamilyChoices()},1100)}}
function finishFamilyGame(){elements.familyFinishText.textContent=familyState.mode==='exact'?`${familyState.score} von 6 Rechenfamilien ohne Rest verbunden.`:`${familyState.score} von 6 Rechenwege mit Rest richtig verbunden.`;showScreen('familyFinish');maybeShowLevelUp()}

const GAME_OPERATION_SYMBOLS={'+':'+','-':'−','*':'×','/':'÷'};
const GAME_OPERATION_DEFAULTS={duel:['*'],catch:['*'],pipe:['*','/'],race:['*','/']};
const gameSettings=new Map();

function getGameSettings(key){
  const settings=gameSettings.get(key);
  return {operations:[...(settings?.operations||GAME_OPERATION_DEFAULTS[key])],limit:settings?.limit||20,pending:[]};
}
function drawGameOperation(settings){
  if(!settings.pending.length)settings.pending=shuffled([...settings.operations]);
  return settings.pending.pop();
}
function needsGameRows(operations){return operations.some(operation=>operation==='*'||operation==='/')}
const GAME_PRACTICE_LIMITS=[10,20,50,100];
function gamePracticeKey(operation,limit){return `${operation}:${limit}`}
function adaptiveGameLimit(profile,operation,limit){
  const level=profile?.gamePractice?.[gamePracticeKey(operation,limit)]?.level||0;
  return Math.min(limit,GAME_PRACTICE_LIMITS[level]);
}
function recordGamePractice(profile,operation,limit,correct){
  if(!profile||teacherPreview||(operation!=='+'&&operation!=='-'))return;
  profile.gamePractice||={};
  const progress=profile.gamePractice[gamePracticeKey(operation,limit)]||={level:0,recent:[]};
  progress.recent.push(correct);
  if(progress.recent.length<5)return;
  const successes=progress.recent.filter(Boolean).length;
  if(successes>=4&&GAME_PRACTICE_LIMITS[progress.level]<limit)progress.level++;
  else if(successes<=1)progress.level=Math.max(0,progress.level-1);
  progress.recent=[];
}
function weakGameFact(rows){
  const facts=getProfile()?.facts;
  if(!facts||Math.random()>.45)return null;
  const weak=Object.entries(facts).filter(([key,stats])=>stats.wrong>0||stats.wrongLastTime)
    .map(([key])=>key.split('x').map(Number))
    .filter(([a,b])=>rows.includes(a)&&b>=1&&b<=10);
  return weak.length?weak[randomInt(0,weak.length-1)]:null;
}
function makeGameTask(operation,rows,limit){
  if(operation==='*'){
    const [a,b]=weakGameFact(rows)||[rows[randomInt(0,rows.length-1)],randomInt(1,10)];
    return {a,b,operation,result:a*b};
  }
  if(operation==='/'){
    const [b,result]=weakGameFact(rows)||[rows[randomInt(0,rows.length-1)],randomInt(1,10)];
    return {a:b*result,b,operation,result};
  }
  const total=randomInt(3,adaptiveGameLimit(getProfile(),operation,limit)),b=randomInt(1,total-1);
  return operation==='+'?{a:total-b,b,operation,result:total}:{a:total,b,operation,result:total-b};
}

function startRaceGame(){
  if(requestRows('race',startRaceGame,null,true))return;
  if(!getProfile())return showProfileSelection();
  if(!hasGameReward('race'))return;
  clearInterval(raceState.timer);
  raceState={score:0,timeLeft:60,a:2,b:2,operation:'*',result:4,answer:'',locked:false,timer:null,running:true,settings:getGameSettings('race'),rows:[...activeRows],correctByOp:{'+':0,'-':0,'*':0,'/':0}};
  elements.raceScore.textContent='0';elements.raceTimer.textContent='60';elements.raceProgress.style.width='100%';elements.raceFeedback.textContent='';elements.raceFeedback.className='feedback';
  showScreen('race');
  nextRaceQuestion();
  raceState.timer=window.setInterval(tickRaceTimer,1000);
}
function tickRaceTimer(){
  if(!raceState.running)return;
  raceState.timeLeft-=1;elements.raceTimer.textContent=String(Math.max(0,raceState.timeLeft));elements.raceProgress.style.width=`${Math.max(0,raceState.timeLeft)/60*100}%`;
  if(raceState.timeLeft<=0)finishRaceGame();
}
function nextRaceQuestion(){
  const prevA=raceState.a,prevB=raceState.b,prevOp=raceState.operation;
  const operation=drawGameOperation(raceState.settings);
  let task;
  for(let tries=0;tries<30;tries++){
    task=makeGameTask(operation,raceState.rows,raceState.settings.limit);
    if(prevOp!==operation||task.a!==prevA||task.b!==prevB)break;
  }
  Object.assign(raceState,task,{answer:'',locked:false});
  elements.raceA.textContent=task.a;elements.raceB.textContent=task.b;
  elements.raceOperator.textContent=GAME_OPERATION_SYMBOLS[operation];
  renderRaceAnswer();
}
function addRaceDigit(digit){if(raceState.locked||raceState.answer.length>=3||!raceState.running)return;raceState.answer+=digit;renderRaceAnswer()}
function removeRaceDigit(){if(raceState.locked)return;raceState.answer=raceState.answer.slice(0,-1);renderRaceAnswer()}
function renderRaceAnswer(){elements.raceAnswerZone.textContent=raceState.answer||'?';elements.raceAnswerZone.style.color=raceState.answer?'#6c4fe0':'#c1b5dd';elements.raceCheck.disabled=!raceState.answer||raceState.locked||!raceState.running}
function checkRaceAnswer(){
  if(!raceState.answer||raceState.locked||!raceState.running)return;
  raceState.locked=true;
  const correct=Number(raceState.answer)===raceState.result;
  recordGamePractice(getProfile(),raceState.operation,raceState.settings.limit,correct);
  if(raceState.operation==='+'||raceState.operation==='-')saveProfiles();
  if(correct){raceState.score+=1;raceState.correctByOp[raceState.operation]+=1;elements.raceScore.textContent=raceState.score;elements.raceFeedback.textContent='Richtig! ✨';elements.raceFeedback.className='feedback correct'}
  else{elements.raceFeedback.textContent=`Das waren ${raceState.result}.`;elements.raceFeedback.className='feedback wrong'}
  const round=raceState;
  window.setTimeout(()=>{if(raceState===round&&round.running)nextRaceQuestion()},correct?300:650);
}
function finishRaceGame(){
  raceState.running=false;clearInterval(raceState.timer);
  const profile=getProfile();if(profile&&!teacherPreview&&raceState.score>0){Object.entries(raceState.correctByOp).forEach(([operation,count])=>addAreaStars(profile,OP_TO_AREA[operation],Math.ceil(count/3)));incrementActivity('race');saveProfiles();renderProfileHeader()}
  elements.raceFinalScore.textContent=raceState.score;elements.raceFinishText.textContent=`Du hast in 60 Sekunden ${raceState.score} Aufgaben richtig gelöst.`;
  showScreen('raceFinish');
  maybeShowLevelUp();
}

const KING_BASE=[1,2,5,10];
const KING_DERIVE={3:{op:'add',x:2,y:1},4:{op:'double',x:2},6:{op:'add',x:5,y:1},7:{op:'add',x:5,y:2},8:{op:'sub',x:10,y:2},9:{op:'sub',x:10,y:1}};
function startKingTowerGame(){kingTowerState={question:0,score:0,a:6,b:7,target:42,rule:null,tiles:[],selected:[],op:null,locked:false};elements.kingTowerScore.textContent='0';showScreen('kingTower');nextKingTowerQuestion()}
function nextKingTowerQuestion(){
  if(kingTowerState.question>=8)return finishKingTowerGame();
  const s=kingTowerState;s.locked=false;s.selected=[];s.op=null;
  const multipliers=Object.keys(KING_DERIVE).map(Number);
  const prevA=s.a,prevB=s.b;let a,b,tries=0;
  do{a=multipliers[randomInt(0,multipliers.length-1)];b=randomInt(2,10);tries+=1}while(s.question>0&&tries<30&&a===prevA&&b===prevB);
  s.a=a;s.b=b;s.target=s.a*s.b;s.rule=KING_DERIVE[s.a];
  const correctMultipliers=s.rule.op==='double'?[s.rule.x]:[s.rule.x,s.rule.y];
  const distractorPool=shuffled(KING_BASE.filter(m=>!correctMultipliers.includes(m)));
  const tileMultipliers=shuffled([...new Set([...correctMultipliers,...distractorPool])]).slice(0,Math.max(4,correctMultipliers.length+2));
  s.tiles=tileMultipliers.map(m=>({mult:m,value:m*s.b}));
  elements.kingTowerA.textContent=s.a;elements.kingTowerB.textContent=s.b;
  elements.kingTowerInstruction.textContent=s.rule.op==='double'?`${s.a} ist doppelt so viel wie ${s.rule.x}. Wähle den Baustein, den du verdoppeln musst.`:`Welche zwei Bausteine ergeben zusammen ${s.a} × ${s.b}?`;
  elements.kingTowerProgress.style.width=`${s.question/8*100}%`;elements.kingTowerFeedback.textContent='';elements.kingTowerFeedback.className='feedback';
  renderKingTower();
}
function renderKingTower(){
  const s=kingTowerState;
  elements.kingTowerTiles.replaceChildren();
  s.tiles.forEach((tile,index)=>{
    const button=document.createElement('button');button.type='button';button.className=`king-tile${s.selected.includes(index)?' selected':''}`;
    button.innerHTML=`<strong>${tile.mult} × ${s.b}</strong><small>${tile.value}</small>`;
    button.addEventListener('click',()=>toggleKingTile(index));
    elements.kingTowerTiles.append(button);
  });
  elements.kingTowerOps.replaceChildren();
  const opDefs=s.rule.op==='double'?[{key:'double',label:'verdoppeln (×2)'}]:[{key:'add',label:'+'},{key:'sub',label:'−'}];
  opDefs.forEach(def=>{const button=document.createElement('button');button.type='button';button.className=`king-op${s.op===def.key?' selected':''}`;button.textContent=def.label;button.addEventListener('click',()=>{if(s.locked)return;s.op=def.key;renderKingTower()});elements.kingTowerOps.append(button)});
  const needed=s.rule.op==='double'?1:2;
  const ready=s.selected.length===needed&&s.op;
  if(ready){
    const chosen=s.selected.map(index=>s.tiles[index]);
    const sum=s.op==='double'?chosen[0].value*2:s.op==='add'?chosen[0].value+chosen[1].value:Math.abs(chosen[0].value-chosen[1].value);
    elements.kingTowerSum.textContent=s.op==='double'?`${chosen[0].mult} × ${s.b} verdoppelt = ${sum}`:`${chosen[0].mult} × ${s.b} ${s.op==='add'?'+':'−'} ${chosen[1].mult} × ${s.b} = ${sum}`;
  }else elements.kingTowerSum.textContent='';
  elements.kingTowerCheck.disabled=!ready||s.locked;
}
function toggleKingTile(index){
  const s=kingTowerState;if(s.locked)return;
  const needed=s.rule.op==='double'?1:2;
  if(s.selected.includes(index)){s.selected=s.selected.filter(i=>i!==index)}
  else{if(s.selected.length>=needed)s.selected.shift();s.selected.push(index)}
  renderKingTower();
}
function checkKingTower(){
  const s=kingTowerState;if(s.locked)return;
  const needed=s.rule.op==='double'?1:2;
  if(s.selected.length!==needed||!s.op)return;
  const chosen=s.selected.map(index=>s.tiles[index]);
  const sum=s.op==='double'?chosen[0].value*2:s.op==='add'?chosen[0].value+chosen[1].value:Math.abs(chosen[0].value-chosen[1].value);
  if(sum!==s.target){elements.kingTowerFeedback.textContent=`Noch nicht. ${s.a} × ${s.b} ist ${s.target} – probiere andere Bausteine oder ein anderes Rechenzeichen.`;elements.kingTowerFeedback.className='feedback wrong';return}
  s.locked=true;s.score+=1;s.question+=1;elements.kingTowerScore.textContent=s.score;
  elements.kingTowerFeedback.textContent=`Genau: ${s.a} × ${s.b} = ${s.target}! ✨`;elements.kingTowerFeedback.className='feedback correct';
  const profile=getProfile();if(profile&&!teacherPreview){addAreaStars(profile,'mal',1);incrementActivity('kingTower');saveProfiles();renderProfileHeader()}
  window.setTimeout(nextKingTowerQuestion,1000);
}
function finishKingTowerGame(){elements.kingTowerFinalScore.textContent=kingTowerState.score;elements.kingTowerFinishText.textContent=`${kingTowerState.score} von 8 Türmen richtig gebaut.`;showScreen('kingTowerFinish');maybeShowLevelUp()}

function startNeighborGame(){
  if(requestRows('neighbor',startNeighborGame))return;neighborState={question:0,score:0,a:4,b:8,target:32,helperB:7,helperResult:28,op:'+',answer:'',opChosen:null,locked:false};elements.neighborScore.textContent='0';showScreen('neighbor');nextNeighborQuestion()}
function nextNeighborQuestion(){
  if(neighborState.question>=8)return finishNeighborGame();
  const s=neighborState;s.locked=false;s.answer='';s.opChosen=null;
  const prevA=s.a,prevB=s.b;let a,b,tries=0;
  do{a=pickRow();b=randomInt(2,10);tries+=1}while(s.question>0&&tries<30&&a===prevA&&b===prevB);
  s.a=a;s.b=b;s.target=s.a*s.b;
  if(s.b>2){s.helperB=s.b-1;s.op='+'}else{s.helperB=s.b+1;s.op='-'}
  s.helperResult=s.a*s.helperB;
  elements.neighborKnownEquation.textContent=`${s.a} × ${s.helperB} = ${s.helperResult}`;
  elements.neighborTargetEquation.textContent=`${s.a} × ${s.b} = ?`;
  elements.neighborProgress.style.width=`${s.question/8*100}%`;elements.neighborFeedback.textContent='';elements.neighborFeedback.className='feedback';
  renderNeighbor();
}
function renderNeighbor(){
  const s=neighborState;
  elements.neighborOpChoice.replaceChildren();
  [{key:'+',label:`+ ${s.a}`},{key:'-',label:`− ${s.a}`}].forEach(def=>{
    const button=document.createElement('button');button.type='button';button.className=`neighbor-op${s.opChosen===def.key?' selected':''}`;button.textContent=def.label;
    button.addEventListener('click',()=>{if(s.locked)return;s.opChosen=def.key;renderNeighbor()});
    elements.neighborOpChoice.append(button);
  });
  elements.neighborAnswerZone.textContent=s.answer||'?';elements.neighborAnswerZone.style.color=s.answer?'#6c4fe0':'#c1b5dd';
  elements.neighborCheck.disabled=!s.opChosen||!s.answer||s.locked;
}
function addNeighborDigit(digit){if(neighborState.locked||!neighborState.opChosen||neighborState.answer.length>=3)return;neighborState.answer+=digit;renderNeighbor()}
function removeNeighborDigit(){if(neighborState.locked)return;neighborState.answer=neighborState.answer.slice(0,-1);renderNeighbor()}
function checkNeighbor(){
  const s=neighborState;if(s.locked||!s.opChosen||!s.answer)return;
  const opRight=s.opChosen===s.op;
  const numberRight=Number(s.answer)===s.target;
  if(!opRight||!numberRight){
    elements.neighborFeedback.textContent=!opRight?`Schau genau hin: wird ${s.a} × ${s.b} größer oder kleiner als ${s.a} × ${s.helperB}?`:`Rechne noch einmal: ${s.helperResult} ${s.op} ${s.a}.`;
    elements.neighborFeedback.className='feedback wrong';return;
  }
  s.locked=true;s.score+=1;s.question+=1;elements.neighborScore.textContent=s.score;
  elements.neighborFeedback.textContent=`Genau: ${s.helperResult} ${s.op} ${s.a} = ${s.target}! ✨`;elements.neighborFeedback.className='feedback correct';
  const profile=getProfile();if(profile&&!teacherPreview){addAreaStars(profile,'mal',1);incrementActivity('neighbor');saveProfiles();renderProfileHeader()}
  window.setTimeout(nextNeighborQuestion,1000);
}
function finishNeighborGame(){elements.neighborFinalScore.textContent=neighborState.score;elements.neighborFinishText.textContent=`${neighborState.score} von 8 Nachbaraufgaben richtig genutzt.`;showScreen('neighborFinish');maybeShowLevelUp()}

function startDoubleChainGame(){
  if(requestRows('doubleChain',startDoubleChainGame))return;doubleChainState={question:0,score:0,n:2,direction:'up',step:0,values:[0,0,0],answer:'',locked:false};elements.doubleChainScore.textContent='0';showScreen('doubleChain');nextDoubleChainQuestion()}
function nextDoubleChainQuestion(){
  if(doubleChainState.question>=6)return finishDoubleChainGame();
  const s=doubleChainState;s.locked=false;s.answer='';s.step=0;
  const prevN=s.n,prevDirection=s.direction;let n,direction,tries=0;
  do{n=pickRow();direction=Math.random()<.5?'up':'down';tries+=1}while(s.question>0&&tries<30&&n===prevN&&direction===prevDirection);
  s.n=n;s.direction=direction;
  elements.doubleChainDirection.textContent=s.direction==='up'?'Verdopple weiter':'Halbiere weiter';
  elements.doubleChainProgress.style.width=`${s.question/6*100}%`;elements.doubleChainFeedback.textContent='';elements.doubleChainFeedback.className='feedback';
  renderDoubleChain();
}
function renderDoubleChain(){
  const s=doubleChainState;
  const mults=s.direction==='up'?[2,4,8]:[8,4,2];
  elements.doubleChainLinks.replaceChildren();
  mults.forEach((mult,index)=>{
    const link=document.createElement('div');
    const known=index<=s.step;
    link.className=`double-chain-link${known?' known':''}${index===s.step+1?' next':''}`;
    link.innerHTML=`<small>${s.n} × ${mult}</small><strong>${known?mult*s.n:'?'}</strong>`;
    elements.doubleChainLinks.append(link);
  });
  const currentMult=mults[s.step],nextMult=mults[s.step+1];
  const knownValue=currentMult*s.n;
  elements.doubleChainInstruction.textContent=s.direction==='up'?`Du weißt ${s.n} × ${currentMult} = ${knownValue}. Verdopple das Ergebnis für ${s.n} × ${nextMult}.`:`Du weißt ${s.n} × ${currentMult} = ${knownValue}. Halbiere das Ergebnis für ${s.n} × ${nextMult}.`;
  elements.doubleChainAnswerZone.textContent=s.answer||'?';elements.doubleChainAnswerZone.style.color=s.answer?'#6c4fe0':'#c1b5dd';
  elements.doubleChainCheck.disabled=!s.answer||s.locked;
}
function addDoubleChainDigit(digit){if(doubleChainState.locked||doubleChainState.answer.length>=3)return;doubleChainState.answer+=digit;renderDoubleChain()}
function removeDoubleChainDigit(){if(doubleChainState.locked)return;doubleChainState.answer=doubleChainState.answer.slice(0,-1);renderDoubleChain()}
function checkDoubleChain(){
  const s=doubleChainState;if(s.locked||!s.answer)return;
  const mults=s.direction==='up'?[2,4,8]:[8,4,2];
  const nextMult=mults[s.step+1];const expected=nextMult*s.n;
  if(Number(s.answer)!==expected){
    elements.doubleChainFeedback.textContent=s.direction==='up'?`Noch nicht. Verdopple ${mults[s.step]*s.n} noch einmal.`:`Noch nicht. Halbiere ${mults[s.step]*s.n} noch einmal.`;
    elements.doubleChainFeedback.className='feedback wrong';return;
  }
  s.step+=1;s.answer='';
  if(s.step>=mults.length-1){
    s.locked=true;s.score+=1;s.question+=1;elements.doubleChainScore.textContent=s.score;
    elements.doubleChainFeedback.textContent='Ganze Kette richtig verkettet! ✨';elements.doubleChainFeedback.className='feedback correct';
    const profile=getProfile();if(profile&&!teacherPreview){addAreaStars(profile,'mal',1);incrementActivity('doubleChain');saveProfiles();renderProfileHeader()}
    renderDoubleChain();
    window.setTimeout(nextDoubleChainQuestion,1100);
    return;
  }
  elements.doubleChainFeedback.textContent='Genau! Weiter geht’s.';elements.doubleChainFeedback.className='feedback correct';
  renderDoubleChain();
}
function finishDoubleChainGame(){elements.doubleChainFinalScore.textContent=doubleChainState.score;elements.doubleChainFinishText.textContent=`${doubleChainState.score} von 6 Ketten geschafft.`;showScreen('doubleChainFinish');maybeShowLevelUp()}

const practiceRows={times:new Set(),division:new Set()};
function renderPracticeRows(kind){
  const grid=kind==='times'?elements.modeGrid:elements.divisionModeGrid;
  grid.replaceChildren();
  for(let row=1;row<=10;row++){
    const button=document.createElement('button');button.type='button';button.className='mode-button';
    button.innerHTML=kind==='times'?`${row}<small>er-Reihe</small>`:`÷ ${row}<small>durch ${row}</small>`;
    button.classList.toggle('selected',practiceRows[kind].has(row));button.setAttribute('aria-pressed',String(practiceRows[kind].has(row)));
    button.addEventListener('click',()=>{const rows=practiceRows[kind];rows.has(row)?rows.delete(row):rows.add(row);renderPracticeRows(kind)});
    grid.append(button);
  }
  document.querySelector(`#${kind==='times'?'times':'division'}SelectionStatus`).textContent=practiceRows[kind].size?`${[...practiceRows[kind]].sort((a,b)=>a-b).join(', ')} · ${practiceRows[kind].size} Reihen ausgewählt`:'Wähle mindestens eine Reihe oder Gemischt.';
  (kind==='times'?elements.mixedMode:elements.divisionMixed).setAttribute('aria-pressed',String(practiceRows[kind].size===10));
}
function selectMixedPractice(kind){practiceRows[kind]=new Set(Array.from({length:10},(_,i)=>i+1));renderPracticeRows(kind)}
function continuePractice(kind){
  if(!practiceRows[kind].size){renderPracticeRows(kind);return}
  const rows=[...practiceRows[kind]].sort((a,b)=>a-b);
  rowsByGame.set(kind,rows);
  if(kind==='times'){activeRows=[...rows];startGame('mixed')}
  else startDivisionGame('selected');
}
renderPracticeRows('times');renderPracticeRows('division');

for(let row=1;row<=10;row+=1){const button=document.createElement('button');button.type='button';button.className='mode-button';button.innerHTML=`${row}<small>er-Reihe</small>`;button.setAttribute('aria-label',`${row}er-Reihe auffangen`);button.addEventListener('click',()=>startCatchGame(row));elements.catchModeGrid.append(button)}

for (let digit = 0; digit <= 9; digit += 1) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'number-tile';
  tile.textContent = digit;
  tile.dataset.digit = digit;
  tile.setAttribute('aria-label', `Ziffer ${digit} einsetzen`);
  tile.draggable = true;
  tile.addEventListener('click', () => addDigit(String(digit)));
  tile.addEventListener('dragstart', (event) => event.dataTransfer.setData('text/plain', String(digit)));
  addPointerDrag(tile);
  elements.numberTray.append(tile);
}


for (let digit = 0; digit <= 9; digit += 1) {
  const tile = document.createElement('button'); tile.type='button'; tile.className='number-tile'; tile.textContent=digit; tile.dataset.digit=digit; tile.draggable=true;
  tile.addEventListener('click',()=>addDivisionDigit(String(digit))); tile.addEventListener('dragstart',(event)=>event.dataTransfer.setData('text/plain',String(digit)));
  addPointerDrag(tile,elements.divisionAnswerZone,addDivisionDigit); elements.divisionNumberTray.append(tile);
}
for(let digit=0;digit<=9;digit+=1){const tile=document.createElement('button');tile.type='button';tile.className='number-tile';tile.textContent=digit;tile.dataset.digit=digit;tile.draggable=true;tile.addEventListener('click',()=>addConceptDigit(String(digit)));tile.addEventListener('dragstart',event=>event.dataTransfer.setData('text/plain',String(digit)));addPointerDrag(tile,elements.conceptAnswerZone,addConceptDigit);elements.conceptNumberTray.append(tile)}
for(let digit=0;digit<=9;digit+=1){const tile=document.createElement('button');tile.type='button';tile.className='number-tile';tile.textContent=digit;tile.dataset.digit=digit;tile.draggable=true;tile.addEventListener('click',()=>addRaceDigit(String(digit)));tile.addEventListener('dragstart',event=>event.dataTransfer.setData('text/plain',String(digit)));addPointerDrag(tile,elements.raceAnswerZone,addRaceDigit);elements.raceNumberTray.append(tile)}
for(let digit=0;digit<=9;digit+=1){const tile=document.createElement('button');tile.type='button';tile.className='number-tile';tile.textContent=digit;tile.dataset.digit=digit;tile.draggable=true;tile.addEventListener('click',()=>addNeighborDigit(String(digit)));tile.addEventListener('dragstart',event=>event.dataTransfer.setData('text/plain',String(digit)));addPointerDrag(tile,elements.neighborAnswerZone,addNeighborDigit);elements.neighborNumberTray.append(tile)}
for(let digit=0;digit<=9;digit+=1){const tile=document.createElement('button');tile.type='button';tile.className='number-tile';tile.textContent=digit;tile.dataset.digit=digit;tile.draggable=true;tile.addEventListener('click',()=>addDoubleChainDigit(String(digit)));tile.addEventListener('dragstart',event=>event.dataTransfer.setData('text/plain',String(digit)));addPointerDrag(tile,elements.doubleChainAnswerZone,addDoubleChainDigit);elements.doubleChainNumberTray.append(tile)}

function openShopWorld() {
  const profile = getProfile();
  if (!profile) return showProfileSelection();
  const level = getRewardLevel(profile);
  elements.worldEmoji.innerHTML=profileAvatarArt(profile); elements.worldLevel.textContent = level; elements.shopLevelLabel.textContent = `Dein Laden · Level ${level}`;
  const size = level >= gameRewardLevel('stock') ? 4 : level >= gameRewardLevel('checkout') ? 3 : level >= gameRewardLevel('bakery') ? 2 : 1;
  elements.shopBuilding.className = `shop-building size-${size}`;
  const nextStation=GAME_REWARDS.find(item=>['bakery','checkout','stock'].includes(item.id)&&item.level>level);
  const nextArea=nextStation?`${nextStation.name} öffnet auf Level ${nextStation.level}.`:'Der ganze Laden ist geöffnet!';
  elements.shopInstruction.textContent = `Wo möchtest du heute helfen? ${nextArea}`;
  document.querySelectorAll('.store-station').forEach((station) => {
    station.dataset.level=station.dataset.station==='fruit'?1:gameRewardLevel(station.dataset.station);
    const unlocked = level >= Number(station.dataset.level) || teacherPreview;
    station.disabled = !unlocked; station.classList.toggle('locked', !unlocked);
    station.querySelector('small').textContent = unlocked ? 'offen' : `ab Level ${station.dataset.level}`;
  });
  showScreen('shopWorld');
}

function startShopGame(station = shopState.station || 'fruit') {
  if(requestRows('shop',()=>startShopGame(station)))return;
  if (!getProfile()) return showProfileSelection();
  if(station!=='fruit'&&!hasGameReward(station))return;
  const profile=getProfile(),saved=profile.shopPractice?.rounds?.[station];
  shopState=!teacherPreview&&saved?.total===SHOP_QUESTIONS?{...saved,profileId:profile.id}:{question:0,score:0,task:null,operationChosen:false,locked:false,hadHelp:false,operations:makeOperationRound(),station,profileId:profile.id};
  elements.shopScore.textContent=shopState.score;showScreen('shop');
  if(saved?.total===SHOP_QUESTIONS&&!teacherPreview&&!shopState.locked&&shopState.task)renderShopQuestion();else nextShopQuestion();
}

function makeOperationRound() {
  const profile = getProfile();
  const operations = ['+','-','*','/'];
  const ranked = [...operations].sort((left, right) => {
    const difficulty = (operation) => {
      const stats = profile?.operations?.[operation];
      return stats?.attempts ? stats.wrong / stats.attempts : .5;
    };
    return difficulty(right) - difficulty(left);
  });
  const round = shuffled([...operations, ...operations]);
  for (let i = 1; i < round.length; i += 1) {
    if (round[i] !== round[i - 1]) continue;
    const swapIndex = round.findIndex((op, j) => j > i && op !== round[i]);
    if (swapIndex !== -1) [round[i], round[swapIndex]] = [round[swapIndex], round[i]];
  }
  return round;
}

function nextShopQuestion() {
  if (shopState.question >= SHOP_QUESTIONS) return finishShopGame();
  shopState.task = makeShopTask(shopState.operations[shopState.question], shopState.station);
  shopState.operationChosen = false; shopState.locked = false; shopState.hadHelp = false;
  renderShopQuestion();saveShopRound();
}
function renderShopQuestion(){
  document.getElementById('shopRoundLabel').textContent=`Geschichte ${shopState.question+1} von ${SHOP_QUESTIONS}`;
  elements.shopStory.textContent = shopState.task.story;
  elements.shopPreviewA.textContent = shopState.task.a; elements.shopPreviewB.textContent = shopState.task.b;
  elements.shopScene.textContent = shopState.task.scene;
  elements.shopProgress.style.width = `${(shopState.question / SHOP_QUESTIONS) * 100}%`;
  elements.shopFeedback.textContent = ''; elements.shopFeedback.className = 'feedback';
  elements.operationChoices.classList.remove('hidden');
  elements.operationChoices.querySelectorAll('button').forEach(button=>{
    button.disabled=false;button.classList.remove('chosen','wrong','hidden');
  });
}

const STATION_STORIES = {
  fruit: {
    '+': (a,b) => `In deinem Korb liegen ${a} Äpfel. Du legst noch ${b} Äpfel dazu. Wie viele sind jetzt im Korb?`,
    '-': (a,b) => `Im Regal stehen ${a} Birnen. ${b} werden verkauft. Wie viele stehen noch dort?`,
    '*': (a,b) => `Du packst ${a} Tüten. In jede Tüte kommen ${b} Äpfel. Wie viele Äpfel sind das zusammen?`,
    '/': (a,b) => `Du verteilst ${a} Erdbeeren gleichmäßig auf ${b} Schalen. Wie viele kommen in jede Schale?`,
  },
  bakery: {
    '+': (a,b) => `Im Korb liegen ${a} Brötchen. Du legst noch ${b} dazu. Wie viele sind es jetzt?`,
    '-': (a,b) => `Im Regal liegen ${a} Brezeln. ${b} werden verkauft. Wie viele bleiben übrig?`,
    '*': (a,b) => `Du kaufst ${a} Tüten. In jeder Tüte sind ${b} Brezeln. Wie viele Brezeln sind es zusammen?`,
    '/': (a,b) => `${a} Croissants werden gerecht auf ${b} Backbleche verteilt. Wie viele kommen auf jedes Blech?`,
  },
  checkout: {
    '+': (a,b) => `Du hast ${a} Euro und bekommst noch ${b} Euro dazu. Wie viel Geld hast du jetzt?`,
    '-': (a,b) => `Du hast ${a} Euro. Beim Einkaufen gibst du ${b} Euro aus. Wie viel bleibt übrig?`,
    '*': (a,b) => `Eine Packung kostet ${b} Euro. Du kaufst ${a} Packungen. Wie viel musst du bezahlen?`,
    '/': (a,b) => `${a} Euro werden gerecht auf ${b} Kinder verteilt. Wie viel bekommt jedes Kind?`,
  },
  stock: {
    '+': (a,b) => `Im Lager stehen ${a} Kartons. Es kommen noch ${b} dazu. Wie viele stehen jetzt dort?`,
    '-': (a,b) => `Im Lager stehen ${a} Dosen. ${b} werden ausgeliefert. Wie viele bleiben übrig?`,
    '*': (a,b) => `Du stapelst ${a} Kisten. In jede Kiste passen ${b} Dosen. Wie viele Dosen sind das zusammen?`,
    '/': (a,b) => `${a} Dosen werden gleichmäßig auf ${b} Regale verteilt. Wie viele kommen in jedes Regal?`,
  },
};
function makeShopTask(operation, station = 'fruit') {
  let a; let b; let result;
  if (operation === '+') { a = randomInt(3, 20); b = randomInt(2, 15); result = a + b; }
  else if (operation === '-') { a = randomInt(10, 30); b = randomInt(2, a - 2); result = a - b; }
  else if (operation === '*') { a = pickRow(); b = randomInt(2, 10); result = a * b; }
  else { b = pickRow(); result = randomInt(2, 10); a = b * result; }
  const stationScenes = { fruit: '🍎 🍐 🍓', bakery: '🥨 🥖 🥐', checkout: '🛒 🧾 🪙', stock: '📦 🥫 🪜' };
  const stationNames = { fruit: 'Am Obststand', bakery: 'In der Bäckerei', checkout: 'An der Kasse', stock: 'Im Lager' };
  const story = STATION_STORIES[station][operation](a, b);
  return { operation, a, b, result, story: `${stationNames[station]}: ${story}`, scene: stationScenes[station] };
}

function chooseShopOperation(operation, button) {
  if (shopState.operationChosen || shopState.locked) return;
  if (operation !== shopState.task.operation) {
    shopState.hadHelp = true;
    button.classList.add('wrong');
    elements.shopFeedback.textContent = operationHint(shopState.task.operation);
    elements.shopFeedback.className = 'feedback wrong';
    rememberOperation(false);saveShopRound();
    return;
  }
  shopState.operationChosen = true; button.classList.add('chosen'); rememberOperation(true);
  elements.operationChoices.querySelectorAll('button').forEach((item) => { item.disabled = true; });
  completeShopTask();
}

function operationHint(operation) {
  return { '+': 'Achte auf „dazu“ oder „jetzt zusammen“: Die Menge wird größer.', '-': 'Achte auf „ausgeben“, „verkauft“ oder „übrig“: Die Menge wird kleiner.', '*': 'Es gibt mehrere gleich große Packungen oder Gruppen.', '/': 'Eine Menge wird gleichmäßig oder gerecht verteilt.' }[operation];
}

function completeShopTask() {
  if(shopState.locked)return;
  shopState.locked = true; shopState.question += 1;
  if (!shopState.hadHelp) shopState.score += 1;
  const profile = getProfile(); if (profile) { addAreaStars(profile,OP_TO_AREA[shopState.task.operation],1); saveProfiles(); renderProfileHeader(); }
  incrementActivity('shop'); saveProfiles();
  elements.shopScore.textContent = shopState.score; elements.shopProgress.style.width = `${(shopState.question / SHOP_QUESTIONS) * 100}%`;
  elements.shopFeedback.textContent = shopState.hadHelp ? 'Geschafft – gut nachgedacht! 💪' : 'Geschichte richtig verstanden! ✨'; elements.shopFeedback.className = 'feedback correct';
  saveShopRound();
  if(shopState.question>=SHOP_QUESTIONS)return finishShopGame();
  const round=shopState;
  window.setTimeout(()=>{if(shopState===round&&getProfile()?.id===round.profileId&&!screens.shop.classList.contains('hidden'))nextShopQuestion()},750);
}

function rememberOperation(correct) {
  const profile = getProfile(); if (!profile) return;
  profile.operations ||= {}; const key = shopState.task.operation;
  profile.operations[key] ||= { attempts: 0, correct: 0, wrong: 0 };
  profile.operations[key].attempts += 1; profile.operations[key][correct ? 'correct' : 'wrong'] += 1; saveProfiles();
}

function saveShopRound(){
  const profile=getProfile();if(!profile||teacherPreview||profile.id!==shopState.profileId)return;
  profile.shopPractice||={rounds:{}};profile.shopPractice.rounds||={};
  profile.shopPractice.rounds[shopState.station]={...shopState,total:SHOP_QUESTIONS};saveProfiles();
}
function finishShopGame() {
  const profile=getProfile();
  if(profile&&profile.id===shopState.profileId&&!teacherPreview){
    profile.shopPractice||={rounds:{}};profile.shopPractice.rounds||={};
    delete profile.shopPractice.rounds[shopState.station];
    profile.shopPractice.lastRound={solved:SHOP_QUESTIONS,score:shopState.score,station:shopState.station};saveProfiles();
  }
  elements.shopFinalScore.textContent = shopState.score;
  elements.shopFinishText.textContent = shopState.score === SHOP_QUESTIONS ? 'Du hast jede Geschichte sofort richtig verstanden!' : `${shopState.score} von ${SHOP_QUESTIONS} Geschichten hast du ganz ohne Hilfe gelöst.`;
  showScreen('shopFinish');
  maybeShowLevelUp();
}

function startCatchGame(mode='mixed') {
  if(!hasGameReward('catch'))return;
  if(requestRows('catch',()=>startCatchGame('mixed'),typeof mode==='number'?[mode]:null,true))return;
  clearCatchBubbles();cancelAnimationFrame(catchState.frame);
  catchState = { question: 0, score: 0, a: 2, b: 2, mode, settings:getGameSettings('catch'), levelPoints:{answers:0,stars:0,bombs:0}, rows:[...activeRows], queue: [], y: -75, x: 0, basketX: 0, lastTime: 0, frame: 0, running: true, mistake: false, bubbles: [] };
  elements.catchScore.textContent = '0'; elements.catchProgress.style.width = '0%';
  showScreen('catch');
  requestAnimationFrame(() => {
    catchState.basketX = Math.max(0, (elements.catchArena.clientWidth - 76) / 2);
    moveBasket(catchState.basketX); elements.fallingAnswer.style.display='none'; nextCatchWaveQuestion();
  });
}

function nextCatchWaveQuestion(){
  if(!catchState.running)return;
  if(catchState.question>=10)return finishCatchGame();
  clearCatchBubbles();
  const operation=drawGameOperation(catchState.settings);
  if(operation==='*'){
    const previous=state.mode;state.mode=catchState.mode;
    const [a,b]=chooseAdaptiveFact();state.mode=previous;
    Object.assign(catchState,{a,b,operation,result:a*b});
  }else Object.assign(catchState,makeGameTask(operation,catchState.rows,catchState.settings.limit));
  catchState.mistake=false;
  const question=`${catchState.a} ${GAME_OPERATION_SYMBOLS[operation]} ${catchState.b}`;
  elements.catchQuestion.textContent=question;
  elements.catchQuestionBoard.textContent=`${question} = ?`;
  elements.catchFeedback.textContent='Fange nur die richtige Lösung – die Bombe nicht!';
  spawnCatchWave();
}
function spawnCatchWave(){
  if(!catchState.running)return;
  clearCatchBubbles();
  const correct=catchState.result;
  const extra=Math.random();
  const bonus=extra<.16?{value:'⭐',star:true}:extra<.71?{value:'💣',bomb:true}:null;
  const values=new Set([correct]);
  while(values.size<(bonus?3:4))values.add(Math.max(1,correct+randomInt(-12,12)));
  const drops=shuffled([...values].map(value=>({value,correct:value===correct})).concat(bonus?[bonus]:[]));
  const laneWidth=elements.catchArena.clientWidth/drops.length;
  drops.forEach((drop,index)=>{
    const node=document.createElement('div');
    node.className=`falling-answer multi-answer${drop.bomb?' bomb':drop.star?' catch-star':''}`;
    node.textContent=drop.value;
    elements.catchArena.append(node);
    const bubble={node,...drop,x:index*laneWidth+(laneWidth-62)/2,y:-80-randomInt(0,125),speed:.15+randomInt(0,4)/100+catchState.question*.005};
    node.style.left=`${bubble.x}px`;node.style.top=`${bubble.y}px`;catchState.bubbles.push(bubble);
  });
  catchState.lastTime=performance.now();cancelAnimationFrame(catchState.frame);catchState.frame=requestAnimationFrame(animateCatchWave);
}
function bubbleIsInBasket(bubble){const basketTop=elements.catchArena.clientHeight-79;const basketMouth=basketTop+30;const bubbleCenter=bubble.y+31;return bubbleCenter>=basketMouth&&bubbleCenter<=basketMouth+30&&Math.abs((bubble.x+31)-(catchState.basketX+38))<50}
function animateCatchWave(time){
  if(!catchState.running||screens.catch.classList.contains('hidden'))return;
  const delta=Math.min(40,time-catchState.lastTime);catchState.lastTime=time;
  for(const bubble of [...catchState.bubbles]){
    bubble.y+=delta*bubble.speed;bubble.node.style.top=`${bubble.y}px`;
    if(bubbleIsInBasket(bubble)){
      if(bubble.star){
        removeCatchBubble(bubble);
        elements.catchFeedback.textContent=addRoundLevelPoint(catchState,catchState.operation,'stars')?'⭐ +1 Levelpunkt!':'⭐ Bonusstern gefangen!';
      }else if(bubble.correct)return catchCorrectWave();
      else return failCatchWave(bubble);
    }else if(bubble.y>elements.catchArena.clientHeight)removeCatchBubble(bubble);
  }
  if(!catchState.bubbles.length){
    elements.catchFeedback.textContent='Die richtige Lösung ist vorbeigefallen – neue Welle!';
    return window.setTimeout(spawnCatchWave,350);
  }
  catchState.frame=requestAnimationFrame(animateCatchWave);
}
function catchCorrectWave(){
  catchState.question++;catchState.score++;
  recordGamePractice(getProfile(),catchState.operation,catchState.settings.limit,true);
  incrementActivity('catch');
  if(catchState.operation==='*')rememberCatchFact();
  addRoundLevelPoint(catchState,catchState.operation,'answers');
  elements.catchScore.textContent=catchState.score;elements.catchProgress.style.width=`${catchState.question*10}%`;
  elements.catchFeedback.textContent='Richtig aufgefangen! ✨';
  clearCatchBubbles();window.setTimeout(nextCatchWaveQuestion,400);
}
function failCatchWave(bubble){
  catchState.question++;catchState.mistake=true;
  const lost=bubble.bomb&&addRoundLevelPoint(catchState,catchState.operation,'bombs');
  if(bubble.bomb){
    catchState.score=Math.max(0,catchState.score-1);
    elements.catchScore.textContent=catchState.score;
  }else{
    recordGamePractice(getProfile(),catchState.operation,catchState.settings.limit,false);
    if(catchState.operation==='*')rememberCatchFact(false);
    else saveProfiles();
  }
  const message=bubble.bomb?(lost?'💣 −1 Levelpunkt':'💣 Das war die Bombe!'):`${bubble.value} passt nicht zur Aufgabe.`;
  elements.catchProgress.style.width=`${catchState.question*10}%`;flashCatchError(message);
  elements.catchFeedback.textContent=message;
  clearCatchBubbles();window.setTimeout(nextCatchWaveQuestion,700);
}
function removeCatchBubble(bubble){bubble.node.remove();catchState.bubbles=catchState.bubbles.filter(item=>item!==bubble)}
function clearCatchBubbles(){catchState.bubbles.forEach(bubble=>bubble.node.remove());catchState.bubbles=[];cancelAnimationFrame(catchState.frame)}

function nextCatchQuestion() {
  if (!catchState.running) return;
  if (catchState.question >= 10) return finishCatchGame();
  const previousMode = state.mode; state.mode = 'mixed';
  [catchState.a, catchState.b] = chooseAdaptiveFact(); state.mode = previousMode;
  const correct = catchState.a * catchState.b;
  const answers = new Set([correct]);
  while (answers.size < 4) answers.add(Math.max(1, correct + randomInt(-9, 9)));
  catchState.queue = shuffled([...answers]); catchState.mistake = false;
  elements.catchQuestion.textContent = `${catchState.a} × ${catchState.b}`;
  elements.catchFeedback.textContent = 'Fange nur die richtige Lösung!';
  launchCatchAnswer();
}

function launchCatchAnswer() {
  if (!catchState.queue.length) {
    const correct = catchState.a * catchState.b;
    catchState.queue = shuffled([correct, Math.max(1,correct-2), correct+3]);
  }
  const value = catchState.queue.shift();
  elements.fallingAnswer.textContent = value; elements.fallingAnswer.dataset.correct = String(value === catchState.a * catchState.b);
  catchState.y = -75; catchState.x = randomInt(8, Math.max(8, elements.catchArena.clientWidth - 76));
  elements.fallingAnswer.style.left = `${catchState.x}px`; elements.fallingAnswer.style.top = `${catchState.y}px`;
  catchState.lastTime = performance.now(); cancelAnimationFrame(catchState.frame); catchState.frame = requestAnimationFrame(animateCatch);
}

function animateCatch(time) {
  if (!catchState.running || screens.catch.classList.contains('hidden')) return;
  const delta = Math.min(40, time - catchState.lastTime); catchState.lastTime = time;
  catchState.y += delta * (0.105 + Math.min(getAreaLevel(getProfile(),'mal'), 15) * .003);
  elements.fallingAnswer.style.top = `${catchState.y}px`;
  const catchLine = elements.catchArena.clientHeight - 95;
  if (catchState.y + 62 >= catchLine && catchState.y <= catchLine + 48 && Math.abs((catchState.x + 34) - (catchState.basketX + 38)) < 60) return catchBubble();
  if (catchState.y > elements.catchArena.clientHeight) return missBubble();
  catchState.frame = requestAnimationFrame(animateCatch);
}

function catchBubble() {
  const correct = elements.fallingAnswer.dataset.correct === 'true';
  if (!correct) { catchState.mistake = true; elements.catchFeedback.textContent = 'Diese Lösung gehört nicht zur Aufgabe – weiter aufpassen!'; return window.setTimeout(launchCatchAnswer, 350); }
  catchState.question += 1; catchState.score += 1;
  const profile = getProfile(); if (profile) { addAreaStars(profile,'mal',1); saveProfiles(); renderProfileHeader(); }
  incrementActivity('catch'); saveProfiles();
  rememberCatchFact(); elements.catchScore.textContent = catchState.score; elements.catchProgress.style.width = `${catchState.question * 10}%`;
  elements.catchFeedback.textContent = 'Richtig aufgefangen! ✨'; window.setTimeout(nextCatchQuestion, 450);
}

function missBubble() {
  if (elements.fallingAnswer.dataset.correct === 'true') { catchState.mistake = true; elements.catchFeedback.textContent = 'Die richtige Lösung ist vorbeigefallen – sie kommt gleich wieder.'; catchState.queue.push(catchState.a * catchState.b); }
  launchCatchAnswer();
}

function rememberCatchFact(correct=true) {
  if(teacherPreview)return;
  const profile = getProfile(); if (!profile) return;
  const key = factKey(catchState.a, catchState.b); profile.facts[key] ||= { attempts:0, correct:0, wrong:0 };
  profile.facts[key].attempts += 1;
  if(correct)profile.facts[key].correct += 1;else profile.facts[key].wrong += 1;
  saveProfiles();
}

function moveBasket(x) {
  catchState.basketX = Math.max(0, Math.min(elements.catchArena.clientWidth - 76, x));
  elements.catchBasket.style.left = `${catchState.basketX}px`;
}

function finishCatchGame() {
  catchState.running = false; clearCatchBubbles(); cancelAnimationFrame(catchState.frame);
  const correct=teacherPreview?catchState.score:catchState.levelPoints?.answers??catchState.score;
  elements.catchFinalScore.textContent=catchState.score;
  elements.catchFinishText.textContent=`Du hast ${correct} von 10 Lösungen gefangen.`;
  renderRoundLevelPoints('catchLevelPoints',catchState);
  showScreen('catchFinish');
  maybeShowLevelUp();
}

function startPipeGame(){
  if(!hasGameReward('pipe'))return;
  if(requestRows('pipe',startPipeGame,null,true))return;
  clearPipeBubbles();cancelAnimationFrame(pipeState.frame);
  pipeState={question:0,score:0,a:2,b:2,op:'*',result:4,settings:getGameSettings('pipe'),levelPoints:{answers:0,stars:0,bombs:0},rows:[...activeRows],running:true,bubbles:[],pipesBusy:new Array(PIPE_COUNT).fill(false),lastTime:0,nextSpawnAt:0,frame:0};
  elements.pipeScore.textContent='0';elements.pipeProgress.style.width='0%';
  showScreen('pipe');
  buildPipeColumns();
  nextPipeQuestion();
}
function buildPipeColumns(){
  elements.pipeArena.replaceChildren();
  for(let i=0;i<PIPE_COUNT;i+=1){
    const column=document.createElement('div');column.className='pipe-column';
    const tube=document.createElement('div');tube.className='pipe-tube';tube.setAttribute('aria-hidden','true');
    column.append(tube);elements.pipeArena.append(column);
  }
}
function nextPipeQuestion(){
  if(!pipeState.running)return;
  if(pipeState.question>=8)return finishPipeGame();
  clearPipeBubbles();
  const prevA=pipeState.a,prevB=pipeState.b,prevOp=pipeState.op;
  const op=drawGameOperation(pipeState.settings);
  let task;
  for(let tries=0;tries<30;tries++){
    task=makeGameTask(op,pipeState.rows,pipeState.settings.limit);
    if(prevOp!==op||task.a!==prevA||task.b!==prevB)break;
  }
  Object.assign(pipeState,{op,a:task.a,b:task.b,result:task.result,tracked:false});
  elements.pipeQuestionBoard.textContent=`${task.a} ${GAME_OPERATION_SYMBOLS[op]} ${task.b} = ?`;
  elements.pipeFeedback.textContent='Klick auf die richtige Lösung – nicht auf die Bombe!';elements.pipeFeedback.className='pipe-feedback';
  pipeState.lastTime=performance.now();pipeState.nextSpawnAt=200;
  cancelAnimationFrame(pipeState.frame);
  pipeState.frame=requestAnimationFrame(animatePipeArena);
}
function animatePipeArena(time){
  if(!pipeState.running||screens.pipe.classList.contains('hidden'))return;
  const delta=Math.min(40,time-pipeState.lastTime);pipeState.lastTime=time;
  pipeState.nextSpawnAt-=delta;
  if(pipeState.nextSpawnAt<=0){trySpawnPipeBubble();pipeState.nextSpawnAt=420+randomInt(0,380)}
  for(const bubble of [...pipeState.bubbles]){
    const level=Math.min(getAreaLevel(getProfile(),'mal'),12);const travel=Math.max(44,bubble.node.parentElement.clientHeight-62);
    if(bubble.direction===0){if(time>=bubble.pauseUntil)bubble.direction=-1;else continue}
    bubble.y+=delta*(.052+level*.0035)*bubble.direction;
    if(bubble.direction>0&&bubble.y>=travel){bubble.y=travel;bubble.direction=0;bubble.pauseUntil=time+Math.max(360,950-level*45)}
    else if(bubble.direction<0&&bubble.y<=0){removePipeBubble(bubble);continue}
    bubble.node.style.bottom=`${bubble.y}px`;
  }
  pipeState.frame=requestAnimationFrame(animatePipeArena);
}
function trySpawnPipeBubble(){
  const freeLanes=pipeState.pipesBusy.map((busy,i)=>busy?-1:i).filter(i=>i!==-1);
  if(!freeLanes.length)return;
  const lane=freeLanes[randomInt(0,freeLanes.length-1)];
  const isStar=Math.random()<0.03;
  const isBomb=!isStar&&Math.random()<0.22;
  let value=0,correct=false;
  if(!isBomb&&!isStar){
    const hasCorrectActive=pipeState.bubbles.some(b=>b.correct);
    if(!hasCorrectActive&&Math.random()<0.45){value=pipeState.result;correct=true}
    else{value=Math.max(1,pipeState.result+randomInt(-8,8));if(value===pipeState.result)value+=1}
  }
  const node=document.createElement('button');node.type='button';node.className=`pipe-bubble${isBomb?' pipe-bomb':''}${isStar?' pipe-star':''}`;node.textContent=isBomb?'💣':isStar?'⭐':value;
  const column=elements.pipeArena.children[lane];column.append(node);node.style.bottom='0px';
  const bubble={node,value,correct,isBomb,isStar,lane,y:0,direction:1,pauseUntil:0};
  node.addEventListener('click',()=>handlePipeBubbleClick(bubble));
  pipeState.bubbles.push(bubble);pipeState.pipesBusy[lane]=true;
}
function handlePipeBubbleClick(bubble){
  if(!pipeState.running||!pipeState.bubbles.includes(bubble))return;
  removePipeBubble(bubble);
  if(bubble.isStar)return catchPipeStar();
  if(bubble.correct)correctPipeClick();else wrongPipeClick(bubble.isBomb,bubble.value);
}
function removePipeBubble(bubble){
  bubble.node.remove();pipeState.pipesBusy[bubble.lane]=false;
  pipeState.bubbles=pipeState.bubbles.filter(item=>item!==bubble);
}
function clearPipeBubbles(){
  pipeState.bubbles.forEach(bubble=>bubble.node.remove());pipeState.bubbles=[];
  pipeState.pipesBusy=pipeState.pipesBusy.map(()=>false);
  cancelAnimationFrame(pipeState.frame);
}
function correctPipeClick(){
  pipeState.question+=1;pipeState.score+=1;
  trackPipePractice(true);
  incrementActivity('pipe');
  addRoundLevelPoint(pipeState,pipeState.op,'answers');
  elements.pipeScore.textContent=pipeState.score;elements.pipeProgress.style.width=`${pipeState.question/8*100}%`;
  elements.pipeFeedback.textContent='Richtig! ✨';elements.pipeFeedback.className='pipe-feedback correct';
  window.setTimeout(nextPipeQuestion,500);
}
function trackPipePractice(correct){
  if(pipeState.tracked)return;
  pipeState.tracked=true;
  recordGamePractice(getProfile(),pipeState.op,pipeState.settings.limit,correct);
}
function catchPipeStar(){
  elements.pipeFeedback.textContent=addRoundLevelPoint(pipeState,pipeState.op,'stars')?'⭐ +1 Levelpunkt!':'⭐ Bonusstern gefangen!';
  elements.pipeFeedback.className='pipe-feedback correct';
}
function wrongPipeClick(wasBomb,value){
  pipeState.score=Math.max(0,pipeState.score-1);
  elements.pipeScore.textContent=pipeState.score;
  if(wasBomb){
    const lost=addRoundLevelPoint(pipeState,pipeState.op,'bombs');
    elements.pipeFeedback.textContent=lost?'💥 Bombe! −1 Levelpunkt.':'💥 Das war die Bombe!';
  }else{
    trackPipePractice(false);saveProfiles();
    elements.pipeFeedback.textContent=`${value} passt nicht – schau nochmal auf die Aufgabe. −1 Rundenpunkt.`;
  }
  elements.pipeFeedback.className='pipe-feedback wrong';
  elements.pipeArena.classList.add('pipe-shake');
  window.setTimeout(()=>elements.pipeArena.classList.remove('pipe-shake'),350);
}
function finishPipeGame(){
  pipeState.running=false;clearPipeBubbles();
  elements.pipeFinalScore.textContent=pipeState.score;
  elements.pipeFinishText.textContent=`Du hast ${pipeState.question} von 8 Aufgaben aus den Rohren gerechnet.`;
  renderRoundLevelPoints('pipeLevelPoints',pipeState);
  showScreen('pipeFinish');
  maybeShowLevelUp();
}

function startDivisionGame(mode='understand'){ const rows=mode==='selected'?[...(rowsByGame.get('division')||practiceRows.division)]:typeof mode==='number'?[mode]:Array.from({length:10},(_,i)=>i+1);divisionState={rows,question:0,score:0,total:12,divisor:3,result:4,type:'share',answer:'',retry:0,locked:false,mode,conceptStep:0}; elements.divisionScore.textContent='0'; showScreen('division'); nextDivisionQuestion(); }
function nextDivisionQuestion(){
  if(divisionState.question>=10)return finishDivisionGame();
  const prevDivisor=divisionState.divisor,prevResult=divisionState.result;let divisor,result,tries=0;
  do{
    divisor=divisionState.mode==='understand'?randomInt(2,6):['mixed','selected'].includes(divisionState.mode)?divisionState.rows[randomInt(0,divisionState.rows.length-1)]:divisionState.mode;result=divisionState.mode==='understand'?randomInt(2,6):randomInt(1,10);
    tries+=1;
  }while(divisionState.question>0&&tries<30&&divisor===prevDivisor&&result===prevResult);
  divisionState.divisor=divisor;divisionState.result=result;divisionState.total=divisionState.divisor*divisionState.result;divisionState.type=divisionState.mode==='understand'?(divisionState.question%2===0?'share':'groups'):'fact';divisionState.answer='';divisionState.retry=0;divisionState.locked=false;divisionState.conceptStep=0;
  elements.divisionA.textContent=divisionState.total;elements.divisionB.textContent=divisionState.divisor;elements.divisionKind.textContent=divisionState.type==='share'?'Gerecht verteilen':'Gruppen bilden';
  elements.divisionKind.textContent=divisionState.type==='share'?'Gerecht verteilen':divisionState.type==='groups'?'Gruppen bilden':['mixed','selected'].includes(divisionState.mode)?`Geteilt durch ${divisionState.rows.join(', ')}`:`Geteilt durch ${divisionState.divisor}`;
  elements.divisionStory.textContent=divisionState.type==='share'?`${divisionState.total} Erdbeeren werden gerecht auf ${divisionState.divisor} Kinder verteilt. Wie viele bekommt jedes Kind?`:divisionState.type==='groups'?`Du hast ${divisionState.total} Erdbeeren. Jedes Kind bekommt ${divisionState.divisor}. Für wie viele Kinder reicht es?`:`Wie viel ist ${divisionState.total} geteilt durch ${divisionState.divisor}?`;
  elements.divisionObjects.replaceChildren();appendDiceGroup(elements.divisionObjects,divisionState.total,'🍓');
  const understanding=divisionState.mode==='understand';elements.divisionInverse.classList.toggle('hidden',!understanding);elements.divisionConceptControls.classList.toggle('hidden',!understanding);
  if(understanding)renderDivisionConcept();
  elements.divisionFeedback.textContent='';elements.divisionFeedback.className='feedback';elements.divisionProgress.style.width=`${divisionState.question*10}%`;renderDivisionAnswer();
}
function addDivisionDigit(digit){if(divisionState.locked||divisionState.answer.length>=2||(divisionState.mode==='understand'&&divisionState.conceptStep<divisionState.result))return;divisionState.answer+=digit;renderDivisionAnswer()}
function removeDivisionDigit(){if(divisionState.locked)return;divisionState.answer=divisionState.answer.slice(0,-1);renderDivisionAnswer()}
function renderDivisionAnswer(){elements.divisionAnswerZone.textContent=divisionState.answer||'?';elements.divisionAnswerZone.style.color=divisionState.answer?'#6c4fe0':'#c1b5dd';const conceptReady=divisionState.mode!=='understand'||divisionState.conceptStep>=divisionState.result;elements.divisionCheck.disabled=!divisionState.answer||divisionState.locked||!conceptReady}
function checkDivisionAnswer(){
  if(!divisionState.answer||divisionState.locked)return;
  if(Number(divisionState.answer)!==divisionState.result){divisionState.retry+=1;divisionState.answer='';elements.divisionFeedback.textContent=getDivisionHint();elements.divisionFeedback.className='feedback wrong';if(divisionState.type!=='fact')renderDivisionHelpGroups();renderDivisionAnswer();return}
  divisionState.locked=true;divisionState.question+=1;if(divisionState.retry===0)divisionState.score+=1;const profile=getProfile();if(profile){addAreaStars(profile,'geteilt',1);incrementActivity('division');saveProfiles();renderProfileHeader()}elements.divisionScore.textContent=divisionState.score;elements.divisionProgress.style.width=`${divisionState.question*10}%`;elements.divisionFeedback.textContent='Richtig geteilt! ✨';elements.divisionFeedback.className='feedback correct';window.setTimeout(nextDivisionQuestion,650)
}
function finishDivisionGame(){elements.divisionFinalScore.textContent=divisionState.score;elements.divisionFinishText.textContent=`${divisionState.score} von 10 Aufgaben hast du ohne Hilfe gelöst.`;showScreen('divisionFinish');maybeShowLevelUp()}
function getDivisionHint(){if(divisionState.retry>=2)return`${divisionState.total} ÷ ${divisionState.divisor} = ${divisionState.result}. Die Umkehraufgabe ist ${divisionState.divisor} × ${divisionState.result} = ${divisionState.total}. Gib das Ergebnis nun selbst ein.`;if(divisionState.type==='share')return`Gib jedem der ${divisionState.divisor} Kinder immer eine Erdbeere. Alle bekommen gleich viel. Denke auch rückwärts: ${divisionState.divisor} × ? = ${divisionState.total}.`;if(divisionState.type==='groups')return`Bilde aus den ${divisionState.total} Erdbeeren Päckchen mit jeweils ${divisionState.divisor}. Die Anzahl der Päckchen ist gesucht – Malnehmen setzt sie wieder zur Gesamtmenge zusammen.`;return`Denk rückwärts an das Einmaleins: ${divisionState.divisor} × ? = ${divisionState.total}.`}
function renderDivisionConcept(){
  const used=divisionState.conceptStep*divisionState.divisor;const remaining=divisionState.total-used;elements.divisionObjects.replaceChildren();
  const pool=document.createElement('div');pool.className='division-pool';const poolLabel=document.createElement('small');poolLabel.textContent='Noch zu verteilen';pool.append(poolLabel);const poolDice=document.createElement('div');poolDice.className='division-pool-dice';appendDiceGroup(poolDice,remaining,'🍓');pool.append(poolDice);elements.divisionObjects.append(pool);
  if(divisionState.type==='share')for(let child=0;child<divisionState.divisor;child+=1){const box=document.createElement('span');box.className='division-help-group';const label=document.createElement('small');label.textContent=`Kind ${child+1}`;box.append(label);const dice=document.createElement('div');dice.className='division-pool-dice';appendDiceGroup(dice,divisionState.conceptStep,'🍓');box.append(dice);elements.divisionObjects.append(box)}
  else for(let group=0;group<divisionState.conceptStep;group+=1){const box=document.createElement('span');box.className='division-help-group';const label=document.createElement('small');label.textContent=`Päckchen ${group+1}`;box.append(label);const dice=document.createElement('div');dice.className='division-pool-dice';appendDiceGroup(dice,divisionState.divisor,'🍓');box.append(dice);elements.divisionObjects.append(box)}
  const done=divisionState.conceptStep>=divisionState.result;elements.divisionInverseEquation.textContent=divisionState.type==='share'?`${divisionState.divisor} × ${divisionState.conceptStep} = ${used}`:`${divisionState.conceptStep} × ${divisionState.divisor} = ${used}`;
  elements.divisionConceptText.textContent=done?`Alle ${divisionState.total} Erdbeeren sind verteilt. Genau deshalb ist die Geteilt-Aufgabe die Umkehrung dieser Mal-Aufgabe.`:divisionState.type==='share'?`Gib jetzt jedem Kind genau eine Erdbeere. Danach haben alle weiterhin gleich viel.`:`Nimm jetzt ${divisionState.divisor} Erdbeeren und bilde daraus ein gleich großes Päckchen.`;
  elements.divisionConceptButton.textContent=done?'Fertig verteilt ✓':divisionState.type==='share'?'Je eine Erdbeere verteilen':`Ein ${divisionState.divisor}er-Päckchen bilden`;elements.divisionConceptButton.disabled=done;renderDivisionAnswer();
}
function advanceDivisionConcept(){if(divisionState.mode!=='understand'||divisionState.conceptStep>=divisionState.result)return;divisionState.conceptStep+=1;renderDivisionConcept()}
function renderDivisionHelpGroups(){elements.divisionObjects.replaceChildren();const groups=divisionState.type==='share'?divisionState.divisor:divisionState.result;const perGroup=divisionState.type==='share'?divisionState.result:divisionState.divisor;for(let group=0;group<groups;group+=1){const box=document.createElement('span');box.className='division-help-group';const label=document.createElement('small');label.textContent=divisionState.type==='share'?`Kind ${group+1}`:`Päckchen ${group+1}`;box.append(label);const dice=document.createElement('div');dice.className='division-pool-dice';appendDiceGroup(dice,perGroup,'🍓');box.append(dice);elements.divisionObjects.append(box)}const explanation=document.createElement('p');explanation.className='division-group-caption';explanation.textContent=divisionState.type==='share'?`${divisionState.total} Erdbeeren werden auf ${divisionState.divisor} gleich große Kinder-Gruppen aufgeteilt.`:`Aus ${divisionState.total} Erdbeeren werden Päckchen mit jeweils ${divisionState.divisor} Erdbeeren gebildet.`;elements.divisionObjects.append(explanation)}

function startGame(mode) {
  if(typeof mode==='number')activeRows=[mode];
  if (!getProfile()) return showProfileSelection();
  state = { mode, question: 0, score: 0, streak: 0, a: 2, b: 1, answer: '', locked: false, retryCount: 0, total: FREE_QUESTIONS, roundFacts:{} };
  elements.currentMode.textContent = activeRows.map(row=>`${row}er`).join(', ')+'-Reihen';
  elements.score.textContent = '0';
  elements.streakCount.textContent = '0';
  showScreen('game');
  nextQuestion();
}

function nextQuestion() {
  if (state.question >= state.total) return finishGame();
  state.answer = '';
  state.locked = false;
  state.retryCount = 0;
  [state.a, state.b] = chooseAdaptiveFact();
  elements.factorOne.textContent = state.a;
  elements.factorTwo.textContent = state.b;
  elements.feedback.textContent = '';
  elements.feedback.className = 'feedback';
  elements.progressBar.style.width = `${(state.question / state.total) * 100}%`;
  renderAnswer();
}

function addDigit(digit) {
  if (state.locked || state.answer.length >= 3) return;
  state.answer += digit;
  renderAnswer();
}

function removeDigit() {
  if (state.locked) return;
  state.answer = state.answer.slice(0, -1);
  renderAnswer();
}

function renderAnswer() {
  elements.answerZone.replaceChildren();
  if (!state.answer) {
    const placeholder = document.createElement('span');
    placeholder.textContent = '?';
    placeholder.style.color = '#c1b5dd';
    elements.answerZone.append(placeholder);
  } else {
    [...state.answer].forEach((digit) => {
      const span = document.createElement('span');
      span.className = 'answer-digit';
      span.textContent = digit;
      elements.answerZone.append(span);
    });
  }
  elements.checkButton.disabled = !state.answer || state.locked;
}

function checkAnswer() {
  if (!state.answer || state.locked) return;
  const correctAnswer = state.a * state.b;
  const wasCorrect = Number(state.answer) === correctAnswer;
  state.locked = true;

  if (wasCorrect) {
    const completedKey=factKey(state.a,state.b);state.roundFacts[completedKey]=(state.roundFacts[completedKey]||0)+1;
    state.question += 1;
    if (state.retryCount === 0) state.score += 1;
    state.streak += 1;
    elements.feedback.textContent = state.retryCount
      ? 'Jetzt stimmt es – gut drangeblieben! 💪'
      : ['Super gemacht! ✨', 'Genau richtig! ⭐', 'Toll gerechnet! 🎉'][randomInt(0, 2)];
    elements.feedback.classList.add('correct');
    rememberAnswer(true);

    elements.score.textContent = state.score;
    elements.streakCount.textContent = state.streak;
    elements.checkButton.disabled = true;
    elements.progressBar.style.width = `${(state.question / state.total) * 100}%`;
    window.setTimeout(nextQuestion, 650);
  } else {
    state.streak = 0;
    state.retryCount += 1;
    confidenceBoost = true;
    elements.feedback.textContent = getRetryHint();
    elements.feedback.classList.add('wrong');
    rememberAnswer(false);
    elements.streakCount.textContent = '0';
    elements.checkButton.disabled = true;
    window.setTimeout(prepareRetry, 900);
  }
}

function getRetryHint() {
  if (state.retryCount === 1) {
    if (state.a === 1 || state.b === 1) return 'Tipp: Wenn du mit 1 malnimmst, bleibt die andere Zahl gleich.';
    const sequence = Array.from({ length: state.a }, (_, index) => state.b * (index + 1));
    sequence[sequence.length - 1] = '?';
    return `Versuch es noch einmal. Tipp: Zähle in ${state.b}er-Schritten: ${sequence.join(', ')}`;
  }
  const answer = String(state.a * state.b);
  if (state.retryCount === 2) {
    if (answer.length === 1) return `Noch ein Tipp: Die Lösung liegt zwischen ${Math.max(0, Number(answer) - 2)} und ${Number(answer) + 2}.`;
    return `Noch ein Tipp: Die Lösung beginnt mit ${answer[0]} und hat ${answer.length} Stellen.`;
  }
  return `Präge dir den Malsatz kurz ein: ${state.a} × ${state.b} = ${answer}. Gib die Lösung nun selbst ein.`;
}

function prepareRetry() {
  state.answer = '';
  state.locked = false;
  renderAnswer();
}

function finishGame() {
  elements.finalScore.textContent = state.score;
  elements.finalTotal.textContent = `von ${state.total}`;
  elements.finishText.textContent = state.score === state.total ? 'Alle Aufgaben richtig – du bist ein Einmaleins-Profi!' : `Du hast ${state.score} von ${state.total} Aufgaben gleich beim ersten Versuch gelöst.`;
  showScreen('finish');
  maybeShowLevelUp();
}

function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = randomInt(0, index);
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function chooseAdaptiveFact() {
  const candidates = [];
  if (state.mode === 'mixed') {
    for (const a of activeRows) for (let b = 1; b <= 10; b += 1) candidates.push([a, b]);
  } else {
    for (let b = 1; b <= 10; b += 1) candidates.push([state.mode, b]);
  }
  const profile = getProfile();
  if (confidenceBoost && profile && Math.random() < .65) {
    const safeFacts = candidates.filter(([a, b]) => {
      const stats = profile.facts?.[factKey(a, b)];
      const shown=state.roundFacts?.[factKey(a,b)]||0;
      return stats && stats.attempts >= 2 && stats.correct / stats.attempts >= .75 && factKey(a, b) !== lastFact && shown<2 && !(state.mode==='mixed'&&shown>=1);
    });
    if (safeFacts.length) {
      const choice = safeFacts[randomInt(0, safeFacts.length - 1)];
      confidenceBoost = false;
      lastFact = factKey(...choice);
      return choice;
    }
  }
  confidenceBoost = false;
  const weighted = [];
  candidates.forEach(([a, b]) => {
    const stats = profile?.facts?.[factKey(a, b)] || { attempts: 0, correct: 0, wrong: 0 };
    const accuracy = stats.attempts ? stats.correct / stats.attempts : .55;
    // Unsichere Aufgaben häufiger, sichere Aufgaben weiterhin als Erfolgsmomente.
    let weight = stats.attempts === 0 ? 5 : 2 + Math.round((1 - accuracy) * 10) + Math.min(stats.wrong, 5);
    if (accuracy >= .8) weight += 2;
    if (factKey(a, b) === lastFact) weight = 0;
    const shown=state.roundFacts?.[factKey(a,b)]||0;if(shown>=2||(state.mode==='mixed'&&shown>=1))weight=0;
    for (let i = 0; i < weight; i += 1) weighted.push([a, b]);
  });
  const available=candidates.filter(([a,b])=>(state.roundFacts?.[factKey(a,b)]||0)<2);const choice = weighted[randomInt(0, weighted.length - 1)] || available[randomInt(0, available.length - 1)] || candidates[randomInt(0, candidates.length - 1)];
  lastFact = factKey(...choice);
  return choice;
}

function factKey(a, b) { return `${a}x${b}`; }

function rememberAnswer(correct) {
  if(teacherPreview)return;
  const profile = getProfile();
  if (!profile) return;
  const key = factKey(state.a, state.b);
  profile.facts[key] ||= { attempts: 0, correct: 0, wrong: 0 };
  profile.facts[key].attempts += 1;
  profile.facts[key][correct ? 'correct' : 'wrong'] += 1;
  if (correct) addAreaStars(profile, 'mal', 1);
  if (correct) incrementActivity('multiplication');
  saveProfiles();
  renderProfileHeader();
}

function incrementActivity(activity) {
  if(teacherPreview)return;
  const profile = getProfile(); if (!profile) return;
  profile.activityCounts ||= {}; profile.activityCounts[activity] = (profile.activityCounts[activity] || 0) + 1;
  renderStudentAssignment();
}

function renderStudentAssignment() {
  const profile = getProfile(); const assignment = profile?.assignment;
  const archived=assignment&&['kingTower','family'].includes(assignment.activity);
  elements.studentAssignment.classList.toggle('hidden', !assignment||archived);
  if (!assignment||archived) return;
  const names = { multiplication:'Einmaleins gemischt', division:'Geteilt rechnen', shop:'Einkaufsgeschichten', stories:'Rechengeschichten selbst lösen', catch:'Lösungen auffangen', family:'Rechenwege verbinden', placeValue:'Stellenwert-Werkstatt bis 10.000', numberLine:'Zahlenstrahl-Sprünge', race:'Tempo-Rennen', kingTower:'Königsaufgaben-Turm', neighbor:'Nachbaraufgaben-Domino', doubleChain:'Verdopplungskette' };
  const current = profile.activityCounts?.[assignment.activity] || 0;
  const done = Math.min(assignment.target, Math.max(0, current - assignment.baseline));
  elements.assignmentTitle.textContent = assignment.note || names[assignment.activity];
  elements.assignmentStatus.textContent = done >= assignment.target ? 'Geschafft! 🎉' : `${done} von ${assignment.target} Aufgaben erledigt`;
  elements.assignmentBar.style.width = `${(done / assignment.target) * 100}%`;
}

let teacherOnlineProfiles=null;
let teacherOnlineSecret=null;
function teacherProfiles(){return teacherOnlineProfiles||profiles}
function openTeacherArea() {
  elements.teacherProfileSelect.replaceChildren();
  teacherProfiles().forEach((profile) => { const option=document.createElement('option');option.value=profile.id;option.textContent=teacherOnlineProfiles?`${profile.name} · Level ${getRewardLevel(profile)} · Profil ${profile.cloudId.slice(0,8)} · ${profile.cloudUpdatedAt?new Date(profile.cloudUpdatedAt).toLocaleDateString('de-DE'):'–'}`:profile.name;elements.teacherProfileSelect.append(option); });
  const available=teacherProfiles();
  elements.teacherEmpty.classList.toggle('hidden', available.length > 0); elements.teacherContent.classList.toggle('hidden', !available.length);
  if (available.length) { elements.teacherProfileSelect.value = activeProfileId && available.some(p=>p.id===activeProfileId) ? activeProfileId : available[0].id; renderTeacherDashboard(); }
  showScreen('teacher');
}

function getTeacherProfile(){return teacherProfiles().find(profile=>profile.id===elements.teacherProfileSelect.value)}
async function loadAllTeacherProfiles(){
  const message=document.getElementById('teacherOnlineMessage'),button=document.getElementById('teacherLoadOnline');
  if(!cloudClient){message.textContent='Keine Online-Verbindung eingerichtet.';return}
  const secret=teacherOnlineSecret||window.prompt('Lehrpersonen-Schlüssel für alle Online-Profile:');if(!secret)return;
  button.disabled=true;message.textContent='Online-Profile werden geladen …';
  try{
    if(pendingCloudSaves.size)await flushCloudSaves();
    const {data,error}=await cloudClient.rpc('teacher_list_profiles',{p_secret:secret});
    if(error||!Array.isArray(data))throw Error('load');
    const loaded=data.map(row=>{const profile={...row.profile_data,id:row.id,cloudId:row.id,name:row.profile_name,cloudUpdatedAt:row.updated_at};migrateProfileAreas(profile);return profile});
    teacherOnlineSecret=secret;teacherOnlineProfiles=loaded;openTeacherArea();
    message.textContent=`${loaded.length} Online-Profile geladen.${pendingCloudSaves.size?' Auf diesem Gerät warten noch Änderungen auf Online-Sicherung.':''} Gleiche Namen werden mit Level und Profilkennung angezeigt. Stand: ${new Date().toLocaleTimeString('de-DE')}`;
  }catch{message.textContent='Profile konnten nicht geladen werden. Prüfe den Lehrpersonen-Schlüssel, die Verbindung und die Supabase-Einrichtung.'}finally{button.disabled=false}
}
async function saveOnlineTeacherChanges(profile,patch,message){
  try{
    const {data,error}=await cloudClient.rpc('teacher_update_profile',{p_id:profile.cloudId,p_secret:teacherOnlineSecret,p_patch:patch});
    if(error||!data){message.textContent='Nicht gespeichert. Bitte Verbindung und Lehrpersonen-Schlüssel prüfen.';return}
    Object.assign(profile,patch);message.textContent='Online gespeichert.';return true;
  }catch{message.textContent='Nicht gespeichert. Bitte erneut versuchen.'}
}
function renderTeacherDashboard(){
  document.getElementById('teacherResetMessage').textContent='';
  clearTeacherResetCode();
  const profile=getTeacherProfile();if(!profile)return;const facts=Object.entries(profile.facts||{});const attempts=facts.reduce((sum,[,s])=>sum+s.attempts,0);const correct=facts.reduce((sum,[,s])=>sum+s.correct,0);const accuracy=attempts?Math.round(correct/attempts*100):0;
  const totalStars=AREAS.reduce((sum,a)=>sum+(profile.areaStars?.[a]||0),0);
  elements.teacherStats.innerHTML=`<div><strong>${formatAreaLevels(profile)}</strong><small>${totalStars} Sterne gesamt</small></div><div><strong>${accuracy}%</strong><small>Einmaleins richtig</small></div><div><strong>${attempts}</strong><small>Einmaleins-Versuche</small></div>`;
  const weak=[...facts].filter(([,s])=>s.wrong>0).sort((a,b)=>(b[1].wrong/b[1].attempts)-(a[1].wrong/a[1].attempts)).slice(0,8);
  elements.weakFacts.innerHTML=weak.length?weak.map(([key,s])=>`<span>${key.replace('x',' × ')} <small>${s.wrong} Fehler</small></span>`).join(''):'<em>Noch keine schwierigen Aufgaben gespeichert.</em>';
  const labels={'+':'Plus','-':'Minus','*':'Mal','/':'Geteilt'};elements.operationStats.innerHTML=Object.entries(labels).map(([key,label])=>{const s=profile.operations?.[key];const value=s?.attempts?Math.round(s.correct/s.attempts*100):0;return`<div><span>${label}</span><i><b style="width:${value}%"></b></i><strong>${s?.attempts?`${value}%`:'–'}</strong></div>`}).join('');
  document.querySelectorAll('[data-minus-without-houses]').forEach(input=>{input.checked=profile.minusPractice?.[input.dataset.minusWithoutHouses]?.tryWithoutHouses===true;input.disabled=teacherPreview});
  document.getElementById('minusSettingsMessage').textContent='';
  renderExerciseDifficultySettings(profile);
  const assignment=profile.assignment;elements.assignmentActivity.value=assignment?.activity||'multiplication';elements.assignmentTarget.value=assignment?.target||10;elements.assignmentNote.value=assignment?.note||'';elements.teacherMessage.textContent='';
}

function saveTeacherMinusSettings(){
  const profile=getTeacherProfile();if(!profile||teacherPreview)return;
  const message=document.getElementById('minusSettingsMessage');
  if(teacherOnlineProfiles){
    const minusPractice=JSON.parse(JSON.stringify(profile.minusPractice||{}));
    document.querySelectorAll('[data-minus-without-houses]').forEach(input=>{const range=input.dataset.minusWithoutHouses;minusPractice[range]={...minusPractice[range],tryWithoutHouses:input.checked}});
    return saveOnlineTeacherChanges(profile,{minusPractice},message);
  }
  if(profile.cloudId&&!cloudPins.has(profile.cloudId)){
    message.textContent='Öffne dieses Profil zuerst mit seinem Passwort. Danach kannst du die Einstellung auch für andere Geräte speichern.';return;
  }
  document.querySelectorAll('[data-minus-without-houses]').forEach(input=>{
    minusLearning(profile,Number(input.dataset.minusWithoutHouses)).tryWithoutHouses=input.checked;
  });
  localStorage.setItem(STORAGE_KEY,JSON.stringify(profiles));scheduleCloudSync(profile);
  message.textContent=profile.cloudId?'Gespeichert. Wird automatisch mit den anderen Geräten synchronisiert.':'Gespeichert.';
}

function saveTeacherAssignment(){const profile=getTeacherProfile();if(!profile)return;if(teacherOnlineProfiles){const activity=elements.assignmentActivity.value;return saveOnlineTeacherChanges(profile,{assignment:{activity,target:Math.max(1,Number(elements.assignmentTarget.value)||10),note:elements.assignmentNote.value.trim(),baseline:profile.activityCounts?.[activity]||0}},elements.teacherMessage)}const activity=elements.assignmentActivity.value;profile.activityCounts||={};profile.assignment={activity,target:Math.max(1,Number(elements.assignmentTarget.value)||10),note:elements.assignmentNote.value.trim(),baseline:profile.activityCounts[activity]||0};saveProfiles(profile);elements.teacherMessage.textContent='Auftrag gespeichert.';elements.teacherMessage.className='feedback correct';if(profile.id===activeProfileId)renderStudentAssignment()}
function removeTeacherAssignment(){const profile=getTeacherProfile();if(!profile)return;if(teacherOnlineProfiles)return saveOnlineTeacherChanges(profile,{assignment:null},elements.teacherMessage);delete profile.assignment;saveProfiles(profile);elements.teacherMessage.textContent='Auftrag entfernt.';if(profile.id===activeProfileId)renderStudentAssignment()}

function loadProfiles() {
  let loaded;
  try { loaded = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { loaded = []; }
  loaded.forEach(migrateProfileAreas);
  return loaded;
}
function migrateProfileAreas(profile) {
  if (!profile.sharedLevelVersion) {
    const areas = profile.areaStars || {};
    const oldLevel = Math.max(1, ...AREAS.map(a => Math.floor((areas[a] || 0) / (a === 'mal' ? 40 : 20)) + 1));
    const total = AREAS.reduce((sum,a) => sum + (areas[a] || 0),0);
    profile.levelBonus = Math.max(0,(oldLevel-1)*50-total);
    profile.sharedLevelVersion = 1;
  }
  profile.areaRecent ||= Object.fromEntries(AREAS.map(a => [a, []]));
  if (profile.areaStars) return;
  profile.areaStars = {
    mal: Object.values(profile.facts || {}).reduce((sum, f) => sum + (f.correct || 0), 0) + (profile.concepts?.['*'] || 0),
    geteilt: (profile.activityCounts?.division || 0) + (profile.concepts?.['/'] || 0),
    plus: profile.concepts?.['+'] || 0,
    minus: profile.concepts?.['-'] || 0,
    stellenwert: (profile.activityCounts?.placeValue || 0) + (profile.activityCounts?.numberLine || 0),
  };
  profile.areaRecent = Object.fromEntries(AREAS.map(a => [a, []]));
}

function saveProfiles(profile=getProfile()) {
  if(teacherPreview)return;
  scheduleCloudSync(profile);
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(profiles))}
  catch{cloudQueueStorageFailed=true;renderCloudSyncStatus()}
}
function startTeacherPreview(){teacherPreviewActiveProfileId=activeProfileId;teacherPreviewSnapshot=JSON.stringify(profiles);teacherPreview=true;if(teacherOnlineProfiles){const selected=getTeacherProfile();profiles.push({...JSON.parse(JSON.stringify(selected)),id:`preview-${selected.cloudId}`});selectProfile(`preview-${selected.cloudId}`)}else selectProfile(elements.teacherProfileSelect.value);renderProfileHeader();showScreen('activities')}
function endTeacherPreview(){if(teacherPreviewSnapshot)profiles=JSON.parse(teacherPreviewSnapshot);teacherPreview=false;teacherPreviewSnapshot=null;if(teacherOnlineProfiles){activeProfileId=teacherPreviewActiveProfileId;localStorage.setItem(`${STORAGE_KEY}:active`,activeProfileId||'')}renderProfileHeader();renderProfileSelection();applyRewards();saveProfiles();showScreen('activities')}
function getProfile() { return profiles.find((profile) => profile.id === activeProfileId); }
const STARS_PER_LEVEL = 50;
function getStarsPerLevel(area) { return STARS_PER_LEVEL; }
function getTotalStars(profile) {
  return AREAS.reduce((sum, area) => sum + (profile?.areaStars?.[area] || 0), 0);
}
function getAreaLevel(profile, area) { return Math.floor((getTotalStars(profile) + (profile?.levelBonus || 0)) / STARS_PER_LEVEL) + 1; }
// All activities contribute to one shared level.
function getRewardLevel(profile) { return Math.max(...AREAS.map(area => getAreaLevel(profile, area))); }
function getLevelProgress(profile, area = 'mal') {
  const stars = getTotalStars(profile) + (profile?.levelBonus || 0);
  const target = getStarsPerLevel(area);
  const progress = stars % target;
  return { area, level: getAreaLevel(profile, area), progress, target, missing: target - progress };
}
function formatAreaLevels(profile) {
  return `Level ${getRewardLevel(profile)} · ${getTotalStars(profile)} Punkte gesammelt`;
}
function getActiveArea() {
  const visible = name => screens[name] && !screens[name].classList.contains('hidden');
  if (visible('concept')) return OP_TO_AREA[conceptState.operation];
  if (visible('shop')) return OP_TO_AREA[shopState.task?.operation] || 'plus';
  if (visible('division')) return 'geteilt';
  if (visible('placeValue') || visible('numberLine')) return 'stellenwert';
  if (visible('pipe')) return OP_TO_AREA[pipeState.op] || 'mal';
  if (visible('catch')) return OP_TO_AREA[catchState.operation] || 'mal';
  if (visible('race')) return OP_TO_AREA[raceState.operation] || 'mal';
  return 'mal';
}
function formatAreaStars(profile) {
  return AREAS.map(area => `★ ${AREA_NAMES[area]} ${profile?.areaStars?.[area] || 0}`).join(' · ');
}

let pendingLevelUps=[];
function addAreaStars(profile,area,amount){
  if(!profile||teacherPreview||!amount)return;
  celebrateCompanion();
  const before=getAreaLevel(profile,area);
  const rewardBefore=getRewardLevel(profile);
  profile.areaStars[area]=(profile.areaStars[area]||0)+amount;
  const after=getAreaLevel(profile,area);
  if(after>before)queueLevelUpNotice(area,after,getNewUnlocks(rewardBefore,getRewardLevel(profile)));
}
function addRoundLevelPoint(round,operation,source){
  const changed=changeGameLevelPoints(operation,source==='bombs'?-1:1);
  if(changed){
    round.levelPoints||={answers:0,stars:0,bombs:0};
    round.levelPoints[source]++;
  }
  return changed;
}
function renderRoundLevelPoints(id,round){
  const box=document.getElementById(id);
  const {answers=0,stars=0,bombs=0}=round.levelPoints||{};
  const total=answers+stars-bombs;
  const signed=number=>number>0?`+${number}`:number<0?`−${-number}`:'0';
  [['answers',answers],['stars',stars],['bombs',-bombs],['total',total]].forEach(([key,value])=>{
    box.querySelector(`[data-level-points="${key}"]`).textContent=signed(value);
  });
}
function changeGameLevelPoints(operation,amount){
  const profile=getProfile();
  if(!profile||teacherPreview)return false;
  const area=OP_TO_AREA[operation];
  if(amount>0)addAreaStars(profile,area,amount);
  else{
    const available=profile.areaStars[area]>0?area:AREAS.find(key=>profile.areaStars[key]>0);
    if(available)profile.areaStars[available]--;
    else if(profile.levelBonus>0)profile.levelBonus--;
    else return false;
    const level=getRewardLevel(profile);
    pendingLevelUps=pendingLevelUps.filter(notice=>notice.level<=level);
  }
  saveProfiles();
  renderProfileHeader();
  return true;
}
function pushAreaRecent(profile,area,correct){
  if(!profile)return;
  profile.areaRecent[area]=profile.areaRecent[area]||[];
  profile.areaRecent[area].push(correct);
  if(profile.areaRecent[area].length>5)profile.areaRecent[area].shift();
}
const CONCEPT_FADE_THRESHOLD=40;
function getConceptStage(profile,op){
  const area=OP_TO_AREA[op];
  const stars=profile?.areaStars?.[area]||0;
  const recent=profile?.areaRecent?.[area]||[];
  const struggling=recent.slice(-3).filter(x=>x===false).length>=2;
  return(stars>=CONCEPT_FADE_THRESHOLD&&!struggling)?'faded':'full';
}
function getNewUnlocks(fromLevel,toLevel){
  const items=[];
  for(let level=fromLevel+1;level<=toLevel;level+=1){
    EMOJIS.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:`Figur ${PROFILE_FIGURES.find(figure=>figure.icon===item.icon)?.name||item.icon}`}));
    PROFILE_FIGURES.filter(item=>item.id==='mermaid'&&item.level===level).forEach(item=>items.push({icon:item.icon,text:`Figur ${item.name}`}));
    THEMES.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:`Farbwelt „${item.name}“`}));
    TILE_STYLES.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:`Zahlenkarten „${item.name}“`}));
    GAME_REWARDS.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:item.name}));
    RACE_ROUTES.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:`Rennstrecke „${item.name}“`}));
    FIGURE_ACCESSORIES.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:item.name}));
    COMPANIONS.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:`Begleittier: ${item.name}`}));
    CAR_PAINTS.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:`Autofarbe: ${item.name}`}));
    CAR_PATTERNS.filter(item=>item.level===level).forEach(item=>items.push({icon:item.icon,text:`Automuster: ${item.name}`}));
    if(level>REWARD_ORDER.length+1)items.push({icon:'🏅',text:`Entdecker-Abzeichen ${level}`});
  }
  return items;
}
function queueLevelUpNotice(area,level,unlocks){pendingLevelUps.push({area,level,unlocks})}
function maybeShowLevelUp(){
  if(!pendingLevelUps.length||teacherPreview)return;
  const notices=pendingLevelUps;pendingLevelUps=[];
  elements.levelUpNumber.textContent=notices.map(({area,level})=>`Level ${level}`).join(' · ');
  const unlocks=notices.flatMap(notice=>notice.unlocks);
  elements.levelUpUnlocks.innerHTML=unlocks.length?unlocks.map(item=>`<div class="level-up-item"><span>${item.icon}</span><small>${item.text}</small></div>`).join(''):'<p class="level-up-none">Weiter so – du bist ein Level weiter!</p>';
  elements.levelUpModal.classList.remove('hidden');
}

let profileCreationBusy=false;
async function createProfile(name,emoji,pin){
  if(profileCreationBusy)return;
  profileCreationBusy=true;
  const submit=elements.profileForm.querySelector('[type="submit"]');
  if(submit)submit.disabled=true;
  try{return await createProfileOnce(name,emoji,pin)}
  catch{window.alert('Profil konnte nicht angelegt werden. Prüfe die Verbindung.')}
  finally{profileCreationBusy=false;if(submit)submit.disabled=false}
}
async function createProfileOnce(name, emoji, pin) {
  const profile = { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name: name.trim(), emoji, sharedLevelVersion: 1, xp: 0, facts: {}, masteredRows: [], theme: 'classic', tileStyle: 'classic', areaStars: Object.fromEntries(AREAS.map(a => [a, 0])), areaRecent: Object.fromEntries(AREAS.map(a => [a, []])) };
  const starterFigure=PROFILE_FIGURES.find(item=>item.id===emoji);if(starterFigure)chooseProfileFigure(profile,starterFigure);
  if (!cloudClient) return window.alert('Zum Anlegen eines geräteübergreifenden Profils brauchst du eine Online-Verbindung.');
  {
    const { data, error } = await cloudClient.rpc('create_student_profile', { p_name: profile.name, p_pin: pin, p_profile_data: profile });
    if (error) return window.alert(`Das Online-Profil konnte nicht angelegt werden: ${error.message}`);
    profile.cloudId = data;
    await rememberCloudDevice(profile.cloudId, pin);
  }
  profiles.push(profile);
  selectProfile(profile.id);
  saveProfiles();
  elements.profileModal.classList.add('hidden');
  showScreen('activities');
  return true;
}

const CLOUD_QUEUE_KEY=`${STORAGE_KEY}:pending-cloud`;
const pendingCloudSaves = new Map();
let cloudSaveInFlight=null;
let cloudQueueStorageFailed=false;
try{
  const queued=JSON.parse(localStorage.getItem(CLOUD_QUEUE_KEY)||'[]');
  for(const [id,profile] of queued){
    if(profile?.cloudId!==id)continue;
    pendingCloudSaves.set(id,{profile});
    const index=profiles.findIndex(item=>item.cloudId===id);
    if(index>=0)profiles[index]=profile;else profiles.push(profile);
  }
}catch{cloudQueueStorageFailed=true}
const cloudDeviceKey=id=>`${STORAGE_KEY}:device:${id}`;
for(const profile of profiles){
  if(!profile.cloudId)continue;
  try{
    const token=localStorage.getItem(cloudDeviceKey(profile.cloudId));
    if(/^device_[0-9a-f]{64}$/.test(token))cloudPins.set(profile.cloudId,token);
  }catch{/* The browser may have disabled persistent storage. */}
}
async function rememberCloudDevice(id,pin){
  cloudPins.set(id,pin);
  try{
    const {data:token,error}=await cloudClient.rpc('remember_student_device',{p_id:id,p_pin:pin});
    if(error||!/^device_[0-9a-f]{64}$/.test(token))return;
    localStorage.setItem(cloudDeviceKey(id),token);
    cloudPins.set(id,token);
  }catch{/* The current session can still use the verified PIN. */}
}
function forgetCloudDevice(id){
  cloudPins.delete(id);
  try{localStorage.removeItem(cloudDeviceKey(id))}
  catch{/* The in-memory credential has already been cleared. */}
}
function persistCloudQueue(){
  try{localStorage.setItem(CLOUD_QUEUE_KEY,JSON.stringify([...pendingCloudSaves].map(([id,entry])=>[id,entry.profile])));cloudQueueStorageFailed=false}
  catch{cloudQueueStorageFailed=true}
}
function renderCloudSyncStatus(){
  const profile=getProfile();let message;
  if(cloudQueueStorageFailed)message='Speicherung auf dem Gerät fehlgeschlagen. App offen lassen und online sichern.';
  else if(pendingCloudSaves.size){
    const needsLogin=[...pendingCloudSaves.keys()].some(id=>!cloudPins.has(id));
    message=needsLogin?'Noch nicht online gesichert. Betroffenes Profil mit Passwort öffnen.':navigator.onLine?'Lernstand wird online gesichert …':'Offline: Lernstand wartet auf Internet. Noch nicht online gesichert.';
  }else if(profile&&!profile.cloudId)message='Nur auf diesem Gerät: Profil jetzt online verbinden.';
  else if(profile?.cloudId&&!cloudPins.has(profile.cloudId))message='Profil mit Passwort öffnen, um den Online-Stand zu prüfen.';
  else message=profile?.cloudId?'Lernstand online gespeichert':'Online-Speicherung nach dem Öffnen eines Profils.';
  document.querySelectorAll('[data-cloud-sync-status]').forEach(element=>element.textContent=message);
}
function scheduleCloudSync(profile=getProfile()) {
  if(teacherPreview)return;
  if(!profile?.cloudId){renderCloudSyncStatus();return}
  pendingCloudSaves.set(profile.cloudId,{profile:JSON.parse(JSON.stringify(profile))});
  persistCloudQueue();renderCloudSyncStatus();
  window.clearTimeout(cloudSyncTimer);
  cloudSyncTimer=window.setTimeout(flushCloudSaves,350);
}
function flushCloudSaves(){
  if(cloudSaveInFlight)return cloudSaveInFlight;
  cloudSaveInFlight=(async()=>{
    if(!cloudClient||!navigator.onLine)return;
    for(const [id,entry] of pendingCloudSaves){
      const pin=cloudPins.get(id);if(!pin)continue;
      try{
        const {data,error}=await cloudClient.rpc('save_student_profile',{p_id:id,p_pin:pin,p_profile_data:entry.profile});
        if(error)throw Error('connection');
        if(!data){if(cloudPins.get(id)===pin)forgetCloudDevice(id);continue}
        if(pendingCloudSaves.get(id)===entry){pendingCloudSaves.delete(id);persistCloudQueue()}
      }catch{/* The durable queue retains this snapshot for the next attempt. */}
    }
  })().finally(()=>{
    cloudSaveInFlight=null;renderCloudSyncStatus();
    window.clearTimeout(cloudSyncTimer);
    if([...pendingCloudSaves.keys()].some(id=>cloudPins.has(id)))cloudSyncTimer=window.setTimeout(flushCloudSaves,5000);
  });
  return cloudSaveInFlight;
}
window.addEventListener('online',()=>flushCloudSaves());
window.addEventListener('offline',renderCloudSyncStatus);
window.addEventListener('pagehide',()=>{persistCloudQueue();flushCloudSaves()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')flushCloudSaves();else persistCloudQueue()});
window.setInterval(()=>{if(document.visibilityState==='visible')flushCloudSaves()},30000);

// Authenticate before uploading retained changes, then read the newly saved state.
async function reconcileOpenedCloudProfile(id,pin,cloudProfile){
  const local=profiles.find(profile=>profile.cloudId===id);
  if(!pendingCloudSaves.has(id)&&local){
    const remote=JSON.parse(JSON.stringify(cloudProfile.profile_data));migrateProfileAreas(remote);
    const localPoints=getTotalStars(local)+(local.levelBonus||0),remotePoints=getTotalStars(remote)+(remote.levelBonus||0);
    if(localPoints>remotePoints){
      if(!window.confirm(`Auf diesem Gerät liegt Level ${getRewardLevel(local)}, online nur Level ${getRewardLevel(remote)}. Den höheren Stand dieses Geräts jetzt online sichern?`))return null;
      pendingCloudSaves.set(id,{profile:JSON.parse(JSON.stringify(local))});persistCloudQueue();
    }
  }
  if(!pendingCloudSaves.has(id))return cloudProfile;
  cloudPins.set(id,pin);
  await flushCloudSaves();
  if(pendingCloudSaves.has(id)){window.alert('Dein Stand ist noch nicht online gesichert. Er bleibt auf diesem Gerät erhalten. Bitte mit Internet erneut öffnen.');return null}
  const {data,error}=await cloudClient.rpc('open_student_profile_by_id',{p_id:id,p_pin:pin});
  if(error||!data?.[0]){window.alert('Der aktuelle Online-Stand konnte nicht geladen werden. Bitte erneut versuchen.');return null}
  return data[0];
}

const onlineBackupInFlight=new Set();
async function backUpProfileOnline(){
  const profile=getProfile();if(!profile||profile.cloudId||onlineBackupInFlight.has(profile.id))return;
  onlineBackupInFlight.add(profile.id);
  try{return await backUpProfileOnlineOnce(profile)}
  catch{window.alert('Die Online-Sicherung konnte nicht abgeschlossen werden. Dein Stand bleibt auf diesem Gerät erhalten.')}
  finally{onlineBackupInFlight.delete(profile.id)}
}
async function backUpProfileOnlineOnce(profile) {
  if (!profile || !cloudClient) return window.alert('Die Online-Sicherung ist noch nicht eingerichtet.');
  const pin = window.prompt('Verbinde diesen Lernstand online. Lege ein Passwort mit mindestens 6 Ziffern fest:');
  if (!pin) return;
  if (!/^\d{6,}$/.test(pin)) return window.alert('Der PIN muss mindestens 6 Ziffern haben.');
  const { data, error } = await cloudClient.rpc('create_student_profile', { p_name: profile.name, p_pin: pin, p_profile_data: profile });
  if (error) return window.alert(`Die Online-Sicherung ist fehlgeschlagen: ${error.message}`);
  profile.cloudId = data;
  await rememberCloudDevice(data,pin);
  saveProfiles();
  window.alert('Dein bisheriger Lernstand ist jetzt online gesichert.');
}

function openCloudProfile(){
  if(!cloudClient)return window.alert('Die Online-Sicherung ist noch nicht eingerichtet.');
  if(elements.loadCloudProfile.disabled)return;
  cloudProfileMatches=[];elements.cloudProfileSearch.value='';elements.cloudProfileMatches.replaceChildren();elements.cloudSearchArea.classList.remove('hidden');elements.cloudProfileSelected.classList.add('hidden');elements.cloudProfileSelected.replaceChildren();elements.cloudProfilePin.value='';elements.cloudProfileMessage.textContent='Gib mindestens zwei Buchstaben ein, um dein Profil zu finden.';elements.cloudProfileModal.classList.remove('hidden');elements.cloudProfileSearch.focus();
}
async function searchCloudProfiles(){
  const prefix=elements.cloudProfileSearch.value.trim();
  cloudProfileMatches=[];
  elements.cloudProfileMatches.replaceChildren();
  if(prefix.length<2){elements.cloudProfileMessage.textContent='Gib mindestens zwei Buchstaben ein.';return}
  elements.cloudProfileMessage.textContent='Profile werden gesucht …';
  const {data,error}=await cloudClient.rpc('find_student_profiles',{p_prefix:prefix}).then(
    result=>result, error=>({error})
  );
  if(elements.cloudProfileSearch.value.trim()!==prefix||elements.cloudSearchArea.classList.contains('hidden'))return;
  if(error){elements.cloudProfileMessage.textContent='Die Profilsuche ist gerade nicht verfügbar.';return}
  cloudProfileMatches=data||[];
  elements.cloudProfileMessage.textContent=cloudProfileMatches.length?'Wähle dein Profil aus.':'Kein Profil mit diesem Anfang gefunden.';
  cloudProfileMatches.forEach(match=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='cloud-profile-match';
    button.innerHTML=`<span>${profileAvatarArt({emoji:match.profile_emoji})}</span><strong>${escapeHtml(match.profile_name)}</strong><small>auswählen</small>`;
    button.addEventListener('click',()=>{
      const saved=profiles.find(profile=>profile.cloudId===match.id);
      if(saved&&cloudPins.has(match.id)){
        elements.cloudProfileModal.classList.add('hidden');
        void openSavedProfile(saved);
        return;
      }
      cloudProfileMatches.forEach(item=>{item.selected=item===match});
      elements.cloudSearchArea.classList.add('hidden');
      elements.cloudProfileSelected.classList.remove('hidden');
      elements.cloudProfileSelected.innerHTML=`<span>${profileAvatarArt({emoji:match.profile_emoji})}</span><div><strong>${escapeHtml(match.profile_name)}</strong><button class="text-button" type="button">Profil wechseln</button></div>`;
      elements.cloudProfileSelected.querySelector('button').addEventListener('click',openCloudProfile);
      elements.cloudProfileMessage.textContent='Jetzt dein Passwort eingeben.';
      elements.cloudProfilePin.focus();
    });
    elements.cloudProfileMatches.append(button);
  });
}
async function loadSelectedCloudProfile(){
  const button=elements.loadCloudProfile;
  if(button.disabled)return;
  const match=cloudProfileMatches.find(item=>item.selected);
  if(!match)return elements.cloudProfileMessage.textContent='Wähle zuerst dein Profil aus.';
  const pin=elements.cloudProfilePin.value.trim();
  if(!/^\d{6,}$/.test(pin))return elements.cloudProfileMessage.textContent='Gib deinen PIN mit mindestens 6 Ziffern ein.';
  button.disabled=true;
  elements.cloudProfileMessage.textContent='Profil wird geöffnet …';
  try{
    const opened=await openWithPasswordOrReset(match.id,pin);
    if(opened.cancelled){elements.cloudProfileMessage.textContent='Gib dein Passwort oder deinen Einmalcode ein.';return}
    const {data,error}=opened.result;
    if(error){elements.cloudProfileMessage.textContent='Das Online-Profil ist gerade nicht erreichbar. Prüfe die Internetverbindung und versuche es erneut.';return}
    if(!data?.[0]){elements.cloudProfileMessage.textContent='Das Passwort oder der Einmalcode passt nicht zu diesem Profil. Prüfe auch das ausgewählte Profil.';return}
    await rememberCloudDevice(match.id,opened.pin);
    await showCloudProfile(match.id,data[0],match.profile_name);
    elements.cloudProfilePin.value='';
    elements.cloudProfileModal.classList.add('hidden');
  }catch{
    elements.cloudProfileMessage.textContent='Das Profil konnte gerade nicht geladen werden. Versuche es erneut.';
  }finally{button.disabled=false}
}

async function showCloudProfile(id,row,name){
  const local=profiles.find(profile=>profile.cloudId===id);
  let reconciled;
  try{reconciled=await reconcileOpenedCloudProfile(id,cloudPins.get(id),row)}
  catch{if(!local)throw Error('Profil konnte nicht geladen werden.')}
  if(!reconciled&&local){
    selectProfile(local.id);
  }else if(reconciled){
    const profile=reconciled.profile_data;
    profile.id||=local?.id||id;
    profile.name||=local?.name||name;
    profile.cloudId=id;
    migrateProfileAreas(profile);
    const index=profiles.findIndex(item=>item.cloudId===id||item.id===profile.id);
    if(index>=0)profiles[index]=profile;else profiles.push(profile);
    selectProfile(profile.id);
    saveProfiles(null);
  }else{
    throw Error('Profil konnte nicht geladen werden.');
  }
  showScreen('activities');
}

let savedProfileOpening=false;
async function openSavedProfile(profile){
  if(savedProfileOpening)return;
  savedProfileOpening=true;
  try{
    if(!profile.cloudId){
      selectProfile(profile.id);
      showScreen('activities');
      return;
    }
    const id=profile.cloudId;
    const remembered=cloudPins.get(id);
    if(!cloudClient||!navigator.onLine){
      selectProfile(profile.id);
      showScreen('activities');
      return;
    }
    if(remembered){
      const {data,error}=await cloudClient.rpc('open_student_profile_by_id',{p_id:id,p_pin:remembered});
      if(error){selectProfile(profile.id);showScreen('activities');return}
      if(data?.[0]){await showCloudProfile(id,data[0]);return}
      if(cloudPins.get(id)===remembered)forgetCloudDevice(id);
    }
    const pin=window.prompt('Dein Passwort oder Einmalcode (mindestens 6 Ziffern):')?.trim();
    if(!pin)return;
    if(!/^\d{6,}$/.test(pin))return window.alert('Gib deinen PIN mit mindestens 6 Ziffern ein.');
    const opened=await openWithPasswordOrReset(id,pin);
    if(opened.cancelled)return;
    const {data,error}=opened.result;
    if(error)return window.alert('Das Online-Profil ist gerade nicht erreichbar. Prüfe die Internetverbindung und versuche es erneut.');
    if(!data?.[0])return window.alert('Das Passwort oder der Einmalcode passt nicht zu diesem Profil.');
    await rememberCloudDevice(id,opened.pin);
    await showCloudProfile(id,data[0]);
  }catch{
    selectProfile(profile.id);
    showScreen('activities');
  }finally{savedProfileOpening=false}
}
function clearTeacherResetCode(){
  document.getElementById('teacherResetCode').value='';
  document.getElementById('teacherResetCodeArea').classList.add('hidden');
  document.getElementById('teacherResetCopyMessage').textContent='';
}
async function copyTeacherResetCode(){
  const input=document.getElementById('teacherResetCode'),message=document.getElementById('teacherResetCopyMessage');
  const code=input.value;if(!code)return;
  // Select first so iPad users can also copy with the native selection menu.
  input.focus();input.select();input.setSelectionRange(0,code.length);
  try{
    if(!navigator.clipboard?.writeText)throw Error('clipboard unavailable');
    await navigator.clipboard.writeText(code);
    if(input.value===code)message.textContent='Code kopiert.';
  }catch{
    if(input.value!==code)return;
    input.focus();input.select();input.setSelectionRange(0,code.length);
    message.textContent='Code ist markiert. Halte das Textfeld gedrückt und wähle „Kopieren“.';
  }
}
async function createTeacherResetCode(){
  const profile=getTeacherProfile(),message=document.getElementById('teacherResetMessage');
  if(!profile?.cloudId||!cloudClient){message.textContent='Wähle ein online verbundenes Profil aus.';return}
  const secret=teacherOnlineSecret||window.prompt('Lehrpersonen-Schlüssel zum Zurücksetzen (in Supabase eingerichtet):');if(!secret)return;
  const button=document.getElementById('teacherResetPassword');if(button.disabled)return;
  const targetId=profile.cloudId;clearTeacherResetCode();button.disabled=true;message.textContent='Einmalcode wird erstellt …';
  try{
    const {data,error}=await cloudClient.rpc('teacher_create_reset_code',{p_id:profile.cloudId,p_secret:secret});
    if(error||!data){message.textContent='Code konnte nicht erstellt werden. Prüfe den Lehrpersonen-Schlüssel, die Verbindung und die Supabase-Einrichtung.';return}
    cloudPins.delete(profile.cloudId);
    if(getTeacherProfile()?.cloudId!==targetId)return;
    document.getElementById('teacherResetCode').value=data;
    document.getElementById('teacherResetCodeArea').classList.remove('hidden');
    message.textContent=`Einmalcode für ${profile.name}: ${data}. Gültig für 24 Stunden. Das Kind gibt ihn statt seines Passworts ein.`;
  }catch{message.textContent='Keine Verbindung. Bitte noch einmal versuchen.'}finally{button.disabled=false}
}
async function openWithPasswordOrReset(id,pin){
  const result=await cloudClient.rpc('open_student_profile_by_id',{p_id:id,p_pin:pin});
  if(result.error||result.data?.length)return {result,pin};
  const check=await cloudClient.rpc('check_student_reset_code',{p_id:id,p_code:pin});
  if(check.error||check.data!==true)return {result,pin};
  const newPin=window.prompt('Neues Passwort eingeben (mindestens 6 Ziffern):');
  if(newPin===null)return {cancelled:true};
  if(!/^\d{6,}$/.test(newPin)){window.alert('Bitte mindestens 6 Ziffern eingeben.');return {cancelled:true}}
  const confirmation=window.prompt('Neues Passwort noch einmal eingeben:');
  if(confirmation!==newPin){if(confirmation!==null)window.alert('Die Passwörter stimmen nicht überein. Dein Einmalcode bleibt gültig.');return {cancelled:true}}
  const reset=await cloudClient.rpc('reset_student_password',{p_id:id,p_code:pin,p_pin:newPin});
  if(reset.error||!reset.data){window.alert('Zurücksetzen fehlgeschlagen. Prüfe Code und Verbindung.');return {cancelled:true}}
  forgetCloudDevice(id);
  return {result:await cloudClient.rpc('open_student_profile_by_id',{p_id:id,p_pin:newPin}),pin:newPin};
}
async function generateRecoveryCode(){
  const profile=getProfile();if(!profile?.cloudId)return;
  const credential=cloudPins.get(profile.cloudId);
  const pin=/^\d{6,}$/.test(credential)?credential:window.prompt('Aktuelles Passwort:')?.trim();
  if(!pin)return;
  const bytes=crypto.getRandomValues(new Uint8Array(16));
  const code=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  const {data,error}=await cloudClient.rpc('set_student_recovery_code',{p_id:profile.cloudId,p_pin:pin,p_code:code});
  if(error||!data)return window.alert('Rücksetzcode konnte nicht erstellt werden. Prüfe Passwort und Verbindung.');
  window.prompt('Diesen Rücksetzcode als Lehrperson sicher aufbewahren. Er ersetzt den bisherigen Code und gilt einmal:',code);
}
async function resetCloudPassword(){
  const match=cloudProfileMatches.find(p=>p.selected);if(!match)return elements.cloudProfileMessage.textContent='Wähle zuerst dein Profil aus.';
  const code=window.prompt('Rücksetzcode von deiner Lehrperson:');if(!code)return;
  const pin=window.prompt('Neues Passwort (mindestens 6 Ziffern):');if(!pin)return;
  if(!/^\d{6,}$/.test(pin))return window.alert('Bitte mindestens 6 Ziffern eingeben.');
  const {data,error}=await cloudClient.rpc('reset_student_password',{p_id:match.id,p_code:code,p_pin:pin});
  if(error||!data)return window.alert('Zurücksetzen fehlgeschlagen. Prüfe Code und Verbindung.');
  forgetCloudDevice(match.id);elements.cloudProfilePin.value=pin;await loadSelectedCloudProfile();
}
function selectProfile(id) {
  activeProfileId = id;
  selectedDuelRoute=getProfile()?.raceRoute||'meadow';
  localStorage.setItem(`${STORAGE_KEY}:active`, id);
  renderProfileHeader();
  renderProfileSelection();
  applyRewards();
  renderStudentAssignment();
}

function renderProfileHeader() {
  const profile = getProfile();
  elements.profileName.textContent = profile?.name || 'Profil anlegen';
  elements.profileEmoji.innerHTML=profileAvatarArt(profile);
  elements.gameEmoji.innerHTML=profileAvatarArt(profile);
  elements.activityProfileEmoji.innerHTML=profileAvatarArt(profile);
  elements.activityProfileName.textContent = profile?.name || 'Profil';
  elements.shopEmoji.innerHTML=profileAvatarArt(profile);
  const catchUnlocked = hasGameReward('catch');
  elements.gamesCatchCard.disabled=!catchUnlocked;elements.gamesCatchCard.classList.toggle('locked',!catchUnlocked);elements.gamesCatchStatus.textContent=catchUnlocked?'Jetzt spielen':`ab Level ${gameRewardLevel('catch')}`;elements.gamesCatchLock.textContent=catchUnlocked?'→':'🔒';
  const pipeUnlocked=hasGameReward('pipe');
  elements.gamesPipeCard.disabled=!pipeUnlocked;elements.gamesPipeCard.classList.toggle('locked',!pipeUnlocked);elements.gamesPipeStatus.textContent=pipeUnlocked?'Jetzt spielen':`ab Level ${gameRewardLevel('pipe')}`;elements.gamesPipeLock.textContent=pipeUnlocked?'→':'🔒';
  const raceUnlocked=hasGameReward('race');
  elements.gamesRaceCard.disabled=!raceUnlocked;elements.gamesRaceCard.classList.toggle('locked',!raceUnlocked);elements.gamesRaceStatus.textContent=raceUnlocked?'Gegen die Uhr':`ab Level ${gameRewardLevel('race')}`;elements.gamesRaceLock.textContent=raceUnlocked?'→':'🔒';
  elements.levelAvatar.innerHTML=profileAvatarArt(profile);
  elements.levelNow.textContent=`Level ${getRewardLevel(profile)}`;
  const progress=getLevelProgress(profile);
  elements.levelRewardText.textContent='Alle Lernbereiche sammeln gemeinsam Punkte';
  elements.levelProgressBar.parentElement.classList.remove('hidden');
  elements.levelProgressBar.style.width=`${progress.progress/progress.target*100}%`;
  elements.levelProgressText.textContent=`${progress.progress} von 50 Punkten · noch ${progress.missing} bis Level ${progress.level+1}`;
  elements.levelAreaProgress.replaceChildren();elements.teacherPreviewBanner.classList.toggle('hidden',!teacherPreview);
}

function openRewards() {
  renderRewards();
  elements.rewardsModal.classList.remove('hidden');
}

function renderRewards() {
  const profile = getProfile();
  if (!profile) return;
  const level = getRewardLevel(profile);

  elements.rewardSummary.innerHTML = `<strong>${profileAvatarArt(profile)} Dein Level</strong><small>${formatAreaLevels(profile)}</small><small>Alle Freischaltungen auf Level ${level}</small>`;
  renderRewardGroup(elements.themeGrid, THEMES, profile.theme || 'classic', (id) => { profile.theme = id; });
  renderRewardGroup(elements.tileGrid, TILE_STYLES, profile.tileStyle || 'classic', (id) => { profile.tileStyle = id; });
  const next=getNewUnlocks(level,level+1);
  elements.rewardSummary.innerHTML+=`<small>Nächste Belohnung auf Level ${level+1}: ${next.map(item=>`${item.icon} ${item.text}`).join(' · ')}</small>`;
  elements.gameRewardGrid.innerHTML=GAME_REWARDS.map(item=>{const locked=level<item.level&&!teacherPreview;return `<div class="reward-choice game-reward${locked?' locked':''}"><span>${item.icon}</span><strong>${item.name}</strong><small>${locked?`ab Level ${item.level}`:'freigeschaltet'}</small></div>`}).join('');
  renderCollectionExtras();
  if(level>REWARD_ORDER.length+1)elements.gameRewardGrid.innerHTML+=`<div class="reward-choice"><span>🏅</span><strong>Entdecker-Abzeichen</strong><small>Gesammelt: Level ${REWARD_ORDER.length+2} bis ${level}</small></div>`;
}

function renderRewardGroup(container, rewards, selected, choose) {
  const profile = getProfile();
  const level = getRewardLevel(profile);
  container.replaceChildren();
  rewards.forEach((reward) => {
    const locked = level < reward.level && !teacherPreview;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `reward-choice${selected === reward.id ? ' selected' : ''}${locked ? ' locked' : ''}`;
    button.disabled = locked;button.setAttribute('aria-pressed',String(selected===reward.id));
    if(rewards===THEMES&&reward.id!=='classic'){button.style.setProperty('--theme-preview-image',`url('./assets/themes/${reward.id}-v1.jpg')`);button.style.setProperty('--theme-preview-ink',['night','aurora'].includes(reward.id)?'#35276b':'#123f48')}
    button.innerHTML = `<span>${reward.icon}</span><strong>${reward.name}</strong><small>${locked ? `ab Level ${reward.level}` : selected===reward.id?'Ausgewählt':'Auswählen'}</small>`;
    button.addEventListener('click', () => { choose(reward.id); saveProfiles(); applyRewards(); renderRewards(); });
    container.append(button);
  });
}

function applyRewards() {
  const profile = getProfile();
  renderCompanion();
  document.body.classList.remove(...THEMES.map(item=>`theme-${item.id}`),...TILE_STYLES.map(item=>`tiles-${item.id}`));
  const label=document.querySelector('#currentThemeLabel');label.textContent='';label.classList.add('hidden');
  if (!profile) return;
  const level=getRewardLevel(profile);
  const theme=THEMES.find(item=>item.id===profile.theme&&(teacherPreview||item.level<=level));
  const tiles=TILE_STYLES.find(item=>item.id===profile.tileStyle&&(teacherPreview||item.level<=level));
  if(theme&&theme.id!=='classic'){document.body.classList.add(`theme-${theme.id}`);label.textContent=`${theme.icon} ${theme.name}`;label.classList.remove('hidden')}
  if(tiles&&tiles.id!=='classic')document.body.classList.add(`tiles-${tiles.id}`);

}

function openProfileSettings() {
  const profile = getProfile();
  if (!profile) return showProfileSelection();
  elements.profileModalTitle.textContent = profile.name;
  elements.editProfileName.value = profile.name;
  elements.profileForm.classList.add('hidden');
  elements.emojiPicker.classList.remove('hidden');
  renderEmojis();
  elements.cloudBackupButton.textContent=profile.cloudId?'🔑 Rücksetzcode erstellen':'Profil mit Passwort verbinden';
  document.getElementById('deleteProfileButton').disabled=teacherPreview;
  elements.profileModal.classList.remove('hidden');
}

function openNewProfile() {
  starterEmoji = 'cat';
  elements.profileModalTitle.textContent = 'Neuer Benutzer';
  elements.profileForm.classList.remove('hidden');
  elements.emojiPicker.classList.add('hidden');
  elements.newProfileName.value = '';
  elements.newProfilePin.value = '';
  renderStarterEmojis();
  elements.profileModal.classList.remove('hidden');
  elements.newProfileName.focus();
}

function showProfileSelection() {
  elements.profileModal.classList.add('hidden');
  renderProfileSelection();
  showScreen('profiles');
}

function renderProfileSelection() {
  screens.profiles.classList.toggle('has-profiles',profiles.length>0);
  elements.profileSelectGrid.replaceChildren();
  profiles.forEach((profile) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'profile-select';
    button.innerHTML = `<span class="avatar-circle">${profileAvatarArt(profile)}</span><strong>${escapeHtml(profile.name)}</strong>`;
    button.addEventListener('click', () => openSavedProfile(profile));
    elements.profileSelectGrid.append(button);
  });
}

function openDeleteProfile(){
  const profile=getProfile();if(!profile||teacherPreview)return;
  const dialog=document.getElementById('deleteProfileDialog');
  dialog.dataset.profileId=profile.id;
  document.getElementById('deleteProfileName').textContent=profile.name;
  document.getElementById('deleteProfileDescription').textContent=profile.cloudId
    ? 'Dieses Profil wird von diesem Gerät entfernt. Die Online-Sicherung bleibt erhalten und lässt sich mit dem PIN wieder öffnen.'
    : 'Dieses Profil und alle zugehörigen Lernstände werden auf diesem Gerät endgültig gelöscht.';
  dialog.showModal();
}
function deleteLocalProfile(id){
  if(teacherPreview)return false;
  const profile=profiles.find(item=>item.id===id);if(!profile)return false;
  stopActiveGame();stopDuel();
  if(profile.cloudId&&pendingCloudSaves.has(profile.cloudId)){window.alert('Dieses Profil hat noch nicht online gesicherte Änderungen. Bitte zuerst mit Passwort öffnen und synchronisieren.');return false}
  if(profile.cloudId)forgetCloudDevice(profile.cloudId);
  profiles=profiles.filter(item=>item.id!==id);
  if(activeProfileId===id){activeProfileId=null;localStorage.removeItem(`${STORAGE_KEY}:active`)}
  pendingLevelUps=[];
  saveProfiles();renderProfileHeader();applyRewards();renderStudentAssignment();showProfileSelection();
  return true;
}
document.getElementById('deleteProfileButton').addEventListener('click',openDeleteProfile);
document.getElementById('confirmDeleteProfile').addEventListener('click',()=>{
  const dialog=document.getElementById('deleteProfileDialog');
  const id=dialog.dataset.profileId;dialog.close();deleteLocalProfile(id);
});

function renderStarterEmojis() {
  elements.starterEmojiGrid.replaceChildren();
  PROFILE_FIGURES.filter(item=>item.level===1).forEach(item=>{
    const button=document.createElement('button');button.type='button';button.className=`emoji-choice figure-choice${starterEmoji===item.id?' selected':''}`;button.setAttribute('aria-pressed',String(starterEmoji===item.id));button.innerHTML=`${figureArt(item)}<small>${item.name}</small>`;
    button.addEventListener('click',()=>{starterEmoji=item.id;renderStarterEmojis()});elements.starterEmojiGrid.append(button);
  });
}

function renderEmojis() {
  const profile = getProfile();
  elements.emojiPicker.classList.toggle('hidden', !profile);
  elements.emojiGrid.replaceChildren();
  if (!profile) return;
  const level = getRewardLevel(profile);
  elements.profileLevelSummary.innerHTML = `<strong>${profileAvatarArt(profile)} Dein Level</strong><small>${formatAreaLevels(profile)}</small>`;
  renderFigureChoices(elements.emojiGrid,profile,()=>{saveProfiles();renderEmojis();renderProfileHeader();renderProfileSelection()});
  EMOJIS.filter(item=>!PROFILE_FIGURES.some(figure=>figure.icon===item.icon)).forEach(({ icon, level: needed }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `emoji-choice${profile.emoji === icon ? ' selected' : ''}${level < needed && !teacherPreview ? ' locked' : ''}`;
    button.innerHTML = `${icon}${level < needed ? `<small>Level ${needed}</small>` : ''}`;
    button.disabled = level < needed && !teacherPreview;
    button.setAttribute('aria-label', level < needed ? `${icon} ab Level ${needed}` : `${icon} auswählen`);
    button.addEventListener('click', () => { profile.emoji = icon; delete profile.avatarId; saveProfiles(); renderEmojis(); renderProfileHeader(); renderProfileSelection(); });
    elements.emojiGrid.append(button);
  });
}

function escapeHtml(value) {
  const node = document.createElement('span'); node.textContent = value; return node.innerHTML;
}

elements.answerZone.addEventListener('dragover', (event) => { event.preventDefault(); elements.answerZone.classList.add('drag-over'); });
elements.answerZone.addEventListener('dragleave', () => elements.answerZone.classList.remove('drag-over'));
elements.answerZone.addEventListener('drop', (event) => {
  event.preventDefault();
  elements.answerZone.classList.remove('drag-over');
  addDigit(event.dataTransfer.getData('text/plain'));
});
elements.divisionAnswerZone.addEventListener('dragover',(event)=>{event.preventDefault();elements.divisionAnswerZone.classList.add('drag-over')});
elements.divisionAnswerZone.addEventListener('dragleave',()=>elements.divisionAnswerZone.classList.remove('drag-over'));
elements.divisionAnswerZone.addEventListener('drop',(event)=>{event.preventDefault();elements.divisionAnswerZone.classList.remove('drag-over');addDivisionDigit(event.dataTransfer.getData('text/plain'))});
elements.conceptAnswerZone.addEventListener('click',()=>setConceptAnswerField('quotient'));elements.conceptAnswerZone.addEventListener('dragover',event=>{event.preventDefault();elements.conceptAnswerZone.classList.add('drag-over')});elements.conceptAnswerZone.addEventListener('dragleave',()=>elements.conceptAnswerZone.classList.remove('drag-over'));elements.conceptAnswerZone.addEventListener('drop',event=>{event.preventDefault();elements.conceptAnswerZone.classList.remove('drag-over');setConceptAnswerField('quotient');addConceptDigit(event.dataTransfer.getData('text/plain'))});
elements.conceptRemainderZone.addEventListener('click',()=>setConceptAnswerField('remainder'));elements.conceptRemainderZone.addEventListener('dragover',event=>{event.preventDefault();elements.conceptRemainderZone.classList.add('drag-over')});elements.conceptRemainderZone.addEventListener('dragleave',()=>elements.conceptRemainderZone.classList.remove('drag-over'));elements.conceptRemainderZone.addEventListener('drop',event=>{event.preventDefault();elements.conceptRemainderZone.classList.remove('drag-over');setConceptAnswerField('remainder');addConceptDigit(event.dataTransfer.getData('text/plain'))});
elements.conceptAppleToken.addEventListener('dragstart',event=>event.dataTransfer.setData('text/plain','apple'));elements.conceptDropZone.addEventListener('dragover',event=>{event.preventDefault();elements.conceptDropZone.classList.add('drag-over')});elements.conceptDropZone.addEventListener('dragleave',()=>elements.conceptDropZone.classList.remove('drag-over'));elements.conceptDropZone.addEventListener('drop',event=>{event.preventDefault();elements.conceptDropZone.classList.remove('drag-over');advanceConcept()});
let conceptGhost=null;elements.conceptAppleToken.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')return;elements.conceptAppleToken.setPointerCapture(event.pointerId);conceptGhost=document.createElement('div');conceptGhost.className='concept-apple-ghost';conceptGhost.textContent='🍎';document.body.append(conceptGhost);moveConceptGhost(event)});elements.conceptAppleToken.addEventListener('pointermove',event=>{if(!conceptGhost)return;moveConceptGhost(event);const target=document.elementFromPoint(event.clientX,event.clientY);elements.conceptDropZone.classList.toggle('drag-over',elements.conceptDropZone.contains(target))});elements.conceptAppleToken.addEventListener('pointerup',event=>{if(!conceptGhost)return;const target=document.elementFromPoint(event.clientX,event.clientY);if(elements.conceptDropZone.contains(target))advanceConcept();conceptGhost.remove();conceptGhost=null;elements.conceptDropZone.classList.remove('drag-over')});function moveConceptGhost(event){if(!conceptGhost)return;conceptGhost.style.left=`${event.clientX}px`;conceptGhost.style.top=`${event.clientY}px`}
elements.raceAnswerZone.addEventListener('dragover',event=>{event.preventDefault();elements.raceAnswerZone.classList.add('drag-over')});elements.raceAnswerZone.addEventListener('dragleave',()=>elements.raceAnswerZone.classList.remove('drag-over'));elements.raceAnswerZone.addEventListener('drop',event=>{event.preventDefault();elements.raceAnswerZone.classList.remove('drag-over');addRaceDigit(event.dataTransfer.getData('text/plain'))});
elements.neighborAnswerZone.addEventListener('dragover',event=>{event.preventDefault();elements.neighborAnswerZone.classList.add('drag-over')});elements.neighborAnswerZone.addEventListener('dragleave',()=>elements.neighborAnswerZone.classList.remove('drag-over'));elements.neighborAnswerZone.addEventListener('drop',event=>{event.preventDefault();elements.neighborAnswerZone.classList.remove('drag-over');addNeighborDigit(event.dataTransfer.getData('text/plain'))});
elements.doubleChainAnswerZone.addEventListener('dragover',event=>{event.preventDefault();elements.doubleChainAnswerZone.classList.add('drag-over')});elements.doubleChainAnswerZone.addEventListener('dragleave',()=>elements.doubleChainAnswerZone.classList.remove('drag-over'));elements.doubleChainAnswerZone.addEventListener('drop',event=>{event.preventDefault();elements.doubleChainAnswerZone.classList.remove('drag-over');addDoubleChainDigit(event.dataTransfer.getData('text/plain'))});

function addPointerDrag(tile, targetZone = elements.answerZone, dropAction = addDigit) {
  let ghost = null;
  let dragging = false;

  tile.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    dragging = true;
    tile.setPointerCapture(event.pointerId);
    ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.textContent = tile.dataset.digit;
    document.body.append(ghost);
    moveGhost(event);
  });

  tile.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    moveGhost(event);
    const target = document.elementFromPoint(event.clientX, event.clientY);
    targetZone.classList.toggle('drag-over', targetZone.contains(target));
  });

  tile.addEventListener('pointerup', (event) => {
    if (!dragging) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    if (targetZone.contains(target)) dropAction(tile.dataset.digit);
    dragging = false;
    targetZone.classList.remove('drag-over');
    ghost?.remove();
    ghost = null;
  });

  function moveGhost(event) {
    if (!ghost) return;
    ghost.style.left = `${event.clientX}px`;
    ghost.style.top = `${event.clientY}px`;
  }
}

elements.checkButton.addEventListener('click', checkAnswer);
elements.deleteButton.addEventListener('click', removeDigit);
elements.mixedMode.addEventListener('click',()=>selectMixedPractice('times'));
document.querySelector('#timesContinue').addEventListener('click',()=>continuePractice('times'));
document.querySelector('#divisionContinue').addEventListener('click',()=>continuePractice('division'));
elements.homeButton.addEventListener('click', () => confirmLeaveGame('start'));
elements.againButton.addEventListener('click', () => startGame(state.mode));
elements.chooseButton.addEventListener('click', () => showScreen('start'));
elements.profileButton.addEventListener('click', openProfileSettings);
elements.activityProfileButton.addEventListener('click', openProfileSettings);
elements.understandActivity.addEventListener('click',()=>showScreen('conceptStart'));elements.conceptBack.addEventListener('click',()=>showScreen('activities'));elements.conceptHome.addEventListener('click',()=>confirmLeaveGame('conceptStart'));document.querySelectorAll('[data-concept]').forEach(button=>button.addEventListener('click',()=>startConceptGame(button.dataset.concept)));elements.conceptAction.addEventListener('click',()=>advanceConcept());elements.conceptDelete.addEventListener('click',removeConceptDigit);elements.conceptCheck.addEventListener('click',checkConceptAnswer);elements.conceptAgain.addEventListener('click',()=>startConceptGame(conceptState.operation));elements.conceptChoose.addEventListener('click',()=>showScreen('conceptStart'));
document.getElementById('playActivity').addEventListener('click',()=>openGamesCategory('play'));
elements.malActivity.addEventListener('click',()=>openGamesCategory('mal'));elements.numbersActivity.addEventListener('click',()=>openGamesCategory('zahlen'));elements.everydayActivity.addEventListener('click',()=>openGamesCategory('alltag'));elements.gamesBack.addEventListener('click',()=>showScreen('activities'));
elements.gamesTimesCard.addEventListener('click', () => showScreen('start'));
elements.gamesDivisionCard.addEventListener('click',()=>showScreen('divisionStart'));
elements.gamesFamilyCard.addEventListener('click',()=>showScreen('familyStart'));
elements.gamesCatchCard.addEventListener('click',()=>startCatchGame('mixed'));
elements.gamesPipeCard.addEventListener('click',startPipeGame);
elements.gamesRaceCard.addEventListener('click',startRaceGame);
elements.gamesShopCard.addEventListener('click', openShopWorld);
document.getElementById('gamesTimesWorkshop').addEventListener('click',()=>startPlaceValueGame('times'));
elements.gamesPlaceValueCard.addEventListener('click', openPlaceValueWorkshop);
elements.gamesNumberLineCard.addEventListener('click',()=>startNumberLineGame());
document.querySelectorAll('[data-number-line-mode]').forEach(button=>button.addEventListener('click',()=>startNumberLineGame(button.dataset.numberLineMode)));
elements.numberLineHome.addEventListener('click',()=>confirmLeaveGame('games'));elements.numberLineCheck.addEventListener('click',checkNumberLine);elements.numberLineAgain.addEventListener('click',startNumberLineGame);elements.numberLineChoose.addEventListener('click',()=>showScreen('games'));
elements.placeValueBack.addEventListener('click',()=>showScreen('games'));elements.placeValueHome.addEventListener('click',()=>confirmLeaveGame(placeValueState.mode==='times'?'games':'placeValueStart'));document.querySelectorAll('[data-place-mode]').forEach(button=>button.addEventListener('click',()=>startPlaceValueGame(button.dataset.placeMode)));elements.placeValueReset.addEventListener('click',resetPlaceValue);elements.placeValueCheck.addEventListener('click',checkPlaceValue);elements.placeValueAgain.addEventListener('click',()=>startPlaceValueGame(placeValueState.mode));elements.placeValueChoose.addEventListener('click',()=>placeValueState.mode==='times'?showScreen('games'):openPlaceValueWorkshop());
elements.familyBack.addEventListener('click',()=>showScreen('games'));elements.familyExactMode.addEventListener('click',()=>startFamilyGame('exact'));elements.familyRemainderMode.addEventListener('click',()=>startFamilyGame('remainder'));elements.familyHome.addEventListener('click',()=>confirmLeaveGame('familyStart'));elements.familyAgain.addEventListener('click',()=>startFamilyGame(familyState.mode));elements.familyChoose.addEventListener('click',()=>showScreen('familyStart'));
elements.backToActivities.addEventListener('click', () => showScreen('games'));
elements.leaveShopButton.addEventListener('click', () => showScreen('games'));
elements.shopHomeButton.addEventListener('click',()=>confirmLeaveGame('shopWorld',openShopWorld));
document.querySelectorAll('.store-station').forEach((station) => station.addEventListener('click', () => startShopGame(station.dataset.station)));
elements.operationChoices.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => chooseShopOperation(button.dataset.operation, button)));
elements.shopAgain.addEventListener('click',()=>startShopGame(shopState.station));
elements.shopChoose.addEventListener('click', () => showScreen('games'));
elements.catchHome.addEventListener('click', () => confirmLeaveGame('games',()=>{catchState.running=false;clearCatchBubbles();cancelAnimationFrame(catchState.frame)}));
elements.catchBack.addEventListener('click',()=>showScreen('games'));elements.catchMixedMode.addEventListener('click',()=>startCatchGame('mixed'));
elements.catchAgain.addEventListener('click', () => startCatchGame(catchState.mode));
elements.catchChoose.addEventListener('click', () => showScreen('games'));
elements.pipeHome.addEventListener('click', () => confirmLeaveGame('games',()=>{pipeState.running=false;clearPipeBubbles()}));
elements.pipeAgain.addEventListener('click', startPipeGame);
elements.pipeChoose.addEventListener('click', () => showScreen('games'));
elements.raceHome.addEventListener('click', () => confirmLeaveGame('games',()=>{raceState.running=false;clearInterval(raceState.timer)}));
elements.raceDelete.addEventListener('click', removeRaceDigit);
elements.raceCheck.addEventListener('click', checkRaceAnswer);
elements.raceAgain.addEventListener('click', startRaceGame);
elements.raceChoose.addEventListener('click', () => showScreen('games'));
elements.gamesKingTowerCard.addEventListener('click', startKingTowerGame);
elements.kingTowerHome.addEventListener('click', () => confirmLeaveGame('games'));
elements.kingTowerCheck.addEventListener('click', checkKingTower);
elements.kingTowerAgain.addEventListener('click', startKingTowerGame);
elements.kingTowerChoose.addEventListener('click', () => showScreen('games'));
elements.gamesNeighborCard.addEventListener('click', startNeighborGame);
elements.neighborHome.addEventListener('click', () => confirmLeaveGame('games'));
elements.neighborDelete.addEventListener('click', removeNeighborDigit);
elements.neighborCheck.addEventListener('click', checkNeighbor);
elements.neighborAgain.addEventListener('click', startNeighborGame);
elements.neighborChoose.addEventListener('click', () => showScreen('games'));
elements.doubleChainHome.addEventListener('click', () => confirmLeaveGame('doublePractice'));
elements.doubleChainDelete.addEventListener('click', removeDoubleChainDigit);
elements.doubleChainCheck.addEventListener('click', checkDoubleChain);
elements.doubleChainAgain.addEventListener('click', startDoubleChainGame);
elements.doubleChainChoose.addEventListener('click', () => showScreen('doublePractice'));
elements.divisionBack.addEventListener('click',()=>showScreen('games'));elements.divisionMixed.addEventListener('click',()=>selectMixedPractice('division'));elements.divisionHome.addEventListener('click',()=>confirmLeaveGame('divisionStart'));elements.divisionDelete.addEventListener('click',removeDivisionDigit);elements.divisionCheck.addEventListener('click',checkDivisionAnswer);elements.divisionAgain.addEventListener('click',()=>startDivisionGame(divisionState.mode));elements.divisionChoose.addEventListener('click',()=>showScreen('games'));
elements.divisionConceptButton.addEventListener('click',advanceDivisionConcept);
elements.catchArena.addEventListener('pointerdown', (event) => {
  elements.catchArena.setPointerCapture(event.pointerId);
  const bounds = elements.catchArena.getBoundingClientRect(); moveBasket(event.clientX - bounds.left - 38);
});
elements.catchArena.addEventListener('pointermove', (event) => {
  if (!elements.catchArena.hasPointerCapture(event.pointerId)) return;
  const bounds = elements.catchArena.getBoundingClientRect(); moveBasket(event.clientX - bounds.left - 38);
});
elements.addProfileButton.addEventListener('click', openNewProfile);
document.getElementById('placeArithmeticHelp').addEventListener('click',()=>{
  if(!placeValueState.comparing&&!placeValueState.locked)openWorkshopHouses();
});
document.getElementById('placeMinusContinue').addEventListener('click',()=>{
  const s=placeValueState;
  if(s.mode==='minus'&&s.comparing&&s.allowMentalFinish&&!s.locked&&Number(s.firstAnswer)===s.target)completePlaceValue();
});
for(const key of ['1','2','3','4','5','6','7','8','9','0','⌫']){const button=document.createElement('button');button.type='button';button.textContent=key;button.addEventListener('click',()=>workshopAnswerInput(key));document.getElementById('minusAnswerKeys').append(button)}
document.getElementById('resetCloudPassword').addEventListener('click',resetCloudPassword);
elements.openCloudProfileButton.addEventListener('click', openCloudProfile);elements.closeCloudProfiles.addEventListener('click',()=>elements.cloudProfileModal.classList.add('hidden'));elements.cloudProfileSearch.addEventListener('input',()=>{window.clearTimeout(cloudSearchTimer);cloudSearchTimer=window.setTimeout(searchCloudProfiles,250)});elements.loadCloudProfile.addEventListener('click',loadSelectedCloudProfile);elements.cloudProfilePin.addEventListener('keydown',event=>{if(event.key==='Enter')loadSelectedCloudProfile()});elements.cloudProfileModal.addEventListener('click',event=>{if(event.target===elements.cloudProfileModal)elements.cloudProfileModal.classList.add('hidden')});
elements.teacherAreaButton.addEventListener('click',()=>{const code=window.prompt('Lehrpersonen-Code:');if(code==='2468')openTeacherArea();else if(code!==null)window.alert('Der Code ist nicht richtig.')});elements.teacherBack.addEventListener('click',()=>showScreen('profiles'));elements.teacherProfileSelect.addEventListener('change',renderTeacherDashboard);elements.saveAssignment.addEventListener('click',saveTeacherAssignment);elements.removeAssignment.addEventListener('click',removeTeacherAssignment);
document.getElementById('saveMinusSettings').addEventListener('click',saveTeacherMinusSettings);
elements.teacherPreviewButton.addEventListener('click',startTeacherPreview);elements.endPreview.addEventListener('click',endTeacherPreview);
elements.stayButton.addEventListener('click',closeLeaveModal);
elements.levelUpClose.addEventListener('click',()=>elements.levelUpModal.classList.add('hidden'));
elements.levelUpModal.addEventListener('click',event=>{if(event.target===elements.levelUpModal)elements.levelUpModal.classList.add('hidden')});
elements.leaveButton.addEventListener('click',()=>{const action=pendingLeaveAction;elements.leaveModal.classList.add('hidden');pendingLeaveAction=null;action?.()});
elements.leaveModal.addEventListener('click',event=>{if(event.target===elements.leaveModal)closeLeaveModal()});
elements.switchProfileButton.addEventListener('click', showProfileSelection);
elements.activityRewardsButton.addEventListener('click', openRewards);
elements.levelOverview.addEventListener('click',openRewards);
elements.closeRewards.addEventListener('click', () => elements.rewardsModal.classList.add('hidden'));
elements.saveProfileName.addEventListener('click', () => {
  const profile = getProfile();
  const name = elements.editProfileName.value.trim();
  if (!profile || !name) return;
  profile.name = name;
  saveProfiles();
  elements.profileModalTitle.textContent = name;
  renderProfileHeader();
  renderProfileSelection();
});
elements.cloudBackupButton.addEventListener('click', () => getProfile()?.cloudId ? generateRecoveryCode() : backUpProfileOnline());
elements.closeProfiles.addEventListener('click', () => elements.profileModal.classList.add('hidden'));
elements.profileForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!elements.newProfileName.value.trim() || !/^\d{6,}$/.test(elements.newProfilePin.value)) return;
  const created=await createProfile(elements.newProfileName.value, starterEmoji, elements.newProfilePin.value);
  if(created){elements.newProfileName.value='';elements.newProfilePin.value=''}
});
let activeRows = Array.from({length:10},(_,i)=>i+1);
const rowsByGame = new Map();
let launchingRows = false;
let pendingRowsStart = null;
function pickRow(){return activeRows[randomInt(0,activeRows.length-1)]}
function requestRows(key,start,initial=null,chooseOperations=false){
  if(launchingRows)return false;
  const dialog=document.querySelector('#rowsDialog');
  const rowsOptions=document.getElementById('rowsOptions');
  const operationOptions=document.getElementById('gameOperations');
  const rangeLabel=document.getElementById('gameRangeLabel');
  const rangeSelect=document.getElementById('gameRange');
  const rangePreview=document.getElementById('gameRangePreview');
  const rowsAll=document.getElementById('rowsAll');
  const selected=initial||rowsByGame.get(key)||activeRows;
  rowsOptions.replaceChildren();
  for(let row=1;row<=10;row++){
    const label=document.createElement('label');
    const input=document.createElement('input');input.type='checkbox';input.value=row;input.checked=selected.includes(row);
    const text=document.createElement('span');text.textContent=`${row}er`;
    label.append(input,text);rowsOptions.append(label);
  }
  const settings=chooseOperations?getGameSettings(key):null;
  operationOptions.classList.toggle('hidden',!chooseOperations);
  document.getElementById('rowsTitle').textContent=chooseOperations?'Was möchtest du rechnen?':'Welche Malreihen?';
  const readOperations=()=>[...operationOptions.querySelectorAll('input:checked')].map(input=>input.value);
  const updateOptions=()=>{
    const operations=readOperations();
    const showRows=!chooseOperations||needsGameRows(operations);
    rowsOptions.classList.toggle('hidden',!showRows);
    rowsAll.classList.toggle('hidden',!showRows);
    const arithmetic=chooseOperations?operations.filter(op=>op==='+'||op==='-'):[];
    rangeLabel.classList.toggle('hidden',!arithmetic.length);
    rangePreview.classList.toggle('hidden',!arithmetic.length);
    const limit=Number(rangeSelect.value);
    const ranges=arithmetic.map(op=>`${op==='+'?'Plus':'Minus'} bis ${adaptiveGameLimit(getProfile(),op,limit)}`);
    rangePreview.textContent=ranges.length?`Aktuell in diesem Spiel: ${ranges.join(' · ')}`:'';

  };
  if(chooseOperations){
    operationOptions.querySelectorAll('input').forEach(input=>{input.checked=settings.operations.includes(input.value)});
    rangeSelect.value=String(settings.limit);
  }
  operationOptions.onchange=updateOptions;
  rangeSelect.onchange=updateOptions;
  updateOptions();

  document.querySelector('#duelRouteLabel').classList.toggle('hidden',key!=='duel');
  if(key==='duel'){
    const select=document.querySelector('#duelRouteSelect');select.replaceChildren();
    RACE_ROUTES.forEach(route=>{const option=document.createElement('option');option.value=route.id;option.disabled=!teacherPreview&&route.level>getRewardLevel(getProfile());option.textContent=`${route.icon} ${route.name}${option.disabled?` · ab Level ${route.level}`:''}`;select.append(option)});
    select.value=RACE_ROUTES.some(route=>route.id===selectedDuelRoute&&(teacherPreview||route.level<=getRewardLevel(getProfile())))?selectedDuelRoute:'meadow';
  }
  const error=document.getElementById('rowsError');
  error.textContent='';
  const description=document.getElementById('rowsDescription');
  description.textContent=chooseOperations?'Wähle eine oder mehrere Rechenarten. Die Malreihen gelten für Mal und Geteilt.':'Wähle eine oder mehrere Reihen. Nur diese Reihen kommen vor. Bei gemischten Spielen gilt die Auswahl auch für passende Geteilt-Aufgaben.';
  if(key==='duel')description.textContent='Beide fahren dieselbe Strecke und lösen an den Schranken dieselben zehn Aufgaben in unterschiedlicher Reihenfolge.';
  if(key==='shop')description.textContent='Wähle die Reihen für Mal- und Geteilt-Aufgaben im Laden. Bei Geteilt-Aufgaben wird durch eine ausgewählte Zahl geteilt. Plus und Minus sind unabhängig von dieser Auswahl.';
  pendingRowsStart=()=>{
    const operations=chooseOperations?readOperations():null;
    if(chooseOperations&&!operations.length){error.textContent='Wähle mindestens eine Rechenart aus.';return}
    const rows=[...rowsOptions.querySelectorAll('input:checked')].map(input=>Number(input.value));
    if((!chooseOperations||needsGameRows(operations))&&!rows.length){error.textContent='Wähle mindestens eine Malreihe aus.';return}
    if(key==='duel')selectedDuelRoute=document.querySelector('#duelRouteSelect').value;
    if(chooseOperations)gameSettings.set(key,{operations,limit:Number(rangeSelect.value)});
    if(rows.length){activeRows=rows;rowsByGame.set(key,[...rows]);}
    dialog.close();
    launchingRows=true;try{start()}finally{launchingRows=false}
  };
  dialog.showModal();return true;
}
function setupRowsAndDuel(){
  document.querySelector('#rowsStart').addEventListener('click',()=>pendingRowsStart?.());
  document.querySelector('#rowsDialog').addEventListener('close',event=>{if(!event.currentTarget.open)pendingRowsStart=null});
  document.querySelector('#rowsAll').addEventListener('click',()=>document.querySelectorAll('#rowsOptions input').forEach(input=>input.checked=true));
  document.querySelector('#gamesDuelCard').addEventListener('click',startDuel);
  document.querySelector('#duelExit').addEventListener('click',()=>showScreen('games'));
  document.querySelector('#duelRestart').addEventListener('click',()=>beginDuel());
  document.querySelector('#duelAgain').addEventListener('click',()=>beginDuel());
  document.querySelector('#duelChoose').addEventListener('click',startDuel);
  document.querySelector('#duelHome').addEventListener('click',()=>showScreen('activities'));
  setupDuelControls();
}

setupRowsAndDuel();
renderProfileHeader();
renderProfileSelection();
applyRewards();
addGlobalHomeButtons();
showScreen('profiles');
document.addEventListener('dblclick',event=>event.preventDefault(),{passive:false});
document.addEventListener('gesturestart',event=>event.preventDefault(),{passive:false});
document.addEventListener('keydown', (event) => {
  if (!screens.game.classList.contains('hidden')) {
    if (/^[0-9]$/.test(event.key)) addDigit(event.key);
    if (event.key === 'Backspace') removeDigit();
    if (event.key === 'Enter') checkAnswer();
  } else if (!screens.catch.classList.contains('hidden')) {
    if (event.key === 'ArrowLeft') moveBasket(catchState.basketX - 38);
    if (event.key === 'ArrowRight') moveBasket(catchState.basketX + 38);
  } else if (!screens.division.classList.contains('hidden')) {
    if(/^[0-9]$/.test(event.key))addDivisionDigit(event.key);if(event.key==='Backspace')removeDivisionDigit();if(event.key==='Enter')checkDivisionAnswer();
  } else if (!screens.concept.classList.contains('hidden')) {
    if(/^[0-9]$/.test(event.key))addConceptDigit(event.key);if(event.key==='Backspace')removeConceptDigit();if(event.key==='Enter')checkConceptAnswer();
  } else if (!screens.placeValue.classList.contains('hidden')&&isArithmeticWorkshop(placeValueState.mode)) {
    if(/^[0-9]$/.test(event.key))workshopAnswerInput(event.key);if(event.key==='Backspace')workshopAnswerInput('⌫');if(event.key==='Enter'&&!event.target.closest?.('button'))checkPlaceValue();
  } else if (!screens.race.classList.contains('hidden')) {
    if(/^[0-9]$/.test(event.key))addRaceDigit(event.key);if(event.key==='Backspace')removeRaceDigit();if(event.key==='Enter')checkRaceAnswer();
  } else if (!screens.neighbor.classList.contains('hidden')) {
    if(/^[0-9]$/.test(event.key))addNeighborDigit(event.key);if(event.key==='Backspace')removeNeighborDigit();if(event.key==='Enter')checkNeighbor();
  } else if (!screens.doubleChain.classList.contains('hidden')) {
    if(/^[0-9]$/.test(event.key))addDoubleChainDigit(event.key);if(event.key==='Backspace')removeDoubleChainDigit();if(event.key==='Enter')checkDoubleChain();
  }
});

document.getElementById('teacherResetPassword').addEventListener('click',createTeacherResetCode);

document.getElementById('teacherLoadOnline').addEventListener('click',loadAllTeacherProfiles);

window.canApplyAppUpdate=()=>!screens.profiles.classList.contains('hidden')
  &&!document.querySelector('.modal-backdrop:not(.hidden)')
  &&pendingCloudSaves.size===0&&!cloudQueueStorageFailed&&!teacherPreview;

renderCloudSyncStatus();

document.getElementById('copyTeacherResetCode').addEventListener('click',copyTeacherResetCode);
