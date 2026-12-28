/* Desenhos animados dos exercícios. Ângulos em graus: 0 direita, 90 baixo.
   Lado: p quadril, t ângulo do tronco, w mão (IK) ou a [braço, antebraço], f pé (IK) ou l [coxa, canela].
   Frente: a e l espelhados. A = início, B = fim. */
const FIG=(()=>{
const R=Math.PI/180,at=(o,a,l)=>[o[0]+l*Math.cos(a*R),o[1]+l*Math.sin(a*R)],mix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
const ik=(o,g,l1,l2,s)=>{const dx=g[0]-o[0],dy=g[1]-o[1],d=Math.min(Math.hypot(dx,dy),l1+l2-.1),b=Math.atan2(dy,dx),c=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));const j=[o[0]+l1*Math.cos(b+s*c),o[1]+l1*Math.sin(b+s*c)];return[j,[o[0]+d*Math.cos(b),o[1]+d*Math.sin(b)]]};
const box=(x,y,w,h,r=3,rot='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="eq" ${rot&&`transform="rotate(${rot})"`}/>`;
const FLOOR='<line x1="8" x2="192" y1="142" y2="142" class="fl"/>';
const bench=box(44,99,86,8)+box(58,107,6,34)+box(112,107,6,34),inc=box(96,111,34,8)+box(46,96,64,8,3,'35 108 111')+box(104,118,6,23);
const seat=(x,b=1)=>box(x-16,105,38,8)+box(x-2,113,6,28)+(b?box(x-20,48,7,56):'');
const tower=x=>box(x,4,8,137);
const lie={p:[112,92],t:180,f:[146,138],eb:-1,kb:-1},sit=x=>({p:[x,98],t:-92,f:[x+34,138],eb:1,kb:-1}),st={p:[100,75],t:-90,f:[100,138],eb:1,kb:-1};
const S=(n,m,base,A,B,o={})=>({n,m,A:{...base,...A},B:{...base,...B},...o}),F=(n,m,A,B,o={})=>({n,m,front:1,A,B,...o});
const L={
corrida:S('Corrida','quad',{...st,p:[98,72],t:-78,f:undefined},{l:[45,85],ff:[70,128],a:[130,40]},{l:[95,165],ff:[132,112],a:[60,-30]},{hide:1}),
fute:S('Futevôlei','quad',{...st,p:[84,75],t:-100,f:undefined,ff:[80,138],a:[150,170]},{l:[80,110]},{l:[-18,-8]},{eq:'<line x1="176" x2="176" y1="20" y2="142" class="fl"/>',ball:1,hide:1}),
supino:S('Supino reto com barra','peito',lie,{w:[72,76]},{w:[69,47]},{eq:bench,hold:'plate'}),
supinoh:S('Supino reto com halteres','peito',lie,{w:[74,78]},{w:[69,47]},{eq:bench,hold:'db'}),
supinomaq:S('Supino na máquina','peito',sit(84),{w:[100,66]},{w:[127,58]},{eq:seat(84)+tower(30),hold:'grip'}),
flexao:S('Flexão de braço','peito',{f:[165,130],w:[62,137],eb:-1,kb:-1},{p:[101,123],t:186},{p:[105,108],t:200},{}),
inclinado:S('Supino inclinado com halteres','peito',{p:[108,104],t:-145,f:[146,138],eb:-1,kb:-1},{w:[84,68]},{w:[78,36]},{eq:inc,hold:'db'}),
inclinadob:S('Supino inclinado com barra','peito',{p:[108,104],t:-145,f:[146,138],eb:-1,kb:-1},{w:[84,68]},{w:[78,36]},{eq:inc,hold:'plate'}),
cross:F('Crucifixo declinado no crossover','peito',{a:[-12,-25]},{a:[66,112]},{eq:tower(6)+tower(186),cab:[186,8],hold:'grip'}),
voador:F('Voador (peck deck)','peito',{q:[138,48,160,46]},{q:[123,57,105,54]},{seat:1,hold:'grip'}),
desmaq:S('Desenvolvimento na máquina','ombro',sit(92),{w:[106,50]},{w:[98,12]},{eq:seat(92)+tower(52),hold:'grip'}),
desh:S('Desenvolvimento sentado com halteres','ombro',sit(92),{w:[106,50]},{w:[98,12]},{eq:seat(92),hold:'db'}),
lateral:F('Elevação lateral','ombro',{a:[82,86]},{a:[2,-2]},{hold:'db'}),
lateralp:F('Elevação lateral na polia','ombro',{a:[82,92]},{a:[2,-2]},{cab:[62,138],hold:'grip'}),
frances:S('Tríceps francês com halter sentado','tri',sit(92),{a:[-82,-222]},{a:[-86,-88]},{eq:seat(92),hold:'db'}),
testa:S('Tríceps testa','tri',lie,{a:[-95,-205]},{a:[-92,-90]},{eq:bench,hold:'plate'}),
corda:S('Tríceps na corda','tri',{...st,t:-82},{a:[92,-25]},{a:[95,82]},{eq:tower(150),cab:[148,8],hold:'grip'}),
tribarra:S('Tríceps na polia com barra','tri',{...st,t:-82},{a:[92,-25]},{a:[95,78]},{eq:tower(150),cab:[148,8],hold:'bar'}),
puxada:S('Puxada pronada na frente','costas',{...sit(84),t:-98},{w:[98,12]},{w:[104,48]},{eq:seat(84,0)+box(100,78,28,8)+tower(170),cab:[112,2],hold:'bar'}),
puxadat:S('Puxada com triângulo','costas',{...sit(84),t:-102},{w:[100,12]},{w:[96,58]},{eq:seat(84,0)+box(100,78,28,8)+tower(170),cab:[112,2],hold:'grip'}),
barrafixa:S('Barra fixa','costas',{w:[100,12],eb:1,l:[84,130]},{p:[98,101],t:-90},{p:[92,57],t:-96},{eq:box(98,4,4,8)+box(40,2,120,5),esc:1,hold:'grip'}),
baixa:S('Remada baixa com triângulo','costas',{p:[70,104],f:[126,112],eb:1,kb:-1},{t:-76,w:[122,82]},{t:-98,w:[86,84]},{eq:box(40,111,64,8)+box(50,119,6,22)+box(134,92,7,38)+tower(176),cab:[176,96],hold:'grip'}),
remmaq:S('Remada na máquina','costas',sit(78),{w:[122,62]},{w:[92,74]},{eq:seat(78,0)+box(92,48,7,34)+tower(150),hold:'grip'}),
serrote:S('Remada serrote com joelho no banco','costas',{p:[70,78],t:-14,f:[66,138],eb:1,kb:-1,fw:[124,104],ff:[40,100]},{w:[113,112]},{w:[92,82]},{eq:box(30,105,112,8)+box(44,113,6,28)+box(124,113,6,28),hold:'db'}),
curvada:S('Remada curvada com barra','costas',{p:[82,82],t:-28,f:[94,138],eb:1,kb:-1},{w:[120,105]},{w:[100,82]},{hold:'plate'}),
pulldown:S('Pull down com corda','costas',{...st,p:[84,77],t:-66,f:[92,138]},{a:[-35,-30]},{a:[92,88]},{eq:tower(172),cab:[170,8],hold:'grip'}),
pullover:S('Pullover com halter','costas',lie,{a:[-172,-178]},{a:[-88,-92]},{eq:bench,hold:'db'}),
rosca:S('Rosca direta com halteres','bi',st,{a:[90,82]},{a:[82,-58]},{hold:'db'}),
roscab:S('Rosca direta com barra','bi',st,{a:[90,82]},{a:[82,-58]},{hold:'plate'}),
roscap:S('Rosca na polia','bi',st,{a:[90,78]},{a:[82,-58]},{eq:tower(160),cab:[158,134],hold:'bar'}),
alternada:S('Rosca alternada','bi',{...st,fa:[92,88]},{a:[90,82]},{a:[80,-58]},{hold:'db',fh:1}),
martelo:S('Rosca martelo com halteres','bi',st,{a:[90,82]},{a:[82,-52]},{hold:'dbv'}),
scott:S('Rosca Scott','bi',{...sit(74),t:-78},{a:[42,38]},{a:[42,-85]},{eq:seat(74,0)+box(90,70,40,8,3,'42 90 70')+box(104,90,6,51),hold:'plate'}),
smith:S('Agachamento no Smith','quad',{f:[104,138],eb:1,kb:-1},{p:[100,75],t:-86,w:[108,38]},{p:[78,106],t:-55,w:[106,76]},{eq:'<line x1="104" x2="104" y1="4" y2="141" class="fl"/>'+tower(150),sh:'plate'}),
livre:S('Agachamento livre','quad',{f:[104,138],eb:1,kb:-1},{p:[100,75],t:-86,w:[108,38]},{p:[78,106],t:-55,w:[106,76]},{sh:'plate'}),
goblet:S('Agachamento goblet','quad',{f:[104,138],eb:1,kb:-1},{p:[100,75],t:-88,w:[116,46]},{p:[80,108],t:-66,w:[116,80]},{hold:'dbv'}),
legpress:S('Leg press 45°','quad',{p:[72,112],t:-145,w:[70,116],eb:1,kb:-1,toe:[8,-9]},{f:[92,86]},{f:[115,68]},{eq:box(34,117,60,8)+box(24,82,58,8,3,'35 72 117')+'<line x1="86" x2="170" y1="138" y2="54" class="fl"/>',ft:'plat'}),
hack:S('Agachamento hack','quad',{f:[128,132],eb:1,kb:-1},{p:[98,79],t:-118,w:[84,48]},{p:[110,102],t:-118,w:[96,71]},{eq:box(114,134,34,7)+'<line x1="60" x2="122" y1="10" y2="130" class="fl"/>',sh:'pad'}),
bulgaro:S('Agachamento búlgaro','quad',{f:[122,138],ff:[58,108],eb:1,kb:-1},{p:[98,82],t:-84,w:[102,84]},{p:[92,104],t:-72,w:[106,106]},{eq:box(34,112,34,8)+box(48,120,6,21),hold:'db'}),
afundo:S('Afundo com halteres','quad',{f:[126,138],ff:[66,134],eb:1,kb:-1},{p:[98,84],t:-90,w:[98,86]},{p:[96,106],t:-88,w:[98,108]},{hold:'db'}),
extensora:S('Cadeira extensora','quad',{p:[78,96],t:-100,w:[84,98],eb:1},{l:[0,95]},{l:[0,4]},{eq:seat(80),ft:'roll'}),
stiff:S('Stiff com barra','post',{f:[98,138],eb:1,kb:-1},{p:[96,76],t:-88,w:[104,78]},{p:[84,79],t:-14,w:[122,114]},{hold:'plate'}),
stiffh:S('Stiff com halteres','post',{f:[98,138],eb:1,kb:-1},{p:[96,76],t:-88,w:[104,78]},{p:[84,79],t:-14,w:[122,114]},{hold:'db'}),
mesaflex:S('Mesa flexora','post',{p:[96,90],t:180,w:[44,112],eb:-1},{l:[2,2]},{l:[2,-112]},{eq:box(38,99,94,8)+box(58,107,6,34)+box(112,107,6,34),ft:'roll'}),
cadflex:S('Cadeira flexora','post',{p:[78,96],t:-100,w:[84,98],eb:1},{l:[0,6]},{l:[0,105]},{eq:seat(80),ft:'roll'}),
flexpe:S('Flexora em pé','post',{p:[100,75],t:-78,w:[132,60],eb:1,ff:[100,138]},{l:[90,92]},{l:[92,185]},{eq:tower(134),ft:'roll'}),
pelvica:S('Elevação pélvica com barra','post',{f:[142,138],kb:-1,eb:1},{p:[100,122],t:-138,w:[100,112]},{p:[110,92],t:-180,w:[108,84]},{eq:box(38,100,34,8)+box(50,108,6,33),hip:'plate'}),
pant:S('Panturrilha em pé','pant',{t:-90,eb:1,kb:-1,at:[111,134]},{p:[100,76],f:[100,138],w:[112,44]},{p:[100,64],f:[102,125],w:[112,32]},{eq:box(104,136,34,5)+tower(150),sh:'pad'}),
pantsent:S('Panturrilha sentado','pant',{p:[74,100],t:-88,eb:1,kb:-1,at:[116,134]},{f:[106,138],w:[106,84]},{f:[108,126],w:[108,76]},{eq:seat(76,0)+box(110,136,30,5),kn:'pad'}),
pantdeg:S('Panturrilha no degrau com halter','pant',{t:-90,eb:1,kb:-1,at:[111,134]},{p:[100,76],f:[100,138],w:[100,78]},{p:[100,64],f:[102,125],w:[100,66]},{eq:box(104,136,34,5),hold:'db'}),
inverso:F('Crucifixo inverso na máquina','ombro',{q:[123,57,105,54]},{q:[138,48,160,46]},{seat:1,hold:'grip'}),
inversoh:F('Crucifixo inverso com halteres','ombro',{a:[86,96],y:80},{a:[4,-4],y:80},{tr:14,hold:'db'}),
facepull:S('Face pull na polia','ombro',{...st,t:-94},{w:[138,40]},{w:[108,22]},{eq:tower(176),cab:[176,36],hold:'grip'}),
adutora:F('Cadeira adutora','adu',{a:[80,100],l:[28,88]},{a:[80,100],l:[76,92]},{seat:1,own:1}),
sumo:F('Agachamento sumô com halter','adu',{a:[80,110],y:80,fx:36},{a:[80,110],y:106,fx:36},{hold:'one'}),
adupolia:F('Adução na polia','adu',{a:[60,130],l:[58,62]},{a:[60,130],l:[88,92]},{cab:[186,132],cf:1,eq:tower(186)}),
/* mais opções para trocar */
supinodec:S('Supino declinado com halteres','peito',{...lie,p:[114,90],t:170,f:[148,112]},{w:[76,84]},{w:[72,54]},{eq:box(50,97,82,8,3,'-10 112 97')+box(66,108,6,33)+box(116,100,6,41)+box(140,116,18,6),hold:'db'}),
inclinadom:S('Supino inclinado na máquina','peito',sit(84),{w:[100,62]},{w:[122,36]},{eq:seat(84)+tower(30),hold:'grip'}),
crossb:F('Crucifixo na polia baixa','peito',{a:[62,48]},{a:[15,200]},{eq:tower(6)+tower(186),cab:[186,132],hold:'grip'}),
paralelas:S('Mergulho nas paralelas','peito',{w:[106,86],l:[75,180],eb:-1,t:-76},{p:[92,100]},{p:[94,83]},{eq:box(70,87,72,5)+box(76,92,5,50)+box(131,92,5,50),hold:'grip'}),
frontal:S('Elevação frontal com halteres','ombro',st,{a:[84,82]},{a:[0,-2]},{hold:'db'}),
frontalp:S('Elevação frontal na polia','ombro',st,{a:[88,84]},{a:[0,-2]},{eq:tower(30),cab:[38,134],hold:'grip'}),
desb:S('Desenvolvimento sentado com barra','ombro',sit(92),{w:[108,48]},{w:[98,14]},{eq:seat(92),hold:'plate'}),
arnold:S('Desenvolvimento Arnold','ombro',sit(92),{w:[114,58]},{w:[98,12]},{eq:seat(92),hold:'dbv'}),
alta:F('Remada alta com halteres','ombro',{a:[80,96]},{a:[-8,142]},{hold:'db'}),
laterals:F('Elevação lateral sentado','ombro',{a:[80,86]},{a:[2,-2]},{seat:1,hold:'db'}),
lateralm:F('Elevação lateral na máquina','ombro',{a:[66,20]},{a:[2,-20]},{seat:1,hold:'grip'}),
inversop:F('Crucifixo inverso na polia','ombro',{q:[122,43,105,39]},{q:[138,35,160,33]},{eq:tower(6)+tower(186),cab:[14,34],hold:'grip'}),
francesp:S('Tríceps francês na polia','tri',{...st,p:[96,86],t:-80},{a:[-82,-222]},{a:[-80,-78]},{eq:tower(40),cab:[48,134],hold:'grip'}),
coice:S('Tríceps coice com halter','tri',{p:[82,82],t:-28,f:[94,138],kb:-1},{a:[160,84]},{a:[160,164]},{hold:'db'}),
testah:S('Tríceps testa com halteres','tri',lie,{a:[-95,-205]},{a:[-92,-90]},{eq:bench,hold:'db'}),
fechado:S('Supino fechado com barra','tri',lie,{w:[82,76]},{w:[70,47]},{eq:bench,hold:'plate'}),
mbanco:S('Mergulho no banco','tri',{w:[78,95],f:[148,136],eb:-1,kb:-1,t:-90},{p:[98,122]},{p:[98,99]},{eq:box(44,97,40,8)+box(56,105,6,36),hold:'grip'}),
tritesta:S('Tríceps testa na polia','tri',lie,{a:[-100,-205]},{a:[-100,-96]},{eq:bench+tower(18),cab:[26,134],hold:'bar'}),
puxadas:S('Puxada supinada na frente','costas',{...sit(84),t:-100},{w:[100,12]},{w:[100,54]},{eq:seat(84,0)+box(100,78,28,8)+tower(170),cab:[112,2],hold:'bar'}),
barrafixas:S('Barra fixa supinada','costas',{w:[104,12],eb:1,l:[84,130]},{p:[98,101],t:-90},{p:[92,57],t:-96},{eq:box(102,4,4,8)+box(40,2,120,5),esc:1,hold:'grip'}),
cavalinho:S('Remada cavalinho','costas',{p:[82,82],t:-30,f:[94,138],eb:1,kb:-1},{w:[122,108]},{w:[108,82]},{eq:'<line x1="30" x2="150" y1="140" y2="112" class="fl"/>',hold:'plate'}),
curvadah:S('Remada curvada com halteres','costas',{p:[82,82],t:-28,f:[94,138],eb:1,kb:-1},{w:[120,105]},{w:[98,82]},{hold:'db'}),
rembanco:S('Remada no banco inclinado com halteres','costas',{p:[74,98],t:-38,f:[52,138],eb:1,kb:1},{w:[112,114]},{w:[90,92]},{eq:box(70,96,62,8,3,'-38 74 100')+box(104,86,6,55),hold:'db'}),
rempolia:S('Remada unilateral na polia','costas',{p:[88,88],t:-72,f:[116,138],ff:[70,138],eb:1,kb:-1},{w:[144,72]},{w:[104,76]},{eq:tower(176),cab:[176,84],hold:'grip'}),
concentrada:S('Rosca concentrada','bi',{p:[74,98],t:-52,f:[110,138],eb:1,kb:-1},{a:[78,84]},{a:[78,-62]},{eq:seat(74,0),hold:'db'}),
roscai:S('Rosca inclinada com halteres','bi',{p:[108,104],t:-125,f:[146,138],kb:-1},{a:[96,88]},{a:[92,-48]},{eq:box(96,111,34,8)+box(42,100,70,8,3,'55 108 111')+box(104,118,6,23),hold:'db'}),
marteloc:S('Rosca martelo na corda','bi',st,{a:[90,78]},{a:[84,-52]},{eq:tower(160),cab:[158,134],hold:'grip'}),
scottm:S('Rosca Scott na máquina','bi',{...sit(74),t:-78},{a:[42,38]},{a:[42,-85]},{eq:seat(74,0)+box(90,70,40,8,3,'42 90 70')+box(104,90,6,51)+tower(160),hold:'grip'}),
roscainv:S('Rosca inversa com barra','bi',st,{a:[90,82]},{a:[84,-50]},{hold:'plate'}),
frontb:S('Agachamento frontal com barra','quad',{f:[104,138],eb:1,kb:-1},{p:[100,75],t:-88,w:[114,34]},{p:[82,106],t:-68,w:[112,68]},{hold:'plate'}),
subida:S('Subida no banco com halteres','quad',{f:[120,120],eb:1,kb:-1},{p:[92,80],t:-76,w:[106,82],ff:[86,138]},{p:[114,60],t:-86,w:[116,62],ff:[106,118]},{eq:box(100,124,44,17),hold:'db'}),
legh:S('Leg press horizontal','quad',{p:[66,100],t:-118,w:[72,104],eb:1,kb:-1,toe:[2,-12]},{f:[98,84]},{f:[126,84]},{eq:seat(66,0)+box(40,50,7,52,3,'-28 44 100')+tower(168),ft:'platv'}),
afundos:S('Afundo no Smith','quad',{f:[126,138],ff:[66,134],eb:1,kb:-1},{p:[98,84],t:-90,w:[104,46]},{p:[96,106],t:-90,w:[102,68]},{eq:'<line x1="98" x2="98" y1="4" y2="141" class="fl"/>'+tower(160),sh:'plate'}),
extu:S('Cadeira extensora unilateral','quad',{p:[78,96],t:-100,w:[84,98],eb:1,ff:[106,126]},{l:[0,95]},{l:[0,4]},{eq:seat(80),ft:'roll'}),
terra:S('Levantamento terra','post',{f:[100,138],eb:1,kb:-1},{p:[76,104],t:-34,w:[114,125]},{p:[98,75],t:-90,w:[104,78]},{hold:'plate'}),
bomdia:S('Bom dia com barra','post',{f:[98,138],eb:1,kb:-1},{p:[96,76],t:-88,w:[108,40]},{p:[82,79],t:-20,w:[128,76]},{sh:'plate'}),
stiffu:S('Stiff unilateral com halter','post',{f:[98,138],eb:1,kb:-1},{p:[96,76],t:-88,w:[104,78],ff:[92,136]},{p:[92,77],t:-12,w:[128,110],ff:[34,92]},{hold:'db'}),
pullthru:S('Extensão de quadril na polia','post',{f:[106,138],eb:1,kb:-1},{p:[84,82],t:-18,w:[88,104]},{p:[104,75],t:-90,w:[110,78]},{eq:tower(20),cab:[28,130],hold:'grip'}),
pelvicam:S('Elevação pélvica na máquina','post',{f:[142,138],kb:-1,eb:1},{p:[100,122],t:-138,w:[100,112]},{p:[110,92],t:-180,w:[108,84]},{eq:box(38,100,34,8)+box(50,108,6,33)+tower(170),hip:'pad'}),
flexu:S('Mesa flexora unilateral','post',{p:[96,90],t:180,w:[44,112],eb:-1,ff:[159.6,91]},{l:[2,2]},{l:[2,-112]},{eq:box(38,99,94,8)+box(58,107,6,34)+box(112,107,6,34),ft:'roll'}),
pantleg:S('Panturrilha no leg press','pant',{p:[72,112],t:-145,w:[70,116],eb:1,kb:-1,toe:[9,-8]},{f:[112,68]},{f:[117,64]},{eq:box(34,117,60,8)+box(24,82,58,8,3,'35 72 117')+'<line x1="86" x2="170" y1="138" y2="54" class="fl"/>',ft:'plat'}),
pantsmith:S('Panturrilha no Smith','pant',{t:-90,eb:1,kb:-1,at:[111,134]},{p:[100,76],f:[100,138],w:[108,38]},{p:[100,64],f:[102,125],w:[108,26]},{eq:box(104,136,34,5)+'<line x1="100" x2="100" y1="2" y2="141" class="fl"/>'+tower(150),sh:'plate'}),
pantu:S('Panturrilha unilateral com halter','pant',{t:-90,eb:1,kb:-1,at:[111,134]},{p:[100,76],f:[100,138],w:[100,78],ff:[84,120]},{p:[100,64],f:[102,125],w:[100,66],ff:[84,108]},{eq:box(104,136,34,5),hold:'db'}),
panthack:S('Panturrilha no hack','pant',{t:-118,eb:1,kb:-1,at:[140,128]},{p:[98,79],f:[128,132],w:[84,48]},{p:[93,70],f:[126,121],w:[79,39]},{eq:box(130,132,28,7)+'<line x1="60" x2="122" y1="10" y2="130" class="fl"/>',sh:'pad'}),
sumob:F('Levantamento terra sumô','adu',{a:[84,96],y:104,fx:38},{a:[84,96],y:78,fx:38},{hold:'plate'}),
sumos:F('Agachamento sumô no Smith','adu',{a:[30,-150],y:80,fx:38},{a:[30,-150],y:106,fx:38},{eq:tower(20)+tower(172),hold:'grip'}),
legsumo:S('Leg press com pés afastados','adu',{p:[72,112],t:-145,w:[70,116],eb:1,kb:-1,toe:[8,-9]},{f:[92,86]},{f:[115,68]},{eq:box(34,117,60,8)+box(24,82,58,8,3,'35 72 117')+'<line x1="86" x2="170" y1="138" y2="54" class="fl"/>',ft:'plat'}),
sumop:F('Agachamento sumô na polia','adu',{a:[80,110],y:80,fx:36},{a:[80,110],y:106,fx:36},{eq:box(88,136,24,6),hold:'one'}),
/* exercícios que aparecem nas listas de treinadores e faltavam no app */
inclinadosm:S('Supino inclinado no Smith','peito',{p:[108,104],t:-145,f:[146,138],eb:-1,kb:-1},{w:[82,68]},{w:[80,36]},{eq:inc+'<line x1="81" x2="81" y1="2" y2="141" class="fl"/>'+tower(20),hold:'plate'}),
crucih:S('Crucifixo com halteres','peito',lie,{q:[69,95,70,90]},{q:[70,70,69,47]},{eq:bench,hold:'db'}),
cavpeito:S('Remada cavalinho com apoio no peito','costas',{p:[74,98],t:-38,f:[52,138],eb:1,kb:1},{w:[118,112]},{w:[98,90]},{eq:box(70,96,62,8,3,'-38 74 100')+box(104,86,6,55)+'<line x1="40" x2="150" y1="141" y2="106" class="fl"/>',hold:'plate'}),
meadows:S('Remada Meadows','costas',{p:[82,82],t:-26,f:[108,138],ff:[62,138],eb:1,kb:-1},{w:[126,108]},{w:[104,82]},{eq:'<line x1="20" x2="150" y1="140" y2="108" class="fl"/>',hold:'plate'}),
pulloverm:S('Pullover na máquina','costas',sit(84),{a:[-78,-84]},{a:[62,40]},{eq:seat(84)+tower(30),hold:'grip'}),
puxadau:S('Puxada unilateral na polia','costas',{...sit(84),t:-96},{w:[106,14]},{w:[100,58]},{eq:seat(84,0)+box(100,78,28,8)+tower(170),cab:[116,2],hold:'grip'}),
barrafixan:S('Barra fixa com pegada neutra','costas',{w:[102,12],eb:1,l:[84,130]},{p:[98,101],t:-90},{p:[92,57],t:-96},{eq:box(100,4,4,8)+box(40,2,120,5),esc:1,hold:'grip'}),
encolh:S('Encolhimento com halteres','costas',{p:[100,75],f:[100,138],t:-90,eb:1,kb:-1},{tl:43,a:[78,84]},{tl:50,a:[78,84]},{hold:'db'}),
elevy:F('Elevação em Y na polia','ombro',{a:[66,82]},{a:[-46,-52]},{eq:tower(6)+tower(186),cab:[186,132],hold:'grip'}),
desbsm:S('Desenvolvimento no Smith','ombro',sit(92),{w:[107,48]},{w:[105,14]},{eq:seat(92)+'<line x1="106" x2="106" y1="2" y2="141" class="fl"/>'+tower(160),hold:'plate'}),
spider:S('Rosca spider','bi',{p:[74,98],t:-46,f:[52,138],kb:1},{a:[90,84]},{a:[90,-42]},{eq:box(70,96,62,8,3,'-46 74 100')+box(100,80,6,61),hold:'db'}),
bayes:S('Rosca na polia de costas','bi',{...st,p:[104,75],f:[112,138],ff:[90,138]},{a:[122,112]},{a:[104,-48]},{eq:tower(30),cab:[38,132],hold:'grip'}),
passada:S('Passada com halteres','quad',{eb:1,kb:-1},{p:[92,78],t:-88,f:[96,138],ff:[74,132],w:[92,80]},{p:[104,104],t:-88,f:[134,138],ff:[72,132],w:[106,106]},{hold:'db'}),
legpu:S('Leg press unilateral','quad',{p:[72,112],t:-145,w:[70,116],eb:1,kb:-1,toe:[8,-9],ff:[128,132]},{f:[92,86]},{f:[115,68]},{eq:box(34,117,60,8)+box(24,82,58,8,3,'35 72 117')+'<line x1="86" x2="170" y1="138" y2="54" class="fl"/>',ft:'plat'}),
pendulo:S('Agachamento pêndulo','quad',{f:[124,134],eb:1,kb:-1},{p:[100,77],t:-108,w:[92,42]},{p:[96,108],t:-98,w:[96,72]},{eq:box(108,136,36,6)+'<path d="M58 4Q52 70 84 136" class="fl" fill="none"/>',sh:'pad'}),
hiper:S('Extensão lombar no banco 45°','post',{p:[96,82],f:[58,130],kb:1},{t:48,a:[158,26]},{t:-46,a:[84,-60]},{eq:box(74,92,30,8,3,'-45 88 96')+box(50,132,60,6)+box(84,98,6,36)}),
abdutora:F('Cadeira abdutora','post',{a:[80,100],l:[74,92]},{a:[80,100],l:[24,88]},{seat:1,own:1}),
coicep:S('Coice na polia','post',{p:[92,76],t:-62,w:[140,58],eb:1,ff:[92,138]},{l:[70,92]},{l:[150,158]},{eq:tower(142),ft:'roll'}),
abdpolia:F('Abdução de quadril na polia','post',{a:[60,130],l:[92,92]},{a:[60,130],l:[54,58]},{cab:[14,132],cf:1,eq:tower(6)}),
pelvicau:S('Elevação pélvica com uma perna','post',{f:[142,138],kb:-1,eb:1},{ff:[140,98],p:[100,122],t:-138,w:[100,112]},{ff:[150,68],p:[110,92],t:-180,w:[108,84]},{eq:box(38,100,34,8)+box(50,108,6,33)}),
afundosp:S('Afundo no Smith com o pé da frente elevado','post',{f:[128,128],ff:[62,134],eb:1,kb:-1},{p:[98,80],t:-86,w:[106,44]},{p:[92,108],t:-80,w:[106,70]},{eq:'<line x1="100" x2="100" y1="4" y2="141" class="fl"/>'+tower(166)+box(112,131,36,10),sh:'plate'}),
nordica:S('Flexão nórdica','post',{a:[60,-30],at:[52,130]},{p:[92,100],t:-88,l:[90,182]},{p:[116,112],t:-34,l:[142,182]},{eq:box(48,116,20,8)}),
abpolia:S('Abdominal na polia','abd',{p:[78,106],l:[74,176],eb:1},{t:-70,a:[-20,-130]},{t:2,a:[52,-115]},{eq:tower(172),cab:[168,6],hold:'grip'}),
abmaq:S('Abdominal na máquina','abd',{p:[84,98],f:[116,138],kb:-1},{t:-100,a:[-30,-120]},{t:-48,a:[20,-96]},{eq:seat(84)+tower(34),hold:'grip'}),
pernas:S('Elevação de pernas na barra','abd',{p:[98,101],t:-90,w:[100,12],eb:1},{l:[88,94]},{l:[-8,34]},{eq:box(98,4,4,8)+box(40,2,120,5),esc:1,hold:'grip'}),
abbanco:S('Abdominal no banco declinado','abd',{p:[116,88],f:[150,112],kb:-1},{t:-198,a:[-60,30]},{t:-126,a:[12,102]},{eq:box(46,100,84,8,3,'-14 116 100')+box(62,116,6,25)+box(118,102,6,39)+box(142,116,20,6)}),
roda:S('Roda abdominal','abd',{eb:-1,at:[32,138]},{p:[64,104],t:-20,l:[92,178],w:[112,129]},{p:[89,118],t:-2,l:[146,178],w:[174,129]},{hold:'plate'}),
prancha:S('Prancha','abd',{f:[166,132],a:[92,182],kb:-1},{p:[104,117],t:187},{p:[104,114],t:189},{})
};
const PART={abd:'abd',peito:'chest',costas:'back',ombro:'delt',bi:'ua',tri:'ua',quad:'th',post:'th',pant:'sh',adu:'th'};
const held={plate:'<circle r="13" class="pl"/><circle r="4" class="hub"/>',db:'<rect x="-10" y="-5" width="20" height="10" rx="3" class="pl"/><rect x="-4" y="-2.5" width="8" height="5" class="hub"/>',dbv:'<rect x="-5" y="-10" width="10" height="20" rx="3" class="pl"/>',grip:'<circle r="4.5" class="pl"/>',bar:'<rect x="-7" y="-3" width="14" height="6" rx="3" class="pl"/>',plat:'<rect x="6" y="-20" width="7" height="40" rx="2" class="pl" transform="rotate(-45)"/>',platv:'<rect x="4" y="-20" width="7" height="40" rx="2" class="pl"/>',roll:'<circle r="6" class="pl"/>',pad:'<rect x="-9" y="-9" width="18" height="8" rx="3" class="pl"/>'};
const N=8,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const seq=f=>{const v=[...Array(N+1)].map((_,i)=>f((1-Math.cos(Math.PI*i/N))/2));return[...v,v[N],...v.slice(0,N).reverse(),v[0]]},P=a=>a.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ');
const anim=(attr,v,tag='animate',x='')=>calm?'':`<${tag} attributeName="${attr}" ${x} dur="3.2s" repeatCount="indefinite" values="${v.join(';')}"/>`;
const line=(f,c)=>{const v=seq(k=>P(f(k)));return`<polyline class="${c}" points="${calm?v[N]:v[0]}">${anim('points',v)}</polyline>`};
const move=(f,s)=>{const v=seq(k=>f(k).map(n=>n.toFixed(1)).join(','));return`<g transform="translate(${calm?v[N]:v[0]})">${anim('transform',v,'animateTransform','type="translate"')}${s}</g>`};
function side(d){
 const J=k=>{const g=n=>d.A[n]===undefined?undefined:mix(d.A[n],d.B[n],k),p=g('p'),t=g('t'),s=at(p,t,g('tl')||44),h=at(p,t,59),bend=(o,ang,goal,l1,l2,b)=>ang?(q=>[q,at(q,ang[1],l2)])(at(o,ang[0],l1)):ik(o,goal,l1,l2,b);
  const q=g('q'),[e,w]=q?[q.slice(0,2),q.slice(2)]:bend(s,g('a'),g('w'),24,22,g('eb')),[n,f]=bend(p,g('l'),g('f'),32,32,g('kb')),far={};
  [far.e,far.w]=g('fw')||g('fa')?bend(s,g('fa'),g('fw'),24,22,g('eb')):[e,w];[far.n,far.f]=g('ff')?ik(p,g('ff'),32,32,-1):[n,f];
  const sh=Math.atan2(f[1]-n[1],f[0]-n[0])/R,toe=q=>g('at')||(g('toe')?[q[0]+g('toe')[0],q[1]+g('toe')[1]]:q[1]>124?[q[0]+11,q[1]]:at(q,sh-90,10));return{p,s,h,e,w,n,f,far,toe:toe(f),ft:toe(far.f)}};
 const m=PART[d.m],c=(x,b)=>b+(x===m?' on':'');
 return line(k=>{const j=J(k);return[j.p,j.far.n,j.far.f,j.ft]},'lg bk')+line(k=>{const j=J(k);return[j.s,j.far.e,j.far.w]},'ar bk')+(d.fh?move(k=>J(k).far.w,held[d.hold]):'')
 +line(k=>{const j=J(k);return[j.p,j.s]},'to')+(m==='chest'||m==='back'?line(k=>{const j=J(k);return[mix(j.p,j.s,.45),mix(j.p,j.s,.96)]},'to on'):'')+(m==='abd'?line(k=>{const j=J(k);return[mix(j.p,j.s,.12),mix(j.p,j.s,.6)]},'to on'):'')+move(k=>J(k).h,'<circle r="9.5" class="hd"/>')
 +(d.hip?move(k=>{const j=J(k);return[j.p[0]-1,j.p[1]-13]},held[d.hip]):'')
 +line(k=>{const j=J(k);return[j.p,j.n]},c('th','lg'))+line(k=>{const j=J(k);return[j.n,j.f]},c('sh','lg'))+line(k=>{const j=J(k);return[j.f,j.toe]},'ft')
 +(d.sh?move(k=>J(k).s,held[d.sh]):'')+(d.kn?move(k=>J(k).n,held[d.kn]):'')+(d.ft?move(k=>J(k).f,held[d.ft]):'')
 +(d.ball?move(k=>[150+k*14,74-k*64],'<circle r="10" class="bl"/><path d="M-9 -3Q0 4 9 -3M-3 9Q3 0 -2 -10" class="bs"/>'):'')+(d.cab?line(k=>[d.cab,J(k).w],'cb'):'')+line(k=>{const j=J(k);return[j.s,j.e,j.w]},'ol')+line(k=>{const j=J(k);return[j.s,j.e]},c('ua','ar'))+(m==='delt'?move(k=>J(k).s,'<circle r="7" class="dl"/>'):'')+line(k=>{const j=J(k);return[j.e,j.w]},'ar')+(d.hold?move(k=>J(k).w,held[d.hold]):'');
}
function front(d){
 const m=PART[d.m],tr=d.tr||42,y=k=>d.seat?88:d.A.y?mix(d.A.y,d.B.y,k):75;
 const J=(k,s)=>{const M=q=>[100+s*(q[0]-100),q[1]],p=[107,y(k)],h=[114,y(k)-tr],q=d.A.q&&mix(d.A.q,d.B.q,k),a=q||mix(d.A.a,d.B.a,k),e=q?q.slice(0,2):at(h,a[0],24),w=q?q.slice(2):at(e,a[1],22);let n,f;
  const fix=d.cf&&s<0;if(d.A.l&&!fix){const l=mix(d.A.l,d.B.l,k);n=at(p,l[0],d.seat?Math.min(26,17/Math.max(.1,Math.sin(l[0]*R))):32);f=at(n,l[1],32)}else if(d.seat){n=at(p,40,24);f=at(n,92,34)}else[n,f]=ik(p,[d.A.fx?100+d.A.fx:108,138],32,32,-1);return[p,h,e,w,n,f].map(M)};
 let o=d.seat?box(80,44,40,48,6)+box(76,94,48,9)+box(97,103,6,38):'';
 for(const s of[-1,1]){o+=line(k=>{const j=J(k,s);return[j[0],j[4]]},'lg'+(m==='th'?' on':''))+line(k=>{const j=J(k,s);return[j[4],j[5]]},'lg')+line(k=>{const j=J(k,s);return[j[5],[j[5][0]+s*6,j[5][1]]]},'ft')}
 o+=line(k=>[[93,y(k)],[107,y(k)],[112,y(k)-tr],[88,y(k)-tr],[93,y(k)]],'bx')+(m==='chest'?line(k=>[[91,y(k)-32],[109,y(k)-32]],'to on'):'')+move(k=>[100,y(k)-(d.tr?tr+13:60)],'<circle r="9.5" class="hd"/>');
 for(const s of[-1,1]){if(d.cab&&!(d.cf&&s<0))o+=line(k=>[[100+s*(d.cab[0]-100),d.cab[1]],J(k,s)[d.cf?5:3]],'cb');
  o+=line(k=>J(k,s).slice(1,4),'ol')+line(k=>J(k,s).slice(1,4),'ar')+(m==='delt'?move(k=>J(k,s)[1],'<circle r="7" class="dl"/>'):'')+(d.hold&&d.hold!=='one'?move(k=>J(k,s)[3],held[d.hold]):'')}
 return o+(d.hold==='one'?move(k=>[100,J(k,1)[3][1]+8],held.dbv):'');
}
const cache={};
return{L,svg:s=>{const d=L[s];if(!d)return'';return cache[s]??=`<svg class="fig" viewBox="0 -12 200 158" role="img" aria-label="Movimento: ${d.n}">${FLOOR}${d.esc?'<g transform="translate(20 8) scale(.8)">':''}${d.eq||''}${d.front?front(d):side(d)}${d.esc?'</g>':''}</svg>`}};
})();
