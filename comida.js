/* Lê o que a pessoa comeu, do jeito que ela escreve, e calcula. Por 100 g. Valores da tabela TACO (Unicamp); pratos que não estão nela são aproximados. */
const COMIDA=(()=>{
const nz=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),MAC=['kcal','prot','carb','fat'];
const T=String.raw`Feijoada~117~8.7~11.6~6.5~350~prato~feijoada
Baião de dois~136~6.2~20.4~3.2~250~prato~baiao
Arroz carreteiro~154~10.8~11.6~7.1~250~prato~carreteiro
Arroz de leite ou canjica~112~2.4~23.6~1.2~200~tigela~canjica|munguza|mungunza|arroz (de|com) leite|arroz doce
Curau ou canjica nordestina~78~2.4~13.9~1.6~150~tigela~curau
Pamonha~171~2.6~30.7~4.8~160~unidade~pamonhas?
Lasanha à bolonhesa~135~8~13~5.5~300~pedaço~lasanha
Macarrão à bolonhesa~120~4.9~22.5~0.9~250~prato~(macarrao|espaguete|macarronada|talharim)( a| com molho)? ?(a )?bolonhesa|macarronada|macarrao com carne( moida)?
Macarrão instantâneo pronto~118~2.4~16.9~4.7~300~pacote~miojo|macarrao instantaneo|cup ?noodles|lamen
Nhoque~181~5.9~36.8~1.9~250~prato~nhoque
Yakisoba~113~7.5~18.3~2.6~350~prato~yakis+oba
Sushi~147~5.6~29.2~0.5~25~peça~sushis?|niguiri|uramaki|hossomaki|temaki|sashimi|hot ?roll
Estrogonofe de frango~157~17.6~2.6~8~200~porção~(estrogonofe|strogonoff?|estrogonoff?)( de frango)?
Estrogonofe de carne~173~15~3~10.8~200~porção~(estrogonofe|strogonoff?|estrogonoff?) de carne
Vatapá~255~6~9.7~23.2~150~porção~vatapa
Acarajé~289~8.3~19.1~19.9~100~unidade~acarajes?
Sarapatel~123~18.5~1.1~4.4~200~porção~sarapatel
Dobradinha~125~19.8~0~4.4~200~porção~dobradinha|buchada
Vaca atolada~145~5.1~10.1~9.3~300~prato~vaca atolada
Feijão tropeiro~152~10.2~19.6~6.8~150~porção~(feijao )?tropeiro
Feijão fradinho cozido~78~5.1~13.5~0.6~100~concha~feijao (fradinho|de corda|verde|macassar)
Bife à cavalo~291~23.7~0~21.1~170~unidade~bife a cavalo
Bife à milanesa~352~20.6~12.2~24~130~unidade~(bife|carne)( a| de)?( parmegiana|.*milanesa)|parmegiana( de carne)?
Frango à milanesa~221~28.5~7.5~7.8~130~unidade~(frango|file)( de frango)?( empanado|.*milanesa|.*parmegiana)|parmegiana de frango|nuggets?|frango frito
Salpicão de frango~148~13.9~4.6~7.8~100~porção~salpicao
Maionese de legumes~96~1.1~8.9~7~100~porção~salada de maionese|maionese de (legumes|batata)|salada (de batata )?com maionese|salada russa
Farofa~406~2.1~80.3~9.1~30~2 colheres~farofa
Farinha de mandioca~365~1.2~89.2~0.3~20~2 colheres~farinha( de mandioca)?
Macaxeira frita~300~1.4~50.3~11.2~100~porção~(macaxeira|mandioca|aipim) frita
Quibe frito~254~14.9~12.3~15.8~80~unidade~quibes?|kibes?
Empada de frango~358~6.9~47.5~15.6~60~unidade~empad(a|inha)s?|empadao
Croquete~347~16.9~18.1~22.7~40~unidade~croquetes?|bolinhos? de carne|risoles?
Bolinho de arroz~274~8~41.7~8.3~40~unidade~bolinhos? de arroz
Pastel de queijo~422~8.7~48.1~22.7~100~unidade~pastel de queijo|pasteis de queijo
Esfirra de carne~250~11~32~9~80~unidade~esfirras?|esfihas?
Omelete de queijo~268~15.6~0.4~22~130~unidade~omeletes?( de queijo)?
Crepioca~181~8.3~23~6~80~unidade~crepiocas?
Tapioca com manteiga~348~0.1~63.6~10.9~80~unidade~tapioca com manteiga
Cuscuz paulista~142~2.6~22.5~4.6~150~porção~cuscuz paulista
Pão com ovo~270~11~30~11.5~100~unidade~pao com ovo
Misto-quente~244~14~26~10~100~unidade~misto( quente)?|sanduiches?( misto| natural)?|x ?misto
Cachorro-quente~272~8.7~24.8~15.2~150~unidade~cachorros?.quentes?|hot ?dogs?
X-tudo~260~13~20~14~350~unidade~x.?(tudo|bacon|egg|salada|burguer|burger)|big ?mac
Bisteca de porco grelhada~280~28.9~0~17.4~120~unidade~bistecas?|carne de porco
Costela de porco assada~402~30.2~0~30.3~150~porção~costel(a|inha) (de )?porco|costelinha
Pernil assado~262~32.1~0~13.9~120~porção~pernil
Bacon~540~37~1.4~42~10~fatia~bacon
Toucinho frito (torresmo)~697~27.3~0~64.3~30~porção~torresmo|toucinho
Salsicha~240~13~4~19~50~unidade~salsichas?
Mortadela~269~12~5.8~21.6~15~fatia~mortadelas?
Salame~398~25.8~2.9~30.6~10~fatia~salames?
Charque cozido~263~36.4~0~11.9~100~porção~charque|jaba|carne seca
Picanha grelhada~289~26.4~0~19.5~120~porção~picanhas?
Maminha grelhada~153~30.7~0~2.4~120~porção~maminhas?
Fraldinha~338~24.2~0~26~120~porção~fraldinha
Cupim assado~330~28.6~0~23~120~porção~cupim
Acém cozido~215~27.3~0~10.9~120~porção~acem|carne (cozida|guisada|de panela|assada)|guisado
Lagarto cozido~222~32.9~0~9.1~120~porção~lagarto
Bife grelhado~241~31.9~0~11.6~120~unidade~bifes?|churrasco|carne(?! moida| de sol)( vermelha| bovina| de boi| grelhada)?|espet(o|inho)s? de carne
Almôndega~272~18.2~14.3~15.8~40~unidade~almondegas?
Coração de frango~207~22.4~0.6~12.1~80~porção~corac(ao|oes)( de (frango|galinha))?
Coxa de frango assada~215~28.5~0.1~10.4~80~unidade~coxas?( de (frango|galinha))?( assadas?)?
Frango assado~187~28~0~7.5~150~porção~(frango|galinha|galeto) (assad[oa]|cozid[oa]|guisad[oa]|de padaria)|galinha( caipira)?|galeto|guisado de frango
Espetinho de frango~159~32~0~2.5~90~unidade~espet(o|inho)s? de frango
Peixe frito~192~26.9~0~8.5~120~filé~peixe frito|(merluza|pescada|tilapia) frita
Merluza assada~122~26.6~0~0.9~120~filé~merluza|pescada
Bacalhau~140~24~1.2~3.6~120~porção~bacalhau
Atum em óleo~166~26.2~0~6~120~lata~atum em oleo
Caranguejo~83~18.5~0~0.4~100~porção~caranguejos?
Queijo prato~360~22.7~1.9~29.1~20~fatia~queijo prato
Queijo parmesão~453~35.6~1.7~33.5~10~colher~(queijo )?parmesao|queijo ralado
Creme de leite~221~1.5~4.5~22.5~15~colher~creme de leite
Leite condensado~313~7.7~57~6.7~20~colher~leite condensado
Leite de coco~166~1~2.2~18.4~30~colher~leite de coco
Leite em pó desnatado~362~34.7~53~0.9~20~2 colheres~leite em po desnatado
Achocolatado (bebida)~83~2.1~14.2~2.2~200~copo~toddynho|leite com (nescau|toddy|chocolate|achocolatado)|achocolatado pronto|chocolate quente|(nescau|toddy) com leite
Achocolatado em pó~401~4.2~91.2~2.2~20~2 colheres~nescau|toddy|achocolatado|chocolate em po
Leite fermentado~70~1.9~15.7~0.1~80~unidade~yakult|leite fermentado
Iogurte de morango~70~2.7~9.7~2.3~170~pote~iogurte (de|sabor) (morango|fruta|frutas|pessego|coco)|danone|danoninho
Café com leite~34~1.9~3.1~1.6~200~xícara~cafe com leite|pingado|media
Café com açúcar~24~0.4~5.5~0.1~100~xícara~cafe com acucar|cafe adocado
Capuccino~70~2.5~10~2.2~200~xícara~cap+uc+ino
Vitamina de banana~70~2.4~10.8~2.2~300~copo~vitamina( de (banana|frutas?|mamao|abacate))?
Refrigerante zero~0~0~0~0~350~lata~((coca|pepsi|guarana|refrigerante|refri|sprite|fanta|soda|energetico|monster)[a-z -]*(zero|diet|light))
Refrigerante de cola~34~0~8.7~0~350~lata~(refrigerante de )?cola|coca( cola)?|pepsi
Guaraná~39~0~10~0~350~lata~(refrigerante de )?guarana
Refrigerante de laranja~46~0~11.8~0~350~lata~fanta|sukita|refrigerante de (laranja|uva)
Refrigerante de limão~40~0~10.3~0~350~lata~sprite|soda|refrigerante de limao
Energético~45~0~11~0~250~lata~energetico|red ?bull|monster
Isotônico~26~0~6.4~0~500~garrafa~isotonico|gatorade|powerade
Água de coco~22~0~5.3~0~300~copo~agua de coco
Caldo de cana~65~0~18.2~0~300~copo~caldo de cana|garapa
Suco de uva~58~0~14.7~0~200~copo~suco de uva
Suco de fruta com açúcar~50~0.4~12.5~0.1~300~copo~suco de (maracuja|caju|acerola|goiaba|manga|limao|abacaxi|cupuacu|graviola|caja|morango|melancia|fruta|frutas|caixa|caixinha)|limonada|refresco|ki ?suco|tang
Vinho~85~0.1~2.6~0~150~taça~vinhos?
Cachaça, vodca ou uísque~216~0~0~0~50~dose~cachaca|pinga|vod[ck]a|whisk(e)?y|uisque|gin|tequila|rum
Caipirinha~140~0.1~12~0~250~copo~caipirinha|caipir[ao]ska
Chope ou cerveja~41~0.6~3.3~0~300~copo~chop(e|p)s?
Sorvete de creme~208~5~20~12~60~bola~sorvetes?|milk ?shake
Picolé de fruta~126~1.5~30~0~60~unidade~picoles?
Bolo de chocolate~410~6.2~54.7~18.5~60~fatia~bolo de (chocolate|brigadeiro)|brownies?|torta de chocolate
Bolo de milho~311~4.8~45.1~12.4~60~fatia~bolo de (milho|fuba)
Bolo de macaxeira~324~4.4~47.9~12.7~60~fatia~bolo de (macaxeira|aipim|mandioca|rolo|tapioca)
Bolo de coco~333~5.7~52.3~11.3~60~fatia~bolo de coco
Biscoito recheado~472~6.4~70.5~19.6~13~unidade~(biscoito|bolacha)s? recheadas?|(biscoito|bolacha)s? recheados?|oreo|trakinas|passatempo|negresco
Biscoito maisena~443~8.1~75.2~12~5~unidade~(biscoito|bolacha)s? (de )?(maisena|maria|doces?)
Wafer~502~5.6~67.5~24.7~8~unidade~wafers?|bis
Biscoito de polvilho~438~1.3~80.5~12.2~3~unidade~(biscoito )?polvilho|peta
Batata chips~543~5.6~51.2~36.6~40~pacote pequeno~chips|ruffles|lays|pringles|batata palha|salgadinho|doritos|cheetos|fandangos
Brigadeiro~370~6~60~12~20~unidade~brigadeiros?|beijinhos?|docinhos?
Chocolate meio amargo~475~4.9~62.4~29.9~25~barrinha~chocolate amargo|chocolate 70
Paçoca~487~16~52.4~26.1~20~unidade~pacocas?|pacoquitas?
Pé de moleque~503~13.2~54.7~28~20~unidade~pes? de moleque
Cocada~449~1.1~81.4~13.6~40~unidade~cocadas?
Rapadura~352~1~90.8~0.1~20~pedaço~rapadura
Doce de goiaba~286~0.4~78.7~0.1~30~fatia~goiabada|doce de goiaba
Pudim de leite~190~5~30~5.5~100~fatia~pudim( de leite)?|quindim
Geleia de frutas~250~0.4~62~0.1~15~colher~geleia
Gelatina~60~1.4~14~0~120~tigela~gelatina
Açaí com granola e banana~150~1.8~28~4~400~tigela~acai (com|na tigela).*
Cereal matinal~377~4.7~88.8~0.7~30~tigela pequena~sucrilhos|cereal( matinal)?|corn ?flakes
Pão com manteiga~350~7.5~51~13~58~unidade~pao (com manteiga|na chapa)|pao frances com manteiga
Torrada~377~10.5~74.6~3.3~8~unidade~torradas?
Rap10~310~8~50~8.5~40~unidade~rap ?10|wraps?|tortilhas?|pao (sirio|arabe|folha)
Croissant~406~8.2~45.8~21~60~unidade~croissants?
Polenta~103~2.3~23.3~0.3~150~porção~polenta|angu
Batata-baroa cozida~80~0.9~18.9~0.2~100~porção~batata.baroa|mandioquinha
Cará cozido~78~1.5~18.9~0.1~100~porção~cara cozido
Purê de batata~100~2~15~3.5~150~porção~pure( de batata)?
Sopa de legumes com carne~55~3.5~6.5~1.7~350~prato~sopas?( de [a-z]+)?|caldinho|canja|caldo (verde|de carne|de feijao|de mocoto)
Couve refogada~90~1.7~8.7~6.6~50~porção~couve( refogada| folha)?
Couve-flor cozida~19~1.2~3.9~0.3~80~porção~couve.flor
Abobrinha refogada~24~1.1~4.2~0.8~80~porção~abobrinha
Berinjela cozida~19~0.7~4.5~0.1~80~porção~berinjela
Chuchu cozido~19~0.4~4.8~0~80~porção~chuchu
Vinagrete~45~1~6~2~40~2 colheres~vinagrete
Ketchup~100~1.2~25~0.1~12~colher~ketchup|catchup
Mostarda~66~4~5~3.5~10~colher~mostarda
Molho de tomate~38~1.4~7.7~0.9~60~concha pequena~molho( de tomate)?
Azeitona~137~0.9~4.1~14.2~4~unidade~azeitonas?
Gema de ovo~353~15.9~1.6~30.8~17~unidade~gemas?( de ovo)?
Leite de soja~39~2.4~4.3~1.6~200~copo~leite de soja|leite vegetal|leite de amendoas
Coco fresco~350~3.5~13~33~30~pedaço~coco( ralado| fresco)?
Linhaça~495~14.1~43.3~32.3~10~colher~linhaca
Maracujá~68~2~12.3~2.1~45~unidade~maracujas?
Ameixa seca~240~2.2~64~0.4~8~unidade~ameixas?( secas?)?
Uva-passa~299~3~79~0.5~15~colher~(uva )?passas?
Tâmara~282~2.5~75~0.4~8~unidade~tamaras?
Caju~43~1~10.3~0.3~75~unidade~cajus?
Acerola~33~0.9~8~0.2~5~unidade~acerolas?
Hipercalórico (pó)~380~15~77~1.5~80~dose~hipercalorico|mass(a)? ?gainer
Creatina~0~0~0~0~5~dose~creatina|pre.treino|bcaa|multivitaminico
Café sem açúcar~9~0.7~1.5~0.1~100~xícara~cafe( preto| puro| coado| amargo)?
Chá sem açúcar~3~0~0.6~0.1~200~xícara~cha( mate| verde| preto| de [a-z]+)?
Cerveja long neck~41~0.6~3.3~0~355~garrafa~long ?neck
Água~0~0~0~0~300~copo~agua( com gas| mineral)?`.split('\n').map(l=>{const[n,a,b,c,d,p,u,x]=l.split('~');return{n,v:[+a,+b,+c,+d],p:+p,u,x:new RegExp('(?:^|[^a-z])((?:'+x+'))(?![a-z])')}});
const P0=[[/^Arroz/,100],[/^(Feij|Lentil|Grão|Quinoa)/,100],[/^Cuscuz/,135],[/^(Macaxeira|Batata|Inhame|Abóbora)/,100],[/^Macarrão/,150],[/^(Peito de frango|Patinho|Carne|Tilápia|Frango|Alcatra|Contrafilé|Costela|Fígado|Lombo|Salmão|Tofu)/,120],[/^(Atum|Camarão)/,100],[/^Sardinha/,60],[/^Soja/,30],[/^Queijo coalho/,50],[/^(Legumes|Brócolis)/,80],[/^Salada/,50],[/^(Azeite|Óleo)/,8],[/^Manteiga/,10],[/^(Mel|Pasta|Requeijão|Leite em pó)/,15],[/^Maionese/,12],[/^Açúcar/,5],[/^(Amendoim|Castanha|Amêndoas|Nozes)/,20],[/^(Aveia|Granola)/,30],[/^Chia/,10],[/^Pipoca/,30],[/^Açaí/,300],[/^(Milho|Ervilha)/,50],[/^Morango/,100],[/^Uva/,100],[/^(Ricota|Doce de leite)/,30],[/^Presunto|^Peito de peru/,30],[/^Biscoito/,28],[/^Suco/,300]];
const NUM={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10};
const lim=s=>nz(s).replace(/\s+/g,' ').replace(/^(hoje |ontem )?(eu )?(comi|bebi|tomei|almocei|jantei|lanchei)( hoje)? /,'').replace(/baiao de dois/,'baiao').replace(/meio amargo/,'amargo').replace(/meia duzia( de)?/,'6').replace(/(uma|1) duzia( de)?/,'12').replace(/(\d) ?(½|1\/2)/,'$1.5').replace(/½|1\/2|\bmei[ao]\b/g,'0.5').replace(/\b([a-z]+)\b/g,w=>NUM[w]??w).replace(/(\d),(\d)/g,'$1.$2').replace(/ sem (acucar|sal|pele|gordura|osso|casca|gelo|lactose)\b/g,'').replace(/\brefris?\b/g,'refrigerante').replace(/(colher(?:es)?) de sopa\b/g,'$1').replace(/\bpa(?:o|es)\b(?! (integral|frances|de |sirio|arabe|folha|na chapa|com manteiga))/g,(w,_,i,t)=>/fatia/.test(t)?'pao de forma':'pao frances');
// "2 ovos e 1 pão" são dois alimentos; "café com leite" é um
const JUNTO=/\b(caf[eé]|leite|arroz|iogurte|a[cç]a[ií]|salada|refrigerante) com (leite|a[cç][uú]car|nescau|toddy|chocolate|achocolatado|prote[ií]na|maionese|granola)/gi;
let NOM;const parte=t=>String(t).replace(/[aá]gua com g[aá]s/gi,'água').replace(/\b(\d+|uma?|dois|duas|tr[eê]s) e mei[ao]\b/gi,(_,n)=>(NUM[nz(n)]??+n)+.5).split(/\n|;|\+|,(?!\d)/).flatMap(l=>{const g=[],s=l.replace(NOM,m=>(g.push(m),'\u0001'+(g.length-1)+'\u0002')).replace(/\([^)]*\)/g,m=>(g.push(m),'\u0001'+(g.length-1)+'\u0002')).replace(JUNTO,'$1\u0003$2');return s.split(/\s+(?:e|com|mais)\s+(?!mei[ao]\b)/i).map(x=>x.replace(/\u0001(\d+)\u0002/g,(_,i)=>g[i]).replace(/\u0003/g,' com ').replace(/[.!]+$/,'').trim())}).filter(Boolean);
NOM=new RegExp('('+T.map(f=>f.n).filter(n=>/ (com|e) |[(,]/.test(n)).map(n=>n.replace(/[()]/g,'\\\\$&')).join('|')+')','gi');
const FRACO=new Set(['carne','agua','media','coco','bife','bifes','molho','cafe','galinha','bis','cereal']),nu=s=>nz(s).replace(/^[\d.,]+ ?(kg|g|ml|l)?\b ?/,'').replace(/^(de|do|da) /,''),EX=new Map;
const exato=l=>{if(!EX.size){Object.keys(FOODS).forEach(n=>EX.set(nz(n),{e:n}));T.forEach(f=>EX.set(nz(f.n),{f}))}return EX.get(nu(l))||EX.get(nu(nu(l).replace(/^(colher|copo|xicara|prato|fatia|concha|lata|pote|unidade|pedaco|porcao|dose|tigela|garrafa|pacote|file|bola)(es|s)? de /,'')))};
function novo(s){let m=null;for(const f of T){const r=f.x.exec(s);if(r&&(!m||r[1].length>m.t.length))m={f,t:r[1]}}return m}
const pad=(n,s)=>{const p=P0.find(x=>x[0].test(n));if(p)return p[1];const r=IMP._.estima(['1 '+s.replace(/[\d.]+/g,' ')]);return r.itens[0]?.g||100};
function peso(s){const m=/(?:(\d+(?:\.\d+)?)\s*(?:a|-|–)\s*)?(\d+(?:\.\d+)?)\s*(kg|quilos?|gramas?|grs?|g|mls?|litros?|l)\b/.exec(s);return m?+m[2]*(/^(kg|q|l)/.test(m[3])?1000:1):null}
const VAS=[['prato fundo|prato|marmita|quentinha',250],['tigela|cumbuca|bowl',250],['colher(?:es)? de cha|colherinhas?',5],['colher(?:es)? de sobremesa',10],['colher(?:es)?|colheradas?',15],['conchas?',100],['copos?|canecas?',200],['xicaras?',160],['latas?|latinhas?|long ?necks?',350],['garrafas?|garrafinhas?',500],['tacas?',150],['doses?|scoops?|medidas?',30],['bolas?',60],['punhados?',30],['potes?|potinhos?',170],['escumadeiras?|pegador(?:es)?',90]].map(([r,g])=>[new RegExp('(?:^| )(?:'+r+')(?= |$)'),g]);
const SING=u=>nz(u).replace(/^[\d.]+ /,'').replace(/(colher)es$/,'$1').split(' ')[0];
// gramas de um alimento novo ou de um da lista antiga
function quanto(s,f,un,ps){const g=peso(s);if(g!=null)return{g};const n=/\d+(?:\.\d+)?/.exec(s),q=n?+n[0]:null,v=VAS.find(x=>x[0].test(s));
 if(v){const w=f&&new RegExp('(?:^| )'+SING(f.u)).test(s)?f.p/(parseFloat(f.u)||1):v[1];return{g:(q??1)*w,pad:q==null}}
 if(q==null)return{g:ps,pad:true};if(q>=20&&un>=15)return{g:q};return{g:q*un}}
const poe=(l,n,v,g,pd)=>{const o={l,n,g:Math.round(g*10)/10,v,pad:!!pd};MAC.forEach((k,i)=>o[k]=v[i]*g/100);return o};
function um(l){const s=lim(l);if(!s)return null;const X=exato(l),N=X?.f?{f:X.f,t:s}:novo(s.replace(/(colher(?:es)?) de (cha|cafe|sobremesa)/,'$1')),e=X?.e?{n:X.e}:X?null:IMP._.alim(s);
 if(N&&!X?.e&&(!e||!FRACO.has(N.t))){const f=N.f,q=quanto(X?.f?lim(l).replace(/^([\d.]+ ?(kg|g|ml|l)?\b).*$/,'$1').replace(/^[^\d].*$/,''):s.replace(N.t,' '),f,f.p/(/^\d/.test(f.u)?parseFloat(f.u):1),f.p);return q.g>0?poe(l,f.n,f.v,q.g,q.pad):null}
 if(!e)return null;const v=FOODS[e.n],n=/\d+(?:\.\d+)?/.exec(s),semU=peso(s)==null&&!VAS.some(x=>x[0].test(s));
 if(n){if(semU&&+n[0]>=20){const u=IMP._.estima(['1 '+s.replace(/[\d.]+/g,' ')]).itens[0]?.g;if(!u||u>=15)return poe(l,e.n,v,+n[0])}
  const r=IMP._.estima([s.replace(/^(cafe|cha|agua)\b/,' ')]).itens[0];if(r)return poe(l,e.n,v,r.g)}
 const p=pad(e.n,s),q=quanto(s,null,p,p);return q.g>0?poe(l,e.n,v,q.g,q.pad):null}
const soma=I=>{const o={};for(const k of MAC)o[k]=Math.round(I.reduce((a,x)=>a+x[k],0));return o};
// refeição da dieta: linha por linha, sem adivinhar quantidade, e agora sem perder o segundo alimento da linha
function refeicao(t){const itens=[],falta=[];for(const l of String(t).split(/\n|\s*;\s*/).map(x=>x.trim()).filter(Boolean)){if(/^\(?(ou\b|op[cç][aã]o [2-9])/i.test(l))break;const P=/\bou\b/i.test(l)?[l]:parte(l),L=P.length>1&&P.slice(1).every(x=>/^(\d|½|(um|uma|dois|duas|tr[eê]s|meia|meio)\b)/i.test(x))?P:[l];
 for(const x of L){const r=IMP._.estima([x]);if(r.itens.length){const i=r.itens[0];itens.push(poe(x,i.n,FOODS[i.n],i.g))}else if(r.falta.length){const u=um(x);u&&!u.pad?itens.push(u):falta.push(x)}}}
 return{...soma(itens),itens,falta}}
// ajusta o que veio do texto às medidas da tabela: colher de arroz integral, lata de sardinha, porção padrão em unidades inteiras
function acerta(o,l){const s=lim(l),U=un(o.n);if(!U.length||peso(s)!=null)return{...o,pg:peso(s)!=null};const n=/\d+(?:\.\d+)?/.exec(s),q=n?+n[0]:null,no=u=>nz(u.s).split(' ')[0];
 const c=U.find(u=>new RegExp('(^| )'+no(u)+'(e?s)?( |$)').test(s)&&(no(u)!=='colher'||!/de (cha|cafe|sobremesa)/.test(s)||/cha/.test(u.s)));if(c&&!(q>=20&&c.g>=15))return{...poe(o.l,o.n,o.v,(q??1)*c.g,q==null),u:c.s};
 if(q==null){const u=U[0],k=UMA.has(o.n)?1:Math.max(1,Math.round(o.g/u.g));return poe(o.l,o.n,o.v,k*u.g,true)}
 if(UMA.has(o.n)&&q<20)return poe(o.l,o.n,o.v,q*U[0].g);return o}
const UMA=new Set(['Sardinha em lata','Leite desnatado','Suco de laranja','Melancia','Melão','Azeite','Óleo']);
function livre(t){const itens=[],falta=[];for(const x of parte(t)){const a=um(x),u=a&&acerta(a,x);u?itens.push(u):/[a-z]{2}/i.test(nz(x))&&falta.push(x)}return{...soma(itens),itens,falta}}
/* medidas de casa: em que unidade cada alimento é contado e quanto ela pesa */
const MED=Object.fromEntries(`Arroz branco cozido|colher de sopa:25
Arroz integral cozido|colher de sopa:25
Feijão carioca cozido|concha:100|colher de sopa:25
Feijão preto cozido|concha:100|colher de sopa:25
Cuscuz de milho pronto|pedaço:135|colher de sopa:25
Macaxeira cozida|pedaço:100
Batata-doce cozida|unidade:150
Batata inglesa cozida|unidade:150
Inhame cozido|pedaço:100
Macarrão cozido|porção:150|colher de sopa:25
Tapioca (goma)|unidade:60|colher de sopa:15
Pão francês|unidade:50
Pão de forma|fatia:25
Pão integral|fatia:25
Aveia em flocos|colher de sopa:15
Granola|colher de sopa:15
Peito de frango grelhado|filé:120
Patinho grelhado|bife:120
Carne moída refogada|colher de sopa:25|porção:120
Carne de sol|porção:120
Tilápia grelhada|filé:120
Atum em água|lata:100
Ovo cozido|unidade:50
Clara de ovo cozida|unidade:33
Queijo coalho|fatia:20|espeto:50
Queijo muçarela|fatia:20
Presunto|fatia:15
Leite integral|copo:200
Leite desnatado|copo:200
Iogurte natural|pote:170
Iogurte proteico|pote:170
Whey protein (pó)|dose:30
Tofu|porção:120
Soja texturizada seca|porção:30
Banana|unidade:100
Morango|unidade:12
Maçã|unidade:150
Mamão|unidade:300
Manga|unidade:300
Laranja|unidade:180
Abacate|unidade:200|colher de sopa:30
Pasta de amendoim|colher de sopa:15
Castanha de caju|unidade:3
Legumes cozidos|porção:80|colher de sopa:25
Azeite|colher de sopa:13|fio:8
Manteiga|colher de sopa:15|ponta de faca:5
Mel|colher de sopa:15
Açaí adoçado|tigela:300
Salada de folhas|porção:50
Brócolis cozido|porção:80
Pizza de muçarela|fatia:110
Hambúrguer completo|unidade:200
Batata frita|porção:100
Refrigerante|lata:350|copo:200
Ovo frito|unidade:50
Frango desfiado|colher de sopa:20|porção:120
Sobrecoxa de frango assada|unidade:100
Alcatra grelhada|bife:120
Contrafilé grelhado|bife:120
Costela bovina assada|porção:120
Fígado grelhado|bife:120
Lombo de porco assado|porção:120
Linguiça grelhada|unidade:60
Salmão grelhado|filé:120
Sardinha em lata|lata:84
Camarão cozido|unidade:10|porção:100
Peito de peru|fatia:15
Queijo minas|fatia:20
Requeijão|colher de sopa:15
Ricota|fatia:30
Queijo cottage|colher de sopa:30
Leite em pó|colher de sopa:15
Iogurte grego|pote:100
Pão de queijo|unidade:40
Biscoito cream cracker|unidade:7
Bolo simples|fatia:60
Quinoa cozida|colher de sopa:25
Grão-de-bico cozido|colher de sopa:25|concha:100
Lentilha cozida|concha:100|colher de sopa:25
Ervilha|colher de sopa:25
Milho verde|colher de sopa:25|espiga:100
Abóbora cozida|pedaço:100
Cenoura|unidade:80
Beterraba cozida|unidade:100
Tomate|unidade:100
Abacaxi|fatia:75
Melancia|fatia:200
Melão|fatia:150
Uva|unidade:6
Pera|unidade:130
Kiwi|unidade:75
Goiaba|unidade:170
Tangerina|unidade:130
Suco de laranja|copo:200
Amendoim torrado|punhado:20
Castanha-do-pará|unidade:4
Amêndoas|unidade:1.2
Nozes|unidade:4
Chia|colher de sopa:10
Óleo|colher de sopa:13|fio:8
Maionese|colher de sopa:15
Açúcar|colher de chá:5|colher de sopa:15
Chocolate ao leite|barrinha:25
Doce de leite|colher de sopa:20
Barra de proteína|unidade:45
Coxinha|unidade:110
Pastel de carne|unidade:100
Pipoca|xícara:10|porção:30
Cerveja|lata:350|copo:300`.split('\n').map(l=>{const[n,...u]=l.split('|');return[n,u.map(x=>x.split(':'))]}));
const plu=u=>u.replace(/^(\S+)/,w=>/ção$/.test(w)?w.replace(/ção$/,'ções'):/r$/.test(w)?w+'es':w+'s').replace(/ (pequen[oa])$/,' $1s');
const un=n=>{let U=MED[n];if(!U){const f=T.find(x=>x.n===n);if(f){const q=parseFloat(f.u)||1,w=f.u.replace(/^[\d.]+ /,'').replace(/^colheres$/,'colher');U=[[w==='colher'?'colher de sopa':w,f.p/q]]}}return(U||[]).map(([s,g])=>({s,p:plu(s),g:+g}))};
// 100 g de ovo vira "2 unidades". Só fala em unidade quando fecha em metade ou inteiro
const cabe=(g,u)=>{const q=g/u.g;return q>=.49&&Math.abs(q*2-Math.round(q*2))<.04},qtd=(n,g)=>{const u=un(n).find(u=>cabe(g,u));if(!u)return'';const q=Math.round(g/u.g*2)/2;return`${String(q).replace('.',',')} ${q>1?u.p:u.s}`};
const nomes=()=>[...Object.keys(FOODS),...T.map(f=>f.n)];
// sugestões para o último alimento digitado
function sugere(t){const u=nz(parte(t).pop()||'').replace(/^[\d.,\s]+(g|kg|ml|l)?\b\s*(de )?/,'').replace(/^(um|uma|dois|duas|colher(es)?|fatias?|copos?|pratos?)( de)? /,'');if(u.length<2||/[\s,;]$/.test(t)&&0)return[];return nomes().filter(n=>nz(n).split(/[\s(-]+/).some(w=>w.startsWith(u))||nz(n).startsWith(u)).sort((a,b)=>nz(b).startsWith(u)-nz(a).startsWith(u)||a.length-b.length).slice(0,6)}
return{un,cabe,qtd,refeicao,livre,sugere,parte,poe,soma,nomes,T}})();
