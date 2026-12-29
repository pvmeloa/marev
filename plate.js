/* Papel de parede da constância: calendário limpo de blocos, a mesma linguagem do widget. */
const PLATE=(()=>{
const TH={marinho:['Marinho','#081431','#4d9dff','#5eead4','#ffffff','#a3b6de','#17305f','#17407e','#12455a','#2f7bff','#041029'],
 gelo:['Gelo','#eef4ff','#1f6fe6','#12a594','#0a1c44','#6478a6','#d9e5fa','#bfd8ff','#bdeee6','#8cc0ff','#ffffff'],
 preto:['Preto','#06080f','#3f93ff','#5eead4','#ffffff','#98a3bd','#171b28','#123260','#103a42','#1a4fa8','#041029']};
const F=(z,w=800)=>`italic ${w} expanded ${z*.8}px Archivo,sans-serif`,G=(z,w=600)=>`${w} ${z}px Geist,sans-serif`,TAU=Math.PI*2;
const DOW=['S','T','Q','Q','S','S','D'],MS=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
async function wall(d,t){await Promise.all([document.fonts.load('italic 800 expanded 40px Archivo'),document.fonts.load('600 20px Geist')]).catch(()=>{});
 const[,BG,OR,LI,INK,MUT,OFF,PO,PL,GL,DK]=TH[t],W=1290,H=2796,k=W/342,w=342,h=H/k,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(k,k);
 c.fillStyle=BG;c.fillRect(0,0,w,h);[[.95,-.02,.75,'66'],[-.1,1.02,.6,'30']].forEach(([x,y,r,a])=>{const g=c.createRadialGradient(w*x,h*y,0,w*x,h*y,h*r);g.addColorStop(0,GL+a);g.addColorStop(1,GL+'00');c.fillStyle=g;c.fillRect(0,0,w,h)});
 const tx=(s,x,y,f,col,al='left')=>{c.font=f;c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(s,x,y);return c.measureText(s).width};
 const cell=(x,y,s,hh,m,p,today,num,z)=>{const q=m||p,fu=q===2,sh=o=>{c.beginPath();fu?c.arc(x+s/2,y+hh/2,Math.min(s,hh)/2+o,0,TAU):c.roundRect(x-o,y-o,s+2*o,hh+2*o,Math.min(s,hh)*.3+o)};sh(0);c.fillStyle=m===2?LI:m?OR:p===2?PL:p?PO:OFF;c.fill();
  if(m&&num){const g=c.createLinearGradient(0,y,0,y+hh);g.addColorStop(0,'#ffffff40');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fill()}
  if(today){sh(num?2.8:1.3);c.strokeStyle=INK;c.lineWidth=num?2:1;c.stroke()}
  if(num)tx(String(num),x+s/2,y+hh/2+z*.35,G(z,m||today?800:600),m?DK:today?INK:p?(p===2?LI:OR):MUT,'center')};
 const X=22,V=w-44;
 // cabeçalho
 tx(d.month.toUpperCase(),X,246,F(30),INK);c.font=F(30);const a=c.measureText(String(d.active)).width;c.font=F(17);const b=c.measureText('/'+d.goal).width;tx(String(d.active),w-X-a-b-1,246,F(30),OR);tx('/'+d.goal,w-X-b,246,F(17),MUT);
 tx(d.l2,X,264,G(11.5),MUT);tx('dias ativos',w-X,264,G(11.5),MUT,'right');
 c.fillStyle=OFF;c.beginPath();c.roundRect(X,276,V,5,2.5);c.fill();const pc=d.goal?Math.min(1,d.active/d.goal):0;if(pc){c.fillStyle=OR;c.beginPath();c.roundRect(X,276,Math.max(5,V*pc),5,2.5);c.fill()}
 let end;
 if(d.year){const gx=16,mw=(V-gx*2)/3,s=(mw-6*2)/7;d.months.forEach((m,i)=>{const x=X+i%3*(mw+gx),y=312+Math.floor(i/3)*91;tx(MS[i],x,y-7,G(10.5,700),INK);for(let j=0;j<m.n;j++){const q=m.first+j;cell(x+q%7*(s+2),y+Math.floor(q/7)*(s+2),s,s,m.marks[j],m.plan[j]&&(m.future||j>=m.today-1)?m.plan[j]:0,m.now&&j===m.today-1)}});end=312+91*4-16}
 else{const g=6,s=(V-g*6)/7,hh=40,y=314;DOW.forEach((q,i)=>tx(q,X+i*(s+g)+s/2,y-10,G(11),MUT,'center'));for(let i=0;i<d.n;i++){const q=d.first+i;cell(X+q%7*(s+g),y+Math.floor(q/7)*(hh+g),s,hh,d.marks[i],d.future||i>=d.today-1?d.plan[i]:0,d.now&&i===d.today-1,i+1,14.5)}end=y+Math.ceil((d.first+d.n)/7)*(hh+g)-g}
 const ly=end+27;c.fillStyle=OR;c.beginPath();c.roundRect(X,ly-9,11,11,3.3);c.fill();tx('Academia',X+16,ly,G(11.5),MUT);c.fillStyle=LI;c.beginPath();c.arc(X+91,ly-3.500,5.500,0,TAU);c.fill();tx('Esporte',X+101,ly,G(11.5),MUT);tx(d.l3,w-X,ly,G(11.5),MUT,'right');
 return new Promise(z=>cv.toBlob(z,'image/png'))}
// 365 pontos: um por dia, aceso só quando houve treino ou jogo
async function pontos(d,t){await Promise.all([600,700].map(w=>document.fonts.load(w+' 20px Geist'))).catch(()=>{});
 const P={marinho:['#060d20','#3f93ff','#3df08b','#8fa3cf','#22335f','#3f5587'],gelo:['#eef4ff','#1f6fe6','#0f9d58','#4a5f8d','#d3def2','#aebfde'],preto:['#000000','#3f93ff','#3df08b','#a5a5aa','#2a2a2e','#56565d']}[t],[BG,TR,FU,TX,OFF,PAS]=P,W=1290,H=2796,k=W/342,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(k,k);
 c.fillStyle=BG;c.fillRect(0,0,342,H/k);
 const n=15,p=15.3,r=4.9,x0=171-p*(n-1)/2,y0=250,tx=(s,x,y,f,col,al)=>{c.font=f;c.textAlign=al;c.fillStyle=col;c.fillText(s,x,y);return c.measureText(s).width};
 d.marks.forEach((m,i)=>{const x=x0+i%n*p,y=y0+Math.floor(i/n)*p,h=i===d.today;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=m===1||m===3?TR:m===2?FU:i<d.today?PAS:OFF;c.fill();if(m===3){c.beginPath();c.arc(x,y,r,-Math.PI/4,Math.PI*.75);c.fillStyle=FU;c.fill()}if(h){if(!m){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle='#ff7a1a';c.fill()}else{c.beginPath();c.arc(x,y,r+1.7,0,TAU);c.strokeStyle='#ff7a1a';c.lineWidth=1.5;c.stroke()}}});
 const y=y0+Math.ceil(d.marks.length/n)*p+14,q=v=>d.marks.filter(m=>m===v||m===3).length,A=q(1),E=q(2),K=[...(A||!E?[[`${A} ${A===1?'treino':'treinos'}`,TR]]:[]),...(E?[[`${E} ${E===1?'esporte':'esportes'}`,FU]]:[]),[`faltam ${Math.max(0,d.marks.length-d.today-1)}`,TX]],S='  ·  ';
 // legenda: cada cor diz o que é
 c.font=G(12,700);let x=171-K.reduce((a,[t],i)=>a+c.measureText(t).width+(i?c.measureText(S).width:0),0)/2;K.forEach(([t,k],i)=>{if(i)x+=tx(S,x,y,G(12,700),TX,'left');x+=tx(t,x,y,G(12,700),k,'left')});
 return new Promise(z=>cv.toBlob(z,'image/png'))}
return{TH,wall,pontos}})();
