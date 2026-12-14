// Each entry is a different reasoning pattern. Numbers are regenerated on every visit.
const STORY_TEMPLATES = [
  [1,'buecher',s=>`${s.a} Bücher stehen im Regal. Mila stellt ${s.b} Bücher dazu. Wie viele stehen nun dort?`,s=>[`${s.a}+${s.b}`]],
  [1,'bus',s=>`Im Bus sitzen ${s.a+s.b} Menschen. An der Haltestelle steigen ${s.b} aus. Wie viele bleiben im Bus?`,s=>[`${s.a+s.b}-${s.b}`]],
  [1,'beete',s=>`Im Schulgarten gibt es ${s.a} Beete. In jedem wachsen ${s.b} Sonnenblumen. Wie viele Sonnenblumen sind es?`,s=>[`${s.a}*${s.b}`]],
  [1,'karten',s=>`${s.a*s.b} Spielkarten werden gleichmäßig an ${s.a} Kinder verteilt. Wie viele Karten erhält jedes Kind?`,s=>[`${s.a*s.b}/${s.a}`]],
  [1,'wanderung',s=>`Eine Wanderung ist ${s.a+s.b} Kilometer lang. Ihr seid schon ${s.a} Kilometer gegangen. Wie viele Kilometer fehlen noch?`,s=>[`${s.a+s.b}-${s.a}`]],
  [1,'brezeltueten',s=>`In der Bäckerei liegen ${s.a} Tüten bereit. In jeder Tüte sind ${s.b} Brezeln. Wie viele Brezeln sind es zusammen?`,s=>[`${s.a}*${s.b}`]],
  [1,'perlen',s=>`Für ein Armband brauchst du ${s.b} Perlen. Du bastelst ${s.a} gleiche Armbänder. Wie viele Perlen brauchst du?`,s=>[`${s.a}*${s.b}`]],
  [1,'tiere',s=>`Auf dem Bauernhof leben ${s.a} Hühner und ${s.b} Enten. Wie viele Vögel sind das zusammen?`,s=>[`${s.a}+${s.b}`]],
  [1,'teams',s=>`${s.a*s.b} Kinder bilden Teams mit jeweils ${s.b} Kindern. Wie viele Teams entstehen?`,s=>[`${s.a*s.b}/${s.b}`]],
  [1,'stickers',s=>`Noah hat ${s.a+s.b} Sticker und verschenkt ${s.a}. Wie viele behält er?`,s=>[`${s.a+s.b}-${s.a}`]],
  [1,'sitzplaetze',s=>`In der Aula stehen ${s.a} Stuhlreihen mit jeweils ${s.b} Stühlen. Wie viele Kinder können sitzen?`,s=>[`${s.a}*${s.b}`]],
  [1,'seil',s=>`Ein ${s.a*s.b} Meter langes Seil wird in ${s.a} gleich lange Stücke geteilt. Wie lang ist jedes Stück?`,s=>[`${s.a*s.b}/${s.a}`]],
  [1,'sparen',s=>`Lina hat ${s.a} Euro gespart. Zum Geburtstag bekommt sie ${s.b} Euro. Wie viel hat sie jetzt?`,s=>[`${s.a}+${s.b}`]],
  [1,'rennen',s=>`Eine Runde ist ${s.b} Meter lang. Tom läuft ${s.a} Runden. Wie viele Meter läuft er?`,s=>[`${s.a}*${s.b}`]],
  [1,'puzzle',s=>`Ein Puzzle hat ${s.a+s.b} Teile. ${s.b} Teile liegen schon richtig. Wie viele fehlen noch?`,s=>[`${s.a+s.b}-${s.b}`]],
  [1,'kekse',s=>`${s.a*s.b} Kekse kommen in Tüten mit jeweils ${s.a} Keksen. Wie viele Tüten werden gefüllt?`,s=>[`${s.a*s.b}/${s.a}`]],
  [1,'ausflug',s=>`${s.a} Kinder aus einer Klasse und ${s.b} aus einer anderen fahren ins Museum. Wie viele Kinder fahren mit?`,s=>[`${s.a}+${s.b}`]],
  [2,'basteln',s=>`${s.a} Kinder basteln je ${s.b} Papiersterne. Die Lehrerin bastelt noch ${s.c}. Wie viele Sterne sind es insgesamt?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}+${s.c}`]],
  [2,'muffins',s=>`Auf ${s.a} Blechen liegen je ${s.b} Muffins. ${s.c} werden gegessen. Wie viele bleiben übrig?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`]],
  [2,'murmelbeutel',s=>`Ben hat ${s.a*s.b-s.c} Murmeln und findet ${s.c} weitere. Er verteilt alle auf ${s.a} gleiche Beutel. Wie viele kommen in jeden Beutel?`,s=>[`${s.a*s.b-s.c}+${s.c}`,`${s.a*s.b}/${s.a}`]],
  [2,'eintritt',s=>`Für einen Ausflug kostet der Eintritt ${s.b} Euro und die Fahrt ${s.c} Euro pro Kind. ${s.a} Kinder fahren mit. Wie viel bezahlen sie zusammen?`,s=>[`${s.b}+${s.c}`,`${s.b+s.c}*${s.a}`]],
  [2,'garten',s=>`Im Garten gibt es ${s.a} Reihen mit je ${s.b} Karotten und ${s.d} Reihen mit je ${s.b} Radieschen. Wie viele Pflanzen sind es zusammen?`,s=>[`${s.a}+${s.d}`,`${s.a+s.d}*${s.b}`]],
  [2,'bibliothek',s=>`Die Bücherei erhält ${s.a} Kartons mit je ${s.b} Büchern. ${s.c} Bücher werden gleich ausgeliehen. Wie viele neue Bücher bleiben da?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`]],
  [2,'zug',s=>`Im Zug sitzen ${s.a*s.b} Menschen. ${s.c} steigen aus und ${s.d} steigen ein. Wie viele sitzen jetzt im Zug?`,s=>[`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}+${s.d}`]],
  [2,'tierfutter',s=>`${s.a} Kaninchen bekommen morgens je ${s.b} und abends je ${s.c} Futterstücke. Wie viele Futterstücke werden am Tag gebraucht?`,s=>[`${s.b}+${s.c}`,`${s.b+s.c}*${s.a}`]],
  [2,'sammeln',s=>`Ella sammelt ${s.a*s.b-s.c} Kastanien, Sam sammelt ${s.c}. Gemeinsam legen sie gleich große Haufen mit je ${s.b} Kastanien. Wie viele Haufen entstehen?`,s=>[`${s.a*s.b-s.c}+${s.c}`,`${s.a*s.b}/${s.b}`]],
  [2,'wasser',s=>`In einem Fass sind ${s.a*s.b+s.c} Liter Wasser. ${s.c} Liter werden zum Gießen verbraucht. Der Rest wird in Eimer mit je ${s.b} Litern gefüllt. Wie viele Eimer sind das?`,s=>[`${s.a*s.b+s.c}-${s.c}`,`${s.a*s.b}/${s.b}`]],
  [2,'punkte',s=>`Luca erzielt in ${s.a} Spielen jeweils ${s.b} Punkte. Für ein Foul werden ${s.c} Punkte abgezogen. Wie viele Punkte bleiben?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`]],
  [2,'taschengeld',s=>`Ava spart ${s.a} Wochen lang jeweils ${s.b} Euro. Sie hat schon vorher ${s.c} Euro gespart. Wie viel Geld hat sie nun?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}+${s.c}`]],
  [2,'sportfest',s=>`Es gibt ${s.a*s.b} Kinder. Sie bilden ${s.a} gleich große Teams. Zu jedem Team kommen noch ${s.c} Erwachsene. Wie viele Personen sind in einem Team?`,s=>[`${s.a*s.b}/${s.a}`,`${s.b}+${s.c}`]],
  [2,'baender',s=>`Für ${s.a} Geschenke brauchst du jeweils ${s.b} Zentimeter Band. Du hast ${s.a*s.b+s.c} Zentimeter. Wie viele Zentimeter bleiben übrig?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b+s.c}-${s.a*s.b}`]],
  [2,'vergleich',s=>`Nora hat ${s.a} Packungen mit je ${s.b} Karten. Ali hat ${s.a*s.b+s.c} Karten. Wie viele Karten hat Ali mehr?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b+s.c}-${s.a*s.b}`]],
  [2,'trinkflaschen',s=>`${s.a*s.b} Flaschen werden auf ${s.a} Teams verteilt. Jedes Team trinkt ${s.c} Flaschen leer. Wie viele volle Flaschen hat jedes Team noch?`,s=>[`${s.a*s.b}/${s.a}`,`${s.b}-${s.c}`]],
  [3,'ferienlager',s=>`Im Ferienlager gibt es ${s.a} Hütten mit je ${s.b} Kindern. Jedes Kind braucht ${s.d} Brote. ${s.c} Brote sind schon fertig. Wie viele müssen noch belegt werden?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}*${s.d}`,`${s.a*s.b*s.d}-${s.c}`]],
  [3,'theater',s=>`Im Theater gibt es ${s.a} Reihen mit je ${s.b} Plätzen. ${s.c} Plätze bleiben leer. Jede Person bezahlt ${s.d} Euro. Wie viele Euro werden eingenommen?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}*${s.d}`]],
  [3,'werkstatt',s=>`Eine Werkstatt hat ${s.a} Kisten mit je ${s.b} Brettern. ${s.c} Bretter werden aussortiert. Für ein Vogelhaus braucht man ${s.d} Bretter. Wie viele Vogelhäuser kann man bauen?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}/${s.d}`]],
  [3,'schulfest',s=>`${s.a} Klassen basteln je ${s.b} Karten. Jede Karte wird für ${s.d} Euro verkauft. Das Bastelmaterial kostet insgesamt ${s.c} Euro. Wie viele Euro bleiben übrig?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}*${s.d}`,`${s.a*s.b*s.d}-${s.c}`]],
  [3,'picknick',s=>`Für ein Picknick gibt es ${s.a} Kisten mit je ${s.b} Saftpackungen. ${s.c} Packungen werden zurückgelegt. Der Rest wird gleichmäßig auf ${s.d} Gruppen verteilt. Wie viele bekommt jede Gruppe?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}/${s.d}`]],
  [3,'leseprojekt',s=>`${s.a} Kinder lesen jeweils ${s.b} Seiten am Tag, und das ${s.d} Tage lang. Gemeinsam hatten sie vorher schon ${s.c} Seiten gelesen. Wie viele Seiten sind es nun insgesamt?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}*${s.d}`,`${s.a*s.b*s.d}+${s.c}`]],
  [3,'schwimmbad',s=>`${s.a} Gruppen mit je ${s.b} Kindern besuchen das Schwimmbad. ${s.c} Kinder können nicht mitkommen. Der Eintritt kostet ${s.d} Euro pro Kind. Wie viel bezahlen die Kinder zusammen?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}*${s.d}`]],
  [3,'futterplan',s=>`Im Tierheim leben ${s.a} Katzen. Jede bekommt täglich ${s.b} Futterportionen. Für ${s.d} Tage sind ${s.c} Portionen schon vorbereitet. Wie viele Portionen fehlen noch?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}*${s.d}`,`${s.a*s.b*s.d}-${s.c}`]],
  [3,'sportlager',s=>`${s.a} Kisten enthalten jeweils ${s.b} Bälle. ${s.c} Bälle sind kaputt. Die übrigen werden auf ${s.d} Schulen verteilt. Wie viele Bälle erhält jede Schule?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}/${s.d}`]],
  [3,'reisebudget',s=>`${s.a} Kinder sparen jeweils ${s.b} Euro für eine Reise. Eine Spende von ${s.c} Euro kommt dazu. Das Geld wird auf ${s.d} gleich teure Ausflugstage verteilt. Wie viel darf jeder Tag kosten?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}+${s.c}`,`${s.a*s.b+s.c}/${s.d}`]],
  [3,'buechertausch',s=>`${s.a} Klassen bringen jeweils ${s.b} Bücher zum Tauschen. ${s.c} Bücher bleiben in der Schulbibliothek. Der Rest kommt gleichmäßig auf ${s.d} Tische. Wie viele Bücher liegen auf jedem Tisch?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}/${s.d}`]],
  [3,'bauprojekt',s=>`${s.a} Kinder bauen jeweils ${s.b} kleine Türme. Für jeden Turm brauchen sie ${s.d} Steine. ${s.c} Steine liegen schon bereit. Wie viele müssen noch geholt werden?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}*${s.d}`,`${s.a*s.b*s.d}-${s.c}`]],
  [3,'apfelsaft',s=>`Die Klasse füllt ${s.a} Kisten mit je ${s.b} Flaschen Apfelsaft. ${s.c} Flaschen werden verschenkt. Die übrigen Flaschen werden für je ${s.d} Euro verkauft. Wie viele Euro nimmt die Klasse ein?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}*${s.d}`]],
  [3,'spendenlauf',s=>`${s.a} Kinder laufen jeweils ${s.b} Runden. Pro Runde werden ${s.d} Euro gespendet. ${s.c} Euro werden für Getränke ausgegeben. Wie viele Euro können gespendet werden?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}*${s.d}`,`${s.a*s.b*s.d}-${s.c}`]],
  [3,'pflanzaktion',s=>`${s.a} Klassen pflanzen je ${s.b} Blumen. ${s.c} Blumen kommen zusätzlich vom Gärtner. Alles wird gleichmäßig auf ${s.d} Beete verteilt. Wie viele Blumen wachsen in jedem Beet?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}+${s.c}`,`${s.a*s.b+s.c}/${s.d}`]],
  [3,'kunstprojekt',s=>`Für ein Kunstprojekt werden ${s.a} Packungen mit je ${s.b} Perlen gekauft. ${s.c} Perlen werden für ein Bild gebraucht. Aus dem Rest entstehen ${s.d} gleiche Ketten. Wie viele Perlen bekommt jede Kette?`,s=>[`${s.a}*${s.b}`,`${s.a*s.b}-${s.c}`,`${s.a*s.b-s.c}/${s.d}`]],
].map(([tier,id,text,steps])=>({tier,id,text,steps}));


// Picture descriptions follow the order of the quantities in each story text.
// Use only stated quantities, so the picture can help without displaying the calculation.
const STORY_GROUP_PICTURES = {
  beete: ['Beet', '🌻', 'Sonnenblumen'],
  brezeltueten: ['Tüte', '🥨', 'Brezeln'],
  perlen: ['Armband', '🔵', 'Perlen', 1, 0],
  sitzplaetze: ['Reihe', '🪑', 'Stühle'],
  rennen: ['Runde', '▰', 'Meter', 1, 0],
  basteln: ['Kind', '⭐', 'Papiersterne'],
  muffins: ['Blech', '🧁', 'Muffins'],
  eintritt: ['Kind', '€', 'Euro für Eintritt und Fahrt', 2, [0,1]],
  bibliothek: ['Karton', '📘', 'Bücher'],
  tierfutter: ['Kaninchen', '🟠', 'Futterstücke morgens und abends', 0, [1,2]],
  punkte: ['Spiel', '●', 'Punkte'],
  taschengeld: ['Woche', '€', 'Euro'],
  baender: ['Geschenk', '▰', 'Zentimeter Band'],
  vergleich: ['Packung von Nora', '🃏', 'Karten'],
  ferienlager: ['Hütte', '🧒', 'Kinder'],
  theater: ['Reihe', '💺', 'Plätze'],
  werkstatt: ['Kiste', '🪵', 'Bretter'],
  schulfest: ['Klasse', '💌', 'Karten'],
  picknick: ['Kiste', '🧃', 'Saftpackungen'],
  leseprojekt: ['Kind', '📄', 'Seiten am Tag'],
  schwimmbad: ['Gruppe', '🧒', 'Kinder'],
  futterplan: ['Katze', '🥣', 'Futterportionen pro Tag'],
  sportlager: ['Kiste', '⚽', 'Bälle'],
  reisebudget: ['Kind', '€', 'Euro'],
  buechertausch: ['Klasse', '📘', 'Bücher'],
  bauprojekt: ['Kind', '▰', 'kleine Türme'],
  apfelsaft: ['Kiste', '🧃', 'Flaschen Apfelsaft'],
  spendenlauf: ['Kind', '🏁', 'Runden'],
  pflanzaktion: ['Klasse', '🌷', 'Blumen'],
  kunstprojekt: ['Packung', '🔵', 'Perlen']
};

const STORY_QUANTITY_PICTURES = {
  buecher: [['Im Regal','📘','Bücher'],['Dazugestellt','📗','Bücher']],
  bus: [['Zu Beginn im Bus','🧍','Menschen'],['Steigen aus','🧍','Menschen']],
  karten: [['Zum Verteilen','🃏','Spielkarten'],['Kinder','🧒','Kinder']],
  wanderung: [['Gesamter Weg','▰','Kilometer'],['Schon gelaufen','▰','Kilometer']],
  tiere: [['Hühner','🐔','Hühner'],['Enten','🦆','Enten']],
  teams: [['Alle Kinder','🧒','Kinder'],['Je Team','🧒','Kinder']],
  stickers: [['Sticker am Anfang','⭐','Sticker'],['Verschenkte Sticker','⭐','Sticker']],
  seil: [['Ganzes Seil','▰','Meter'],['Gleich lange Stücke','➰','Seilstücke']],
  sparen: [['Schon gespart','€','Euro'],['Zum Geburtstag','€','Euro']],
  puzzle: [['Alle Puzzleteile','🧩','Teile'],['Schon gelegt','🧩','Teile']],
  kekse: [['Zum Einpacken','🍪','Kekse'],['In einer Tüte','🍪','Kekse']],
  ausflug: [['Erste Klasse','🧒','Kinder'],['Andere Klasse','🧒','Kinder']],
  murmelbeutel: [['Bens Murmeln','🔵','Murmeln'],['Gefunden','🟢','Murmeln'],['Gleiche Beutel','👜','Beutel']],
  zug: [['Zu Beginn im Zug','🧍','Menschen'],['Steigen aus','🧍','Menschen'],['Steigen ein','🧍','Menschen']],
  sammeln: [['Ellas Kastanien','🌰','Kastanien'],['Sams Kastanien','🌰','Kastanien'],['Je Haufen','🌰','Kastanien']],
  wasser: [['Im Fass','💧','Liter'],['Zum Gießen','💧','Liter'],['Je Eimer','💧','Liter']],
  sportfest: [['Alle Kinder','🧒','Kinder'],['Gleich große Teams','🚩','Teams'],['Erwachsene je Team','🧍','Erwachsene']],
  trinkflaschen: [['Alle Flaschen','🧴','Flaschen'],['Teams','🚩','Teams'],['Leer je Team','🧴','Flaschen']]
};

function storyPictureGroups(task){
  const numbers=task.numbers;
  if(task.id==='garten'){
    return [
      {label:'Reihe mit Karotten',icon:'🥕',unit:'Karotten',groups:numbers[0],parts:[numbers[1]]},
      {label:'Reihe mit Radieschen',icon:'🔴',unit:'Radieschen',groups:numbers[2],parts:[numbers[3]]}
    ];
  }
  const picture=STORY_GROUP_PICTURES[task.id];
  if(!picture){
    return (STORY_QUANTITY_PICTURES[task.id]||[]).map(([label,icon,unit],index)=>({
      label,icon,unit,groups:1,parts:[numbers[index]],numbered:false
    }));
  }
  const [label,icon,unit,countIndex=0,partIndices=1]=picture;
  return [{label,icon,unit,groups:numbers[countIndex],parts:[partIndices].flat().map(index=>numbers[index])}];
}
