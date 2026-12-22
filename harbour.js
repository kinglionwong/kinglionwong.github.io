(() => {
 const still=document.querySelector('img.landscape'), bg=new Image(), canvas=document.createElement('canvas');
 const c=canvas.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!c)return;
 canvas.width=1672;canvas.height=941;canvas.className='landscape';
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',still.alt);
 // Track stations in perspective: distance, x, rail level, apparent car height.
 const rail=[[0,1132,425,9],[280,1192,436,12],[520,1236,449,16],[720,1254,466,19],[910,1237,491,23],[1100,1160,515,30],[1360,1020,546,39],[1650,810,587,50],[1950,538,645,62],[2250,197,728,77],[2490,-120,814,88]];
 function point(s){
  s=Math.min(2489,Math.max(0,s));
  const i=rail.findIndex(k=>k[0]>s)-1,a=rail[i],b=rail[i+1],l=rail[i-1]||a,r=rail[i+2]||b;
  const d=b[0]-a[0],u=(s-a[0])/d;
  return [1,2,3].map(j=>a[j]+(b[j]-a[j])*u*u*(3-2*u)+u*(1-u)*d*((1-u)*(b[j]-l[j])/(b[0]-l[0])-u*(r[j]-a[j])/(r[0]-a[0])));
 }
 function car(start,index){
  const front=index===0,tail=index===15,end=start+220;
  if(end<0||start>2489)return;
  c.globalAlpha=Math.min(1,Math.max(0,(end-40)/135),Math.max(0,(2490-start)/180));
  const sections=[];
  for(let i=0;i<=110;i++){
   const s=start+2*i;
   if(s<0||s>2489)continue;
   const [x,y,h]=point(s),f=front?220-i*2:tail?i*2:220;
   const shape=.13+.87*Math.pow(Math.sin(Math.min(1,f/148)*Math.PI/2),.82);
   sections.push({x,y,h,shape,f});
  }
  if(sections.length<2)return;
  const band=(bot,top,color,stroke,list=sections)=>{
   if(list.length<2)return;
   c.beginPath();
   for(const p of list)c.lineTo(p.x,p.y-p.h*bot*p.shape);
   for(let j=list.length-1;j>=0;j--){let p=list[j];c.lineTo(p.x,p.y-p.h*top*p.shape)}
   c.closePath();c.fillStyle=color;c.fill();
   if(stroke){c.lineWidth=.95;c.strokeStyle=stroke;c.stroke()}
  };
  band(-.035,.13,'#334964');
  band(.07,1,'#f7faff','#637e9e');
  band(.08,.17,'#c6d3e4');
  band(.84,.98,'#dee9f5');
  band(.27,.39,'#174592');
  band(.22,.245,'#4177b1');
  for(let k=8- Math.max(0,Math.ceil(-start/2));k<101;k+=6){
   const p=sections[k],n=sections[k+3];
   if(!p||!n||p.f<140||p.h<19)continue;
   const w=Math.max(1.4,Math.abs(n.x-p.x));
   c.fillStyle='#425d7b';c.beginPath();c.roundRect(Math.min(n.x,p.x),p.y-.71*p.h,w,.205*p.h,w*.3);c.fill();
  }
  if(front||tail)band(.57,.86,'#274568','#7899bc',sections.filter(p=>p.f>65&&p.f<122));
 }
 function train(t){
  c.save();
  const lead=(1780+t*245)%6150;
  for(let i=15;i>=0;i--)car(lead-i*222-220,i);
  c.globalAlpha=1;
  for(const [x,y,w,h] of [[446,608,6,76],[767,519,7,92],[915,502,6,77],[1064,485,5,63],[1141,475,4,54],[1192,466,3,48],[1240,456,3,44]]){
   c.drawImage(bg,x,y,w,h,x,y,w,h);
  }
  c.restore();
 }
 const water=new Path2D('M265 468H1150L1150 479 793 522 269 649Z M320 780L563 747 768 708 821 718 510 856 323 875Z M488 705L555 687 580 731 478 753Z M681 652L776 634 788 692 663 715Z M864 623L926 601 931 644 859 668Z');
 function river(t){
  c.save();c.clip(water);
  for(let y=468;y<877;y+=2){
   const dx=2.5*Math.sin(.28*y+2*t)+1.7*Math.sin(.091*y-1.3*t);
   c.drawImage(bg,250,y,905,2,250+dx,y,905,2);
  }
  for(let i=0;i<140;i++){
   const x=305+i*317%810,y=470+i*71%391;
   const a=Math.max(0,Math.sin(i*31+1.9*t))**4;
   c.fillStyle='rgba(255,255,255,'+.86*a+')';c.fillRect(x+6*Math.sin(t+i),y,6+14*a,1.8);
  }
  c.restore();
 }
 function flock(t){
  c.strokeStyle='#2c4664';c.lineWidth=2.1;c.lineCap='round';
  for(const [i,[x,y]] of [[1434,157],[1457,144],[1480,135],[1518,154],[1534,141],[1558,145]].entries()){
   const f=Math.sin(t*(5.5+i*.21)+i*1.9),lift=4.8*f,span=9-1.8*f*f;
   c.save();c.translate(x+46*Math.sin(t*.31)+3*Math.sin(t+i),y+7*Math.sin(.76*t+i*.6)+.8*f);
   c.rotate(.18*Math.sin(t+i));
   c.beginPath();c.moveTo(-span,-lift);c.quadraticCurveTo(-4,-3-lift*.4,0,1);c.quadraticCurveTo(4,-3-lift*.4,span,-lift);c.stroke();c.restore();
  }
 }
 let visible=false,clock=0,last=0,id;
 function tick(ms){
  if(last)clock+=Math.min(80,ms-last)/1000;last=ms;
  c.drawImage(bg,0,0);river(clock);train(clock);flock(clock);
  id=requestAnimationFrame(next);
 }
 function next(ms){if(ms-last>=32)tick(ms);else id=requestAnimationFrame(next)}
 function update(){
  cancelAnimationFrame(id);last=0;
  if(reduced.matches){canvas.replaceWith(still);return}
  if(still.isConnected)still.replaceWith(canvas);
  if(visible&&!document.hidden)id=requestAnimationFrame(tick);
 }
 bg.onload=()=>{
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(still.closest('.hero'));
  reduced.addEventListener('change',update);document.addEventListener('visibilitychange',update);
 };
 bg.src='railway.png';
})();
