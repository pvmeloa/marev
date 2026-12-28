/* Trocas por exercício: mesmo músculo e movimento parecido, da mais próxima para a mais distante. */
const TROCAS=(()=>{const T={},g=t=>t.trim().split('\n').forEach(l=>{const[k,v]=l.split(':');k.split(',').forEach(x=>T[x.trim()]=v.trim().split(/\s+/).filter(y=>y!==x.trim()))});
g(`supino,supinoh,supinomaq,flexao: supinoh supino supinomaq supinodec flexao inclinado paralelas voador
supinodec,paralelas: supinodec paralelas supinoh cross supino supinomaq flexao
inclinado,inclinadob,inclinadom: inclinado inclinadob inclinadom crossb supinoh supinomaq flexao
cross,voador: voador cross crossb supinodec paralelas flexao supinomaq
crossb: inclinadom inclinado voador cross inclinadob flexao
desmaq,desh,desb,arnold: desh desmaq desb arnold frontal alta frontalp
frontal,frontalp: frontal frontalp arnold desh desmaq alta desb
lateral,lateralp,laterals,lateralm,alta: lateral lateralp laterals lateralm alta arnold desh
inverso,inversoh,inversop,facepull: inverso inversoh inversop facepull remmaq rembanco
frances,francesp: francesp frances testah testa tritesta corda coice
testa,testah,tritesta: testah testa tritesta frances francesp fechado corda
corda,tribarra,coice: corda tribarra francesp coice testah mbanco fechado
fechado,mbanco: fechado mbanco paralelas tribarra corda testa testah
puxada,puxadat,puxadas,barrafixa,barrafixas: puxada puxadat puxadas barrafixa barrafixas pulldown remmaq
baixa,remmaq,rempolia: baixa remmaq rempolia serrote curvadah cavalinho rembanco curvada
serrote,curvada,curvadah,cavalinho,rembanco: serrote rembanco curvadah curvada cavalinho rempolia remmaq baixa
pulldown,pullover: pulldown pullover puxadat puxada puxadas barrafixas
rosca,roscab,alternada: rosca roscab alternada roscap roscai scott scottm martelo
roscap,roscai: roscai roscap rosca alternada roscab scottm marteloc
scott,scottm,concentrada: scott scottm concentrada roscap roscab roscai alternada
martelo,marteloc,roscainv: martelo marteloc roscainv alternada roscap rosca concentrada
smith,livre,goblet,hack,frontb: smith livre hack goblet frontb legpress legh bulgaro
legpress,legh: legpress legh hack smith livre goblet bulgaro
bulgaro,afundo,afundos,subida: bulgaro afundo afundos subida goblet legpress smith
extensora,extu: extensora extu legh goblet afundo subida hack
stiff,stiffh,stiffu,terra,bomdia,pullthru: stiffh stiff stiffu terra bomdia pullthru pelvica cadflex
pelvica,pelvicam: pelvica pelvicam pullthru stiffh stiff bulgaro terra
mesaflex,cadflex,flexpe,flexu: mesaflex cadflex flexpe flexu stiffh pelvica pullthru
pant,pantdeg,pantsmith,pantu,panthack,pantleg: pant pantsmith pantleg pantu pantdeg panthack pantsent
pantsent: pantleg pant pantdeg pantu pantsmith panthack
adutora,adupolia: adutora adupolia sumo sumos sumop legsumo sumob
sumo,sumos,sumop,sumob,legsumo: sumo sumos sumop legsumo sumob adutora adupolia
crucih: voador cross crossb supinoh
inclinadosm: inclinado inclinadob inclinadom crossb supinoh
cavpeito: cavalinho rembanco remmaq baixa curvadah
meadows: serrote cavpeito rempolia rembanco curvadah
pulloverm: pulldown pullover puxadat puxada
puxadau: puxadat puxada puxadas barrafixan rempolia
barrafixan: barrafixas barrafixa puxadat puxada
encolh: alta facepull
elevy: lateralp lateral lateralm facepull
desbsm: desb desmaq desh arnold
spider: concentrada scott scottm roscap roscai
bayes: roscai roscap alternada rosca
passada: afundo afundos bulgaro subida goblet
legpu: legpress legh bulgaro extu hack
pendulo: hack legpress smith legh
hiper: pullthru stiffh bomdia pelvica
abdutora: abdpolia coicep pelvicam
abdpolia: abdutora coicep
coicep: pullthru abdutora pelvicau pelvicam
pelvicau: pelvica pelvicam coicep pullthru
afundosp: afundos bulgaro passada afundo subida
nordica: mesaflex cadflex flexpe flexu
abpolia: abmaq abbanco pernas roda prancha
abmaq: abpolia abbanco pernas prancha
pernas: abpolia abbanco roda abmaq
abbanco: abpolia abmaq pernas prancha
roda: prancha abpolia pernas abbanco
prancha: roda abmaq abbanco abpolia`);
const E={puxada:"puxadau barrafixan",serrote:"meadows",baixa:"cavpeito",remmaq:"cavpeito",pulldown:"pulloverm",inclinado:"inclinadosm",inclinadob:"inclinadosm",voador:"crucih",desb:"desbsm",desmaq:"desbsm",lateralp:"elevy",roscap:"bayes",roscai:"bayes",concentrada:"spider",scott:"spider",afundo:"passada",bulgaro:"passada",legpress:"legpu",hack:"pendulo",pelvica:"pelvicau hiper",pullthru:"coicep hiper",afundos:"afundosp",mesaflex:"nordica",facepull:"encolh"};for(const k in E)T[k].push(...E[k].split(" "));return k=>(T[k]||[]).map(x=>FIG.L[x].n)})();
