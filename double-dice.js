function mountDoubleDice(container, {half, base}) {
  const hint = document.createElement('p');
  const pictures = document.createElement('div');
  const canvas = document.createElement('canvas');
  const status = document.createElement('p');
  hint.textContent = half
    ? 'Zeichne mit dem Finger einen Kreis um eine der beiden gleich großen Gruppen.'
    : 'Zeichne mit dem Finger einen großen Kreis um beide gleichen Gruppen.';
  pictures.className = 'double-dice-pictures double-dice-drawing';
  canvas.className = 'double-dice-canvas';
  canvas.setAttribute('aria-label', half ? 'Eine Punktgruppe einkreisen' : 'Beide Punktgruppen einkreisen');
  status.className = 'double-dice-status';
  status.setAttribute('role', 'status');
  container.replaceChildren(hint, pictures, status);

  function makePicture(left) {
    const group = document.createElement('span');
    group.className = 'double-dice-picture';
    group.setAttribute('role', 'img');
    group.setAttribute('aria-label', `${base} Punkte im ${left?'oberen':'unteren'} Würfelbild`);
    for (let remaining = base; remaining > 0; remaining -= 5) {
      const face = document.createElement('span');
      face.className = 'double-dice-face';
      face.setAttribute('aria-hidden', 'true');
      DICE5_PATTERNS[Math.min(5, remaining)].forEach(position => {
        const pip = document.createElement('i');
        pip.dataset.position = position;
        face.append(pip);
      });
      group.append(face);
    }
    return group;
  }

  const groups = [makePicture(true), makePicture(false)];
  pictures.append(groups[0], ...(half?[]:['+']), groups[1], canvas);
  let ready = false;
  let locked = false;
  let pointer = null;
  let path = [];
  let bounds;

  function draw(close = false) {
    const context = canvas.getContext('2d');
    context.clearRect(0,0,canvas.width,canvas.height);
    if (!path.length) return;
    context.strokeStyle = '#7950a8';
    context.lineWidth = 3;
    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(path[0].x,path[0].y);
    path.slice(1).forEach(({x,y})=>context.lineTo(x,y));
    if (close) context.closePath();
    context.stroke();
  }

  function contains({x,y}) {
    let inside = false;
    for (let i=0, j=path.length-1;i<path.length;j=i++) {
      const a=path[i], b=path[j];
      if ((a.y>y)!==(b.y>y) && x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x) inside=!inside;
    }
    return inside;
  }

  function addPoint(event) {
    path.push({x:event.clientX-bounds.left,y:event.clientY-bounds.top});
  }

  canvas.addEventListener('pointerdown',event=>{
    if (locked||event.button!==0||pointer!==null) return;
    pointer=event.pointerId;
    ready=false;
    status.textContent='';
    bounds=canvas.getBoundingClientRect();
    canvas.width=Math.round(bounds.width);
    canvas.height=Math.round(bounds.height);
    path=[];
    addPoint(event);
    draw();
    if(event.isTrusted)canvas.setPointerCapture(pointer);
  });
  canvas.addEventListener('pointermove',event=>{
    if(pointer!==event.pointerId)return;
    addPoint(event);
    draw();
  });
  canvas.addEventListener('pointerup',event=>{
    if(pointer!==event.pointerId)return;
    pointer=null;
    addPoint(event);
    const first=path[0], last=path.at(-1);
    const closed=path.length>=5&&Math.hypot(first.x-last.x,first.y-last.y)<=32;
    const counts=groups.map(group=>[...group.querySelectorAll('i')].filter(pip=>{
      const rect=pip.getBoundingClientRect();
      return contains({x:rect.left+rect.width/2-bounds.left,y:rect.top+rect.height/2-bounds.top});
    }).length);
    ready=closed&&(half?counts.includes(base)&&counts.includes(0):counts.every(count=>count===base));
    if(ready){
      draw(true);
      status.textContent=half?'Dein Kreis umfasst eine Hälfte. Wie viele Punkte sind darin?':'Beide Gruppen sind im Kreis. Wie viele Punkte sind es zusammen?';
    }else{
      path=[];
      draw();
      status.textContent=!closed?'Schließe deinen Kreis möglichst am Startpunkt.':half?'Zieh den Kreis um genau eine ganze Gruppe.':'Zieh einen großen Kreis um beide ganzen Gruppen.';
    }
  });
  const cancel=event=>{
    if(pointer!==event.pointerId)return;
    pointer=null;
    path=[];
    draw();
  };
  canvas.addEventListener('pointercancel',cancel);
  canvas.addEventListener('lostpointercapture',cancel);

  return {isReady:()=>ready,lock:()=>{locked=true}};
}
