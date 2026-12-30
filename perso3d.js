/* Personnage 3D (Mixamo) pour quelques postures. Si la 3D ne se charge pas, le dessin habituel reste. */
(function(){
/* postures contrôlées qui gardent le dessin habituel (la 3D les rendait mal) */
var EXCLUS={};
/* dessinées « de face » au départ mais dont la posture tenue se lit de profil */
/* 1 = le regard suit la tête de la posture tenue ; -1 = à l’opposé (couché sur le dos) */
var PROFIL={malasana:1,uttana:1,yogamudra:1,supta_vira:-1,mob_fente:1,mob_flechisseur:1};
/* buste penché en avant : le visage regarde du côté où part la tête */
var CHARNIERE={ch_rdl:1,wu_gm:1,ch_gm:1};
/* exercices qui n’avaient qu’un dessin fixe : mouvement repris d’un exercice identique, ou ajouté */
(function(){
function anime(id,mo,x,s){var e=EXBY[id];if(!e)return;e.mo=mo;e.step=(s&&s.step)||2;e.hold=(s&&s.hold)||1.4;if(x)e.x=x;delete e._tl}
[['mob_mollet','st_mollet'],['mob_fig4','st_fessier'],['mob_enfant','balasana'],['mob_flechisseur','mob_fente'],['mob_ischio','supta']].forEach(function(p){var s=EXBY[p[1]];if(s)anime(p[0],s.mo,s.x,s)});
anime('mob_ouverture',['16,84 26,84 62,86 36,86 46,88 36,86 46,88 84,72 98,88 86,68 102,82','16,84 26,84 62,86 36,86 46,88 38,66 26,52 84,72 98,88 86,68 102,82']);
/* tortues : positions simplifiées, lisibles par le personnage */
anime('kurma',['40,48 40,58 40,86 48,74 56,84 48,74 56,84 64,82 92,90 64,82 92,90','74,86 64,84 38,86 66,90 52,91 66,90 52,91 62,76 88,90 62,76 88,90']);
anime('supta_kurma',['74,86 64,84 38,86 66,90 52,91 66,90 52,91 62,76 88,90 62,76 88,90','76,86 64,84 40,86 56,90 44,90 56,90 44,90 64,64 82,76 66,66 78,74']);
})();
var SUR=(function(){
 /* allongé sur le côté droit, tête à gauche : le bras du dessus (gauche) s’ouvre comme un livre */
 var cote={dos:[-1,0,0],ventre:[0,0,1],buste:[-1,0,0],tete:[-1,.05,0],
  cuisseG:[.2,-.22,1],jambeG:[1,0,-.1],piedG:[0,0,1],cuisseD:[.2,0,1],jambeD:[1,0,-.1],piedD:[0,0,1],
  brasD:[0,-.08,1],avantD:[0,0,1]};
 function ouvre(poitrine,visage,bras){var o={poitrine:poitrine,visage:visage,brasG:bras,avantG:bras},n;for(n in cote)o[n]=cote[n];return o}
 /* tortue : assis face à nous, jambes écartées */
 var assis={dos:[0,1,.05],ventre:[0,0,1],buste:[0,1,.05],poitrine:[0,0,1],tete:[0,1,.05],visage:[0,0,1],
  brasG:[.35,-.9,.2],avantG:[.15,-.55,.8],cuisseG:[.6,.2,.75],jambeG:[.45,-.3,.85],piedG:[.3,.5,.8],
  brasD:[-.35,-.9,.2],avantD:[-.15,-.55,.8],cuisseD:[-.6,.2,.75],jambeD:[-.45,-.3,.85],piedD:[-.3,.5,.8]};
 /* buste au sol, bras passés sous les genoux et étirés en arrière */
 var tortue={dos:[0,.18,1],ventre:[0,-1,.18],buste:[0,-.05,1],poitrine:[0,-1,-.05],tete:[0,.45,.9],visage:[0,-.6,.8],
  brasG:[1,-.12,-.1],avantG:[.55,-.08,-.83],cuisseG:[.68,.3,.68],jambeG:[.2,-.38,.9],piedG:[.2,.8,.55],
  brasD:[-1,-.12,-.1],avantD:[-.55,-.08,-.83],cuisseD:[-.68,.3,.68],jambeD:[-.2,-.38,.9],piedD:[-.2,.8,.55]};
 /* chevilles croisées derrière la tête, mains jointes dans le dos */
 var endormie={dos:[0,.05,1],ventre:[0,-1,.05],buste:[0,-.1,1],poitrine:[0,-1,-.1],tete:[0,-.15,1],visage:[0,-1,-.15],
  brasG:[.75,.1,-.65],avantG:[-.85,.35,-.4],cuisseG:[.55,.42,.73],jambeG:[-.55,-.05,.84],piedG:[-1,.1,0],
  brasD:[-.75,.1,-.65],avantD:[.85,.35,-.4],cuisseD:[-.55,.36,.75],jambeD:[.55,-.12,.83],piedD:[1,.1,0]};
 return{
  mob_ouverture:{tour:.25,haut:.75,cles:[ouvre([0,0,1],[0,0,1],[0,-.55,.84]),ouvre([0,.7,.7],[0,.75,.66],[0,1,.1]),ouvre([0,1,.1],[0,.75,-.65],[0,-.3,-.95])]},
  kurma:{tour:.55,haut:.55,cles:[assis,tortue]},
  supta_kurma:{tour:.55,haut:.55,cles:[tortue,endormie]}};
})();
/* corrections issues du contrôle de tous les mouvements face à leur consigne.
   Repère du personnage : il regarde vers z, sa gauche (G) est en +x. tour = angle de vue (-1,3 : de profil) */
(function(){
function miroir(v){return[-v[0],v[1],v[2]]}
var SYM={bras:1,avant:1,cuisse:1,jambe:1,pied:1};
function P(base,chg){var o={},k;for(k in base)o[k]=base[k];for(k in chg){if(SYM[k]){o[k+'G']=chg[k];o[k+'D']=miroir(chg[k])}else o[k]=chg[k]}return o}
var debout=P({},{dos:[0,1,0],ventre:[0,0,1],buste:[0,1,0],poitrine:[0,0,1],tete:[0,1,0],visage:[0,0,1],bras:[.15,-1,0],avant:[.08,-1,.05],cuisse:[.04,-1,0],jambe:[0,-1,0],pied:[.1,-.05,1]});
var couche=P(debout,{dos:[0,0,-1],ventre:[0,1,0],buste:[0,0,-1],poitrine:[0,1,0],tete:[0,0,-1],visage:[0,1,0],bras:[.2,0,1],avant:[.05,0,1],cuisse:[.05,0,1],jambe:[0,0,1],pied:[.2,1,.2]});
var cote=P({},{dos:[-1,0,0],ventre:[0,0,1],buste:[-1,0,0],poitrine:[0,0,1],tete:[-1,.05,0],visage:[0,0,1]});
cote=P(cote,{cuisseG:[.2,-.22,1],jambeG:[1,0,-.1],piedG:[0,0,1],cuisseD:[.2,0,1],jambeD:[1,0,-.1],piedD:[0,0,1],brasD:[0,-.08,1],avantD:[0,0,1],brasG:[0,-.55,.84],avantG:[0,-.55,.84]});
function deux(a,b,tour,haut,x){var s={cles:[a,b],tour:tour,haut:haut};for(var k in x)s[k]=x[k];return s}
function cycle(c,tour,haut){return{cles:c.concat([c[0]]),tour:tour,haut:haut,boucle:c.length*2}}
function add(id,s){if(EXBY[id])SUR[id]=s}
add('tada',deux(debout,P(debout,{bras:[.3,-.85,.4],avant:[-.75,.45,.5]}),.3,.14));
var curl=P(debout,{avant:[.05,.92,.4]});
add('br_curl',deux(P(debout,{avant:[.05,-1,.1]}),curl,-1.1,.14));
var serv=P(debout,{avant:[-.05,0,1]});add('br_serv',deux(serv,serv,-1.1,.14));
var dA=P(debout,{bras:[.1,-.85,-.5],avant:[0,-1,.05],cuisse:[.12,-.15,1],jambe:[0,-1,.25],pied:[.1,0,1]});
var dB=P(dA,{dos:[0,1,.1],bras:[.15,-.15,-1],avant:[0,-1,.1],cuisse:[.12,.15,1],jambe:[0,-1,.2]});
add('dips',deux(dA,dB,-1.3,.2,{chaise:'mains'}));
var talons=P(debout,{cuisse:[.1,-.2,1],jambe:[0,-.05,-1],pied:[0,-1,-.1]});
var vira=P(talons,{bras:[.15,-1,.2],avant:[0,-.5,.85]});add('virasana',deux(vira,vira,-.6,.25));
var plat=P(couche,{bras:[.18,0,1],avant:[.02,0,1]});
add('hala',{tour:-1.45,haut:.2,cles:[plat,P(plat,{cuisse:[.05,1,.1],jambe:[0,1,.1],pied:[0,.2,1]}),P(plat,{dos:[0,-1,.1],ventre:[0,-.1,-1],buste:[0,-1,.15],poitrine:[0,-.15,-1],cuisse:[.06,-.45,-.9],jambe:[0,-.45,-.9],pied:[0,-.9,.45]})]});
add('matsyasana',deux(plat,P(plat,{dos:[0,.3,-.95],ventre:[0,.95,.3],buste:[0,-.2,-1],poitrine:[0,1,-.2],tete:[0,-.75,-.65],visage:[0,.65,-.75],bras:[.2,-.55,.8],avant:[0,0,1]}),-1.3,.3));
var mala=P(debout,{dos:[0,.92,.4],ventre:[0,-.4,.92],buste:[0,.95,.3],poitrine:[0,-.3,.95],bras:[.35,-.8,.45],avant:[-.7,.45,.55],cuisse:[.55,.1,.83],jambe:[-.22,-.9,-.38],pied:[.4,0,.9]});
add('malasana',deux(debout,mala,-.55,.25));
var bassin={bras:[.1,1,.05],avant:[-.1,1,.05]};
add('hanuman',deux(P(P(debout,bassin),{cuisseD:[0,0,1],jambeD:[0,-1,0],cuisseG:[0,-.8,-.6],jambeG:[0,-.1,-1],piedG:[0,-1,0]}),P(P(debout,bassin),{cuisseD:[0,-.05,1],jambeD:[0,-.02,1],piedD:[0,1,.1],cuisseG:[0,-.05,-1],jambeG:[0,-.02,-1],piedG:[0,-1,0]}),-1.35,.18));
var accroupi=P(mala,{dos:[0,.7,.7],ventre:[0,-.7,.7],buste:[0,.6,.8],poitrine:[0,-.8,.6],bras:[.1,-1,.15],avant:[0,-1,.05]});
var luciole=P(accroupi,{dos:[0,.55,.83],ventre:[0,-.83,.55],buste:[0,.4,.92],poitrine:[0,-.92,.4],visage:[0,0,1],cuisse:[.42,.2,.88],jambe:[.3,.18,.94],pied:[0,1,.3]});
add('tittibha',deux(accroupi,luciole,-.85,.25));
add('bhujapida',deux(accroupi,P(luciole,{cuisse:[.6,.15,.79],jambe:[-.8,0,.6],pied:[-1,0,.2]}),-.45,.3));
var appui=P(debout,{dos:[0,.12,1],ventre:[0,-1,.12],buste:[0,.05,1],poitrine:[0,-1,.05],tete:[0,.5,.87],visage:[0,-.3,.95],bras:[.45,-.35,-.82],avant:[0,-1,.12]});
var huit=P(appui,{cuisseG:[-.93,0,.35],jambeG:[-1,0,0],piedG:[-1,0,0],cuisseD:[-.75,.05,.65],jambeD:[-1,-.04,-.05],piedD:[-1,0,0]});
add('astavakra',deux(accroupi,huit,.45,.35));
add('dvipada_kound',deux(accroupi,P(huit,{cuisseG:[-.88,.05,.47],jambeG:[-1,.1,0]}),.3,.3));
add('eka_kound',deux(accroupi,P(appui,{cuisseD:[-.6,0,.8],jambeD:[-.5,0,.87],piedD:[0,1,.2],cuisseG:[.05,0,-1],jambeG:[0,.05,-1],piedG:[0,-.3,-1]}),-.9,.3));
add('bhairava',deux(plat,P(plat,{dos:[0,.2,-1],buste:[0,.35,-.94],poitrine:[0,.94,.35],cuisseD:[-.4,.6,-.7],jambeD:[.75,-.05,-.66],piedD:[1,0,0]}),-1.2,.4));
var sceau=P(debout,{cuisse:[.85,-.05,.5],jambe:[-.85,-.05,-.5],pied:[-.5,0,.87],bras:[.3,-.95,0],avant:[.1,-.7,.7]});
add('mulabandha',deux(sceau,P(sceau,{bras:[.4,-.75,-.53],avant:[-.75,-.2,-.63]}),.5,.35));
var pg=P(debout,{cuisseD:[-.3,-.3,.9],jambeD:[.9,-.05,-.3],piedD:[1,0,0],cuisseG:[.05,-.3,-.95],jambeG:[0,-.03,-1],piedG:[0,-1,0]});
add('rajakapota',deux(P(pg,{bras:[.15,-1,.25],avant:[0,-1,.2]}),P(pg,{jambeG:[0,1,.05],piedG:[0,0,1],dos:[0,1,-.12],buste:[0,.85,-.52],poitrine:[0,.52,.85],tete:[0,.45,-.9],visage:[0,.9,.45],bras:[.28,.8,-.53],avant:[-.3,-.45,-.84]}),-1.15,.18));
function penche(x){return P(debout,{dos:[x*.18,1,0],buste:[x*.55,.83,0],tete:[x*.6,.8,0],brasG:[x*.75+.18,.9,0],avantG:[x*.85-.08,.9,0],brasD:[x*.75-.18,.9,0],avantD:[x*.85+.08,.9,0]})}
add('mob_lateral',cycle([penche(0),penche(1),penche(0),penche(-1)],0,.14));
function ouvre(f,v,a,x){return P(cote,Object.assign({poitrine:f,visage:v,brasG:a,avantG:a},x||{}))}
add('mac_bras_couche',cycle([ouvre([0,0,1],[0,0,1],[0,-.4,.9]),ouvre([0,.5,.85],[-.3,.4,.85],[-1,.2,.15]),ouvre([0,1,.1],[0,.75,-.65],[0,-.1,-1]),ouvre([0,.6,.8],[.3,.5,.8],[.9,.45,-.1])],.25,.75));
function genou(c,j){return P(cote,{cuisseG:c,jambeG:j,brasG:[.25,-.5,.83],avantG:[0,-.6,.8]})}
add('mac_hanche_couche',cycle([genou([.2,-.2,1],[1,0,-.1]),genou([-.15,.35,.92],[1,-.1,-.2]),genou([.3,.9,.3],[.95,-.3,0]),genou([.85,.3,-.4],[1,-.05,-.1])],.35,.55));
var pec=P(cote,{brasD:[-1,0,.1],avantD:[-1,0,.1],brasG:[0,-.55,.84],avantG:[-.2,-.5,.84]});
add('am_pec',deux(P(pec,{poitrine:[0,.85,.53],visage:[0,.6,.8],brasG:[0,.3,.95],avantG:[-.3,.3,.9]}),P(pec,{poitrine:[0,-.75,.66],visage:[0,-.5,.87],brasG:[0,-.95,.3],avantG:[-.2,-.95,.25]}),.25,.75));
var pA=P(debout,{dos:[0,-.75,.66],ventre:[0,-.66,-.75],buste:[0,-.75,.66],poitrine:[0,-.66,-.75],tete:[0,-.9,.43],visage:[0,-.43,-.9],bras:[.1,-.98,.2],avant:[0,-.98,.2],cuisse:[.08,-.3,-.95],jambe:[0,-.3,-.95],pied:[0,-1,.2]});
add('pv_pike_s',deux(pA,P(pA,{dos:[0,-.9,.44],ventre:[0,-.44,-.9],buste:[0,-.9,.44],poitrine:[0,-.44,-.9],bras:[.4,-.45,.8],avant:[-.1,-.9,-.4]}),-1.4,.16,{chaise:'pieds'}));
function banane(a){var c=Math.cos(a),s=Math.sin(a);function r(v){return[v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c]}
 return P(couche,{dos:r([0,.3,-.95]),ventre:r([0,.95,.3]),buste:r([0,.45,-.89]),poitrine:r([0,.89,.45]),tete:r([0,.6,-.8]),visage:r([0,.8,.6]),bras:r([.15,.35,-.93]),avant:r([.05,.35,-.94]),cuisse:r([.04,.3,.95]),jambe:r([0,.3,.95])})}
add('ab_creux',deux(plat,banane(0),-1.35,.3));
add('ab_rock',{cles:[banane(-.18),banane(.18),banane(-.18)],tour:-1.35,haut:.3,boucle:3});
var croix=P(couche,{bras:[1,0,0],avant:[1,0,0],cuisse:[.04,1,0],jambe:[0,1,0],pied:[0,0,-1]});
function glace(x){var y=1-Math.abs(x)*.55;return P(croix,{cuisseG:[x+.04,y,0],jambeG:[x,y,0],cuisseD:[x-.04,y,0],jambeD:[x,y,0]})}
add('ar_essuie',cycle([glace(0),glace(.9),glace(0),glace(-.9)],.2,1));
/* mains qui attrapent, lotus, torsions et cambrures */
var lot={cuisseG:[.78,-.1,.6],jambeG:[-.96,.12,-.26],piedG:[-.2,.3,.93],cuisseD:[-.78,-.1,.6],jambeD:[.96,.24,-.18],piedD:[.2,.3,.93]};
var lotus=P(debout,lot),genoux={priseG:['LeftLeg',0,.07,0],priseD:['RightLeg',0,.07,0],coudeG:[1,0,-.4],coudeD:[-1,0,-.4]};
var lie={bras:[.25,-.7,-.66],avant:[-.9,-.38,-.2]};
add('padma',deux(P(lotus,genoux),P(lotus,genoux),.3,.45));
add('baddhapadma',deux(P(lotus,genoux),P(lotus,lie),2.45,.4));
add('yogamudra',deux(P(lotus,lie),P(P(lotus,lie),{dos:[0,.5,.87],ventre:[0,-.87,.5],buste:[0,.15,1],poitrine:[0,-1,.15],tete:[0,-.35,.94],visage:[0,-.94,-.35]}),-1.15,.35));
add('garbha',deux(P(lotus,genoux),P(lotus,{dos:[0,1,-.2],ventre:[0,.2,1],cuisseG:[.45,.55,.7],jambeG:[-.93,.05,-.36],cuisseD:[-.45,.55,.7],jambeD:[.93,.16,-.32],priseG:['Head',.09,0,.08],priseD:['Head',-.09,0,.08],coudeG:[.3,-1,.3],coudeD:[-.3,-1,.3]}),.35,.3));
add('kukkuta',deux(P(lotus,genoux),P(lotus,{bras:[.1,-1,.25],avant:[-.02,-1,.08],buste:[0,.98,.2],poitrine:[0,-.2,.98]}),.35,.3));
var assisT=P(debout,{cuisseD:[-.1,-.05,1],jambeD:[0,-.02,1],piedD:[0,1,.2],cuisseG:[-.3,.72,.62],jambeG:[-.1,-.9,-.42],piedG:[0,0,1]});
var vrille={poitrine:[.92,0,.4],buste:[0,1,0],visage:[.7,0,-.72]};
add('matsy',deux(assisT,P(P(assisT,vrille),{brasG:[.05,-.82,-.57],avantG:[0,-1,-.1],priseD:['LeftLeg',.1,-.04,.05],coudeD:[.3,-.6,1]}),.3,.4));
add('marichi3',deux(assisT,P(P(assisT,vrille),{priseG:['Spine',-.12,.02,-.14],priseD:['Spine',-.08,.02,-.14],coudeG:[.6,0,-1],coudeD:[.6,-.3,.8]}),.85,.4));
var accr=P(debout,{dos:[0,.85,.5],ventre:[0,-.5,.85],buste:[0,.85,.5],poitrine:[0,-.5,.85],cuisse:[.12,.12,1],jambe:[0,-.88,-.47],pied:[.05,0,1]});
add('pasa',deux(accr,P(accr,{poitrine:[.95,-.2,.2],visage:[.7,0,-.7],priseG:['Spine',-.1,0,-.15],priseD:['Spine',-.06,0,-.15],coudeG:[.5,.2,-1],coudeD:[.5,-.5,.8]}),.8,.3));
var plan=P(couche,{bras:[1,0,0],avant:[1,0,0]});
var plie=P(plan,{cuisse:[.05,.85,.52],jambe:[0,-.72,.69],pied:[.1,.6,.8]});
add('jathara',deux(plie,P(plan,{ventre:[.72,.69,0],poitrine:[0,1,0],visage:[-.75,.66,0],cuisseG:[.9,.02,.42],jambeG:[.1,0,1],piedG:[1,0,.2],cuisseD:[.88,.2,.43],jambeD:[.05,-.05,1],piedD:[1,0,.2]}),.75,.95));
add('nataraja',deux(debout,P(debout,{dos:[0,.95,.3],ventre:[0,-.3,.95],buste:[0,.75,.66],poitrine:[0,-.66,.75],cuisseG:[.08,-.35,-.94],jambeG:[0,.88,-.47],piedG:[0,.3,-.95],priseG:['LeftFoot',0,.02,0],coudeG:[1,0,-.5],brasD:[-.05,.35,.94],avantD:[0,.4,.92]}),-1.25,.16));
add('quad',deux(debout,P(debout,{cuisseG:[.02,-1,-.12],jambeG:[0,.9,-.43],piedG:[0,.2,-1],priseG:['LeftFoot',0,0,0],coudeG:[.4,0,-1]}),-1.2,.16));
var ventre=P(debout,{dos:[0,0,1],ventre:[0,-1,0],buste:[0,0,1],poitrine:[0,-1,0],tete:[0,.3,.95],visage:[0,-.95,.3],bras:[.15,0,-1],avant:[.05,0,-1],cuisse:[.07,0,-1],jambe:[0,0,-1],pied:[0,-1,-.1]});
var chev={priseG:['LeftFoot',0,0,0],priseD:['RightFoot',0,0,0],coudeG:[1,0,0],coudeD:[-1,0,0]};
add('dhanu',deux(ventre,P(P(ventre,{dos:[0,.3,.95],ventre:[0,-.95,.3],buste:[0,.8,.6],poitrine:[0,-.6,.8],tete:[0,1,.1],visage:[0,-.1,1],cuisse:[.1,.42,-.9],jambe:[0,.93,.35],pied:[0,.3,.95]}),chev),-1.35,.2));
var genx=P(debout,{cuisse:[.07,-1,.05],jambe:[0,-.02,-1],pied:[0,-1,-.15]});
add('ustra',deux(genx,P(P(genx,{dos:[0,.95,-.3],ventre:[0,.3,.95],buste:[0,.3,-.95],poitrine:[0,.95,.3],tete:[0,-.5,-.87],visage:[0,.87,-.5]}),chev),-1.35,.18));
var pose=P(ventre,{bras:[.25,-.3,-.9],avant:[0,-.8,.6]});
add('urdhva_mukha',deux(pose,P(ventre,{dos:[0,.22,.97],ventre:[0,-.97,.22],buste:[0,.85,.52],poitrine:[0,-.52,.85],tete:[0,1,0],visage:[0,0,1],bras:[.1,-1,-.04],avant:[.02,-1,.02],cuisse:[.07,-.17,-.98],jambe:[0,-.12,-.99],pied:[0,-.7,-.7]}),-1.35,.2));
var paon=P(ventre,{bras:[-.04,-.62,-.78],avant:[0,-.88,.48],tete:[0,0,1],visage:[0,-1,0],jambe:[0,.03,-1],cuisse:[.04,.03,-1]});
add('mayura',deux(P(genx,{dos:[0,.6,.8],ventre:[0,-.8,.6],buste:[0,.4,.92],poitrine:[0,-.92,.4],bras:[0,-.75,-.66],avant:[0,-.85,.53]}),paon,-1.35,.2));
add('yoganidra',deux(plan,P(couche,{cuisseG:[.35,.55,-.76],jambeG:[-.88,-.2,-.43],piedG:[-1,0,0],cuisseD:[-.35,.55,-.76],jambeD:[.88,-.3,-.37],piedD:[1,0,0],priseG:['Hips',.03,-.04,.05],priseD:['Hips',-.03,-.04,.05],coudeG:[1,.2,0],coudeD:[-1,.2,0]}),-1.25,.4));
add('garuda',deux(debout,P(debout,{cuisseD:[.06,-.86,.5],jambeD:[0,-.9,-.44],cuisseG:[-.45,-.55,.7],jambeG:[-.25,-.85,-.46],piedG:[-.3,-.3,.9],brasG:[-.42,-.05,.9],avantG:[.12,1,.02],brasD:[.45,-.22,.86],avantD:[-.14,1,.08]}),.3,.16));
})();
/* exercices du haut du corps faits assis : les jambes gardent la position demandée par la consigne */
var ASSIS={dirga:'tailleur',mc_bande_ouvrir:'tailleur',mc_bande_haut:'tailleur',mc_bande_rot:'tailleur',am_nuque:'tailleur',am_bras:'tailleur',mc_assis_tete_ball:'talons',mc_assis_torse_ball:'talons',am_mollet:'devant',am_cuisse_arriere:'devant',mc_bande_tete:'chaise'};
var JAMBES={tailleur:[[.75,-.1,.65],[-.95,-.05,.25],[-.55,0,.83]],talons:[[.1,-.2,1],[0,-.05,-1],[0,-1,-.1]],devant:[[.14,-.06,1],[0,-.02,1],[0,1,.2]],chaise:[[.12,0,1],[0,-1,0],[.1,0,1]]};
var THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/0.158.0/three.min.js';
var state=0,engine=null;
function charge(src,ok){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=function(){state=-1};document.head.appendChild(s)}
function load(){if(state)return;state=1;charge(THREE_URL,function(){charge('perso3d-data.js',function(){try{engine=build();state=2;engine.images.then(passe)}catch(e){state=-1}})})}
function build(){
var T=window.THREE,d=window.MBSKIN_DATA.megan,images=[];
var cv=document.createElement('canvas'),R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});R.outputColorSpace=T.SRGBColorSpace;R.setSize(600,500,false);
function bin(s,C){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)}
var sc=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.05,50);
sc.add(new T.HemisphereLight(0xffffff,0x8a7f72,2.2));var dl=new T.DirectionalLight(0xffffff,1.6);dl.position.set(2,4,3);sc.add(dl);
var sol=new T.Mesh(new T.CircleGeometry(1.25,48),new T.MeshBasicMaterial({color:0xE9E1D6}));sol.rotation.x=-Math.PI/2;sc.add(sol);
var list=d.bones.map(function(b){var w=new T.Matrix4().fromArray(b.w),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();w.decompose(p,q,s);var bone=new T.Bone();bone.matrixAutoUpdate=false;bone.matrixWorldAutoUpdate=false;return{n:b.n,p:b.p,bone:bone,pos:p,q:q,s:s,inv:w.clone().invert()}});
var by={};list.forEach(function(b){by[b.n]=b});
var order=[],seen={};function visit(i){if(seen[i])return;seen[i]=1;if(list[i].p>=0)visit(list[i].p);order.push(list[i])}list.forEach(function(_,i){visit(i)});
var floor=Math.min.apply(null,d.parts.map(function(p){return p.mn[1]}));
var S=0.94/((by.LeftUpLeg.pos.y+by.RightUpLeg.pos.y)/2-floor);
var skel=new T.Skeleton(list.map(function(b){return b.bone}),list.map(function(b){return b.inv}));
d.parts.forEach(function(P){
 var qp=bin(P.p,Uint16Array),n=bin(P.n,Int8Array),qu=bin(P.u,Uint16Array),pos=new Float32Array(qp.length),uv=new Float32Array(qu.length),i;
 for(i=0;i<qp.length;i++)pos[i]=P.mn[i%3]+qp[i]/65535*(P.mx[i%3]-P.mn[i%3]);
 for(i=0;i<qu.length;i++)uv[i]=P.um[i%2]+qu[i]/65535*(P.uM[i%2]-P.um[i%2]);
 var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(n,3,true));g.setAttribute('uv',new T.BufferAttribute(uv,2));
 g.setAttribute('skinIndex',new T.BufferAttribute(bin(P.si,Uint8Array),4));g.setAttribute('skinWeight',new T.BufferAttribute(bin(P.sw,Uint8Array),4,true));g.setIndex(new T.BufferAttribute(bin(P.i,Uint16Array),1));
 var img=new Image(),tex=new T.Texture(img);tex.colorSpace=T.SRGBColorSpace;img.onload=function(){tex.needsUpdate=true};images.push(new Promise(function(ok){img.addEventListener('load',ok);img.addEventListener('error',ok)}));img.src=P.tex;
 var m=new T.SkinnedMesh(g,new T.MeshStandardMaterial({map:tex,roughness:.75,alphaTest:P.alpha?.4:0,side:P.alpha?T.DoubleSide:T.FrontSide}));m.bind(skel,new T.Matrix4());m.frustumCulled=false;sc.add(m);
});
function V(x,y,z){return new T.Vector3(x,y,z||0)}
function basis(up,fwd){var y=up.clone().normalize(),z=fwd.clone().addScaledVector(y,-fwd.dot(y)).normalize(),x=y.clone().cross(z);return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}
var DOWN=V(0,-1,0),AZ=V(0,0,1),AY=V(0,1,0);
function swing(a,b){return new T.Quaternion().setFromUnitVectors(a.clone().normalize(),b.clone().normalize())}
function rz(a){return new T.Quaternion().setFromAxisAngle(AZ,a)}
/* repos : bras et jambes ramenés le long du corps */
var align={};function al(a,b,keys){var q=swing(by[b].pos.clone().sub(by[a].pos),DOWN);keys.forEach(function(k){align[k]=q})}
['Left','Right'].forEach(function(s){al(s+'Arm',s+'ForeArm',[s+'Arm']);al(s+'ForeArm',s+'Hand',[s+'ForeArm',s+'Hand']);al(s+'UpLeg',s+'Leg',[s+'UpLeg']);al(s+'Leg',s+'Foot',[s+'Leg'])});
/* --- lecture du dessin (mêmes règles de vue et de sens que la silhouette) --- */
function nrm(v){var l=Math.hypot(v[0],v[1])||1;return[v[0]/l,v[1]/l]}
function sub(a,b){return[a[0]-b[0],a[1]-b[1]]}
function devant(v,c){var n=nrm(v);return[c*n[1],-c*n[0]]}
function pied2d(knee,ank,c){
 var sh=sub(ank,knee),fw=devant(sh,c),sn=nrm(sh),toe=[ank[0]+fw[0]*6+sn[0]*.8,ank[1]+fw[1]*6+sn[1]*.8],heel=[ank[0]-fw[0]*1.6,ank[1]-fw[1]*1.6];
 if(toe[1]>95){if(Math.abs(sn[1])<.4){var d=Math.sign(sn[0])||-c;return[ank,[ank[0]+d*6,Math.min(94,ank[1]+.5)]]}return[ank,[ank[0]+c*5.5,Math.max(ank[1],93.5)]]}
 return[heel,toe];
}
function p3(p){return V((p[0]-60)/48,(94-p[1])/48)}
var NOM={ua:0,fa:0,th:0,sh:0};
(function(){var L={ua:[],fa:[],th:[],sh:[]},seg={ua:[[1,3],[1,5]],fa:[[3,4],[5,6]],th:[[2,7],[2,9]],sh:[[7,8],[9,10]]};
 Object.keys(EXBY).forEach(function(id){var e=EXBY[id];if(!e.mo)return;if(!e._tl)moBuild(e);var K=e._tl.K;
  Object.keys(seg).forEach(function(k){seg[k].forEach(function(s){L[k].push(Math.hypot(K[0][s[0]][0]-K[0][s[1]][0],K[0][s[0]][1]-K[0][s[1]][1]))})})});
 Object.keys(L).forEach(function(k){L[k].sort(function(a,b){return a-b});NOM[k]=L[k][Math.floor(L[k].length*.6)]})})();
var infos={};
/* une fois par exercice : de face ou de profil, sens du regard, et quel membre du dessin est le gauche */
function info(id){
 if(infos[id])return infos[id];if(SUR[id])return infos[id]={sur:SUR[id],ex:EXBY[id],chaise:SUR[id].chaise};var ex=EXBY[id],K=ex._tl.K,f=ex._view==='face'&&!PROFIL[id],c=(PROFIL[id]||CHARNIERE[id])?((function(P){return(P[0][0]<P[2][0]?-1:1)*(PROFIL[id]||1)})(tenue(ex))):(ex._face||1),o={front:f,c:c};
 if(f){var da=0,dl=0;K.forEach(function(P){var v=P.map(p3),u=v[1].clone().sub(v[2]).normalize(),g=V(u.y,-u.x);da+=v[4].clone().add(v[3]).sub(v[6]).sub(v[5]).dot(g);dl+=v[8].clone().add(v[7]).sub(v[10]).sub(v[9]).dot(g)});
  o.bras=da>=0?{Left:[3,4],Right:[5,6]}:{Left:[5,6],Right:[3,4]};o.jambes=dl>=0?{Left:[7,8],Right:[9,10]}:{Left:[9,10],Right:[7,8]}}
 else{var P=tenue(ex),v=P.map(p3),u=v[1].clone().sub(v[2]),n=nrm(sub(P[2],P[1])),fw=V(c*n[1],c*n[0]),procheG=u.clone().cross(fw).z>0;
  var a=[3,4],b=[5,6],j=ex._swapL?[9,10]:[7,8],k=ex._swapL?[7,8]:[9,10];
  o.bras=procheG?{Left:a,Right:b}:{Left:b,Right:a};o.jambes=procheG?{Left:j,Right:k}:{Left:k,Right:j};o.proche=procheG?'Left':'Right'}
 if(ASSIS[id]){o.assis=JAMBES[ASSIS[id]];if(ASSIS[id]==='chaise')o.chaise='assise'}
 return infos[id]=o;
}
function solve(P,o){
 var v=P.map(p3),rot={},c=o.c;
 function dir(a,b){return v[b].clone().sub(v[a])}
 /* devant du corps, pour le segment qui descend de « haut » vers « bas » */
 function fwd(haut,bas){if(o.front)return AZ.clone();var n=nrm(sub(P[bas],P[haut]));return V(c*n[1],c*n[0])}
 function os(a,b){var t=dir(a,b);return t.lengthSq()<1e-5?AY.clone():t}
 rot.Hips=basis(os(2,11),fwd(11,2));rot.Spine=rot.Hips;
 var chest=basis(os(11,1),fwd(1,11));rot.Spine1=rot.Hips.clone().slerp(chest,.6);rot.Spine2=rot.LeftShoulder=rot.RightShoulder=chest;
 var head=basis(os(1,0),fwd(0,1));rot.Neck=chest.clone().slerp(head,.5);rot.Head=head;
 ['Left','Right'].forEach(function(n){
  var a=o.bras[n],l=o.jambes[n],cote=n==='Left'?1:-1;
  /* rotation dans le plan du dessin, à partir de la position « le long du corps » ; un segment raccourci part en profondeur */
  function limb(name,from,to,base,nom,zs){
   var t=dir(from,to),lg=Math.hypot(P[to][0]-P[from][0],P[to][1]-P[from][1]);if(t.lengthSq()<1e-6)t=DOWN.clone().applyQuaternion(base);
   /* de face : le dessin part du milieu du corps, le personnage de l’épaule ou de la hanche */
   if(o.front&&(from===1||from===2)){var w=Math.abs(by['Left'+(from===1?'Arm':'UpLeg')].pos.x-by['Right'+(from===1?'Arm':'UpLeg')].pos.x)*S/2,t2=t.clone().addScaledVector(V(1,0,0).applyQuaternion(base),-cote*w);if(t2.lengthSq()>.004)t=t2}
   var ref=DOWN.clone().applyQuaternion(base),ang=Math.atan2(t.y,t.x)-Math.atan2(ref.y,ref.x);
   while(ang>Math.PI)ang-=2*Math.PI;while(ang<-Math.PI)ang+=2*Math.PI;
   var q=rz(ang).multiply(base);
   if(lg<nom*.72&&!(!o.front&&/Leg$/.test(name)&&P[o.jambes[n][0]][1]>85)){var k=Math.max(0,lg/nom),sens=o.front?zs:(n===o.proche?1:-1),d=t.clone().normalize(),d3=d.clone().multiplyScalar(k).add(V(0,0,sens*Math.sqrt(1-k*k)));q=swing(d,d3).multiply(q)}
   rot[name]=q;return q}
  var ua=limb(n+'Arm',1,a[0],chest,NOM.ua,1);limb(n+'ForeArm',a[0],a[1],ua,NOM.fa,1);
  var ul=limb(n+'UpLeg',2,l[0],rot.Hips,NOM.th,1);limb(n+'Leg',l[0],l[1],ul,NOM.sh,-1);
  rot[n+'Hand']=rot[n+'ForeArm'];
  var fo=dir(a[0],a[1]).normalize();
  if(!o.front&&v[a[1]].y<.17&&fo.y<-.45){var h=Math.sign(v[0].x-v[2].x)||c,cur=DOWN.clone().applyQuaternion(rot[n+'ForeArm']),g=Math.atan2(-.05,h)-Math.atan2(cur.y,cur.x);rot[n+'Hand']=rz(g).multiply(rot[n+'ForeArm'])}
  /* pieds */
  var tib=dir(l[0],l[1]).normalize();
  if(o.front){var ga=Math.atan2(tib.y,tib.x)+Math.PI/2;rot[n+'Foot']=tib.y<-.55?new T.Quaternion():rz(ga)}
  else{var pd=pied2d(P[l[0]],P[l[1]],c),tx=pd[1][0]-pd[0][0],ty=-(pd[1][1]-pd[0][1]);rot[n+'Foot']=rz(Math.atan2(ty,tx)-Math.atan2(0,c)).multiply(new T.Quaternion().setFromAxisAngle(AY,c*Math.PI/2))}
 });
 if(o.assis)['Left','Right'].forEach(function(n){var m=n==='Left'?1:-1,d=o.assis.map(function(a){return V(a[0]*m,a[1],a[2]).normalize()});
  rot[n+'UpLeg']=swing(DOWN,d[0]);rot[n+'Leg']=swing(DOWN.clone().applyQuaternion(rot[n+'UpLeg']),d[1]).multiply(rot[n+'UpLeg']);rot[n+'Foot']=basis(d[1].clone().negate(),d[2])});
 return{rot:rot,v:v};
}
/* postures réglées directement en 3D (d’après les consignes de l’exercice et des références de la posture).
   x = vers la droite de l’écran, y = vers le haut, z = vers nous ; G = côté gauche du personnage, D = droit */
function avancement(ex,P){var K=ex._tl.K,A=K[0],B=tenue(ex),n=0,d=0;A.forEach(function(a,i){var x=B[i][0]-a[0],y=B[i][1]-a[1];n+=(P[i][0]-a[0])*x+(P[i][1]-a[1])*y;d+=x*x+y*y});return d?Math.max(0,Math.min(1,n/d)):1}
function melange(cles,k){var n=cles.length-1,i=Math.min(n-1,Math.floor(k*n)),u=k*n-i,a=cles[i],b=cles[i+1],o={};
 Object.keys(Object.assign({},a,b)).forEach(function(c){if(c.indexOf('prise')===0){o[c]={vers:b[c]||a[c],poids:(a[c]?1-u:0)+(b[c]?u:0)};return}
  if(!a[c]||!b[c]){var seul=a[c]||b[c];o[c]=V(seul[0],seul[1],seul[2]).normalize();return}
  o[c]=V(a[c][0],a[c][1],a[c][2]).normalize().lerp(V(b[c][0],b[c][1],b[c][2]).normalize(),u).normalize()});return o}
function solve3(P,o){
 var m=melange(o.sur.cles,o.sur.boucle?o.temps:avancement(o.ex,P)),rot={};
 rot.Hips=rot.Spine=basis(m.dos,m.ventre);
 var chest=basis(m.buste,m.poitrine);rot.Spine1=rot.Hips.clone().slerp(chest,.6);rot.Spine2=rot.LeftShoulder=rot.RightShoulder=chest;
 var head=basis(m.tete,m.visage);rot.Neck=chest.clone().slerp(head,.5);rot.Head=head;
 function membre(nom,dir,base){return rot[nom]=swing(DOWN.clone().applyQuaternion(base),dir).multiply(base)}
 [['Left','G'],['Right','D']].forEach(function(c){
  var n=c[0],g=c[1],ua=membre(n+'Arm',m['bras'+g],chest);rot[n+'Hand']=membre(n+'ForeArm',m['avant'+g],ua);
  var ul=membre(n+'UpLeg',m['cuisse'+g],rot.Hips);membre(n+'Leg',m['jambe'+g],ul);
  rot[n+'Foot']=basis(m['jambe'+g].clone().negate(),m['pied'+g]);
 });
 return{rot:rot,v:[null,null,V(0,0,0)],m:m,chest:chest};
}
var W={};
function apply(P,o){
 var k=o.sur?solve3(P,o):solve(P,o),rot=k.rot,restMid=by.LeftUpLeg.pos.clone().add(by.RightUpLeg.pos).multiplyScalar(.5),root=V(k.v[2].x,k.v[2].y,0);
 function placer(){W={};
 order.forEach(function(b){
  var par=b.p>=0?list[b.p]:null,Q=par&&W[par.n],n=b.n,q,p;
  if(/Foot$/.test(n)&&rot[n])q=rot[n].clone().multiply(b.q);
  else if(rot[n]){q=rot[n].clone();if(align[n])q.multiply(align[n]);q.multiply(b.q)}
  else if(Q){q=Q.q.clone().multiply(par.q.clone().invert()).multiply(b.q)}
  else q=rot.Hips.clone().multiply(b.q);
  if(n==='Hips')p=root.clone().add(b.pos.clone().sub(restMid).multiplyScalar(S).applyQuaternion(rot.Hips));
  else if(Q)p=b.pos.clone().sub(par.pos).multiplyScalar(S).applyQuaternion(Q.q.clone().multiply(par.q.clone().invert())).add(Q.p);
  else p=b.pos.clone().multiplyScalar(S);
  W[n]={p:p,q:q};
 });}
 placer();
 if(k.m&&(k.m.priseG||k.m.priseD)){[['Left','G'],['Right','D']].forEach(function(c){
   var n=c[0],pr=k.m['prise'+c[1]];if(!pr||pr.poids<=0)return;
   var v=pr.vers,cible=W[v[0]].p.clone().add(V(v[1],v[2],v[3])),ep=W[n+'Arm'].p,d=cible.sub(ep),la=by[n+'ForeArm'].pos.distanceTo(by[n+'Arm'].pos)*S,lb=by[n+'Hand'].pos.distanceTo(by[n+'ForeArm'].pos)*S,
    l=Math.max(Math.abs(la-lb)+.01,Math.min(la+lb-.002,d.length())),h=d.normalize(),ang=Math.acos(Math.max(-1,Math.min(1,(la*la+l*l-lb*lb)/(2*la*l)))),
    pole=(k.m['coude'+c[1]]||V(n==='Left'?1:-1,0,0)).clone(),perp=pole.addScaledVector(h,-pole.dot(h)).normalize(),
    haut=h.clone().multiplyScalar(Math.cos(ang)).addScaledVector(perp,Math.sin(ang)),bas=h.clone().multiplyScalar(l).addScaledVector(haut,-la).normalize(),
    ua=swing(DOWN.clone().applyQuaternion(k.chest),haut).multiply(k.chest),fa=swing(DOWN.clone().applyQuaternion(ua),bas).multiply(ua);
   rot[n+'Arm']=rot[n+'Arm'].clone().slerp(ua,pr.poids);rot[n+'ForeArm']=rot[n+'Hand']=rot[n+'ForeArm'].clone().slerp(fa,pr.poids)});
  placer()}
 /* le point le plus bas touche le sol, sauf si le dessin est en l’air (saut, barre, banc) */
 var min=1e9;['LeftHand','RightHand','LeftFoot','RightFoot','LeftToeBase','RightToeBase','LeftToe_End','RightToe_End','LeftLeg','RightLeg','Hips','LeftForeArm','RightForeArm','LeftArm','RightArm','Spine1','Spine2','Head','HeadTop_End'].forEach(function(n){if(W[n]){var r=/Hips|Spine|^Head$/.test(n)?.11:/Hand|Toe|Top/.test(n)?.025:.06;min=Math.min(min,W[n].p.y-r)}});
 var bas=Math.max.apply(null,P.map(function(p,i){return p[1]+(i===0?6:0)})),air=!o.sur&&bas<86?(92-bas)/48:0;
 order.forEach(function(b){var w=W[b.n];w.p.y+=air-min;b.bone.matrixWorld.compose(w.p,w.q,b.s.clone().multiplyScalar(S))});
}
sol.material.color.set(0xD8CFC2);sol.material.transparent=true;sol.material.opacity=.55;
/* matériel du dessin (banc, mur, barre) */
var mat=new T.MeshStandardMaterial({color:0x9a8f80,roughness:.8}),objets={};
function materiel(id){
 if(objets[id])return objets[id];var g=new T.Group();
 (info(id).chaise?[]:EXBY[id].x||[]).forEach(function(l){var pts=l.trim().split(/\s+/).map(function(s){var a=s.split(',');return p3([+a[0],+a[1]])});
  for(var i=1;i<pts.length;i++){var d=pts[i].clone().sub(pts[i-1]),m=new T.Mesh(new T.CylinderGeometry(.022,.022,d.length(),8),mat);m.position.copy(pts[i-1]).add(pts[i]).multiplyScalar(.5);m.position.z=-.16;m.quaternion.setFromUnitVectors(AY,d.normalize());g.add(m)}});
 var o=info(id);
 if(o.chaise){var t=o.temps;o.temps=0;apply(EXBY[id]._tl.K[0],o);o.temps=t;var n=o.chaise==='mains'?['LeftHand','RightHand']:o.chaise==='pieds'?['LeftFoot','RightFoot']:['Hips'],c=W[n[0]].p.clone().add(W[n[n.length-1]].p).multiplyScalar(.5),h=c.y-(o.chaise==='assise'?.12:.04),
   bloc=function(w,hh,d,x,y,z){var m=new T.Mesh(new T.BoxGeometry(w,hh,d),mat);m.position.set(x,y,z);g.add(m)},z=c.z-(o.chaise==='mains'?.12:o.chaise==='pieds'?.1:0);
  bloc(.55,.05,.4,c.x,h-.025,z);[-1,1].forEach(function(a){[-1,1].forEach(function(b){bloc(.045,h,.045,c.x+a*.24,h/2,z+b*.17)})})}
 g.visible=false;sc.add(g);return objets[id]=g;
}
var boxes={};
function box(id){
 if(boxes[id])return boxes[id];var o=info(id),b=new T.Box3();
 var vus=[];EXBY[id]._tl.segs.forEach(function(s){(o.sur?[0,.25,.5,.75,1]:[0,1]).forEach(function(u){o.temps=u;vus.push(s.a.map(function(a,i){return[a[0]+(s.b[i][0]-a[0])*u,a[1]+(s.b[i][1]-a[1])*u]}))})});
 vus.forEach(function(P,i){o.temps=(i%5)/4;apply(P,o);Object.keys(W).forEach(function(n){b.expandByPoint(W[n].p)})});
 (EXBY[id].x||[]).forEach(function(l){l.trim().split(/\s+/).forEach(function(s){var a=s.split(',');b.expandByPoint(p3([+a[0],+a[1]]))})});
 return boxes[id]=b.expandByScalar(.13);
}
function draw(id,P,target){
 var o=info(id),mt=materiel(id),bx=box(id),c=bx.getCenter(V(0,0)),sz=bx.getSize(V(0,0));
 if(o.sur){var ya=o.sur.tour,large=Math.abs(Math.cos(ya))*sz.x+Math.abs(Math.sin(ya))*sz.z;sz.y=Math.max(sz.y,(Math.abs(Math.sin(ya))*sz.x+Math.abs(Math.cos(ya))*sz.z)*o.sur.haut);sz.x=large}
 o.temps=target.dataset.live?(performance.now()/1000/(o.sur&&o.sur.boucle||1))%1:.25;
 apply(P,o);mt.visible=true;
 cam.aspect=1.2;cam.updateProjectionMatrix();
 var tn=Math.tan(cam.fov*Math.PI/360),dist=Math.max(sz.y/2/tn,sz.x/2/(tn*cam.aspect))*1.05+.2,yaw=o.sur?o.sur.tour:o.assis?.6:o.front?0:.3,haut=o.sur?o.sur.haut:o.assis?.3:.14;
 if(o.sur)dist=dist/Math.sqrt(1+haut*haut)+.15;
 cam.position.set(c.x+Math.sin(yaw)*dist,c.y+dist*haut,c.z+Math.cos(yaw)*dist);cam.lookAt(c);sol.position.x=c.x;R.render(sc,cam);mt.visible=false;
 var g=target.getContext('2d');g.clearRect(0,0,target.width,target.height);g.drawImage(cv,0,0,target.width,target.height);
}
return{draw:draw,images:Promise.all(images)};
}
/* posture tenue : image fixe la plus parlante (la plus éloignée du départ) */
function tenue(ex){var K=ex._tl.K,best=K[0],max=-1;K.forEach(function(k){var d=0;k.forEach(function(p,j){d+=Math.hypot(p[0]-K[0][j][0],p[1]-K[0][j][1])});if(d>max){max=d;best=k}});return best}
function monte(svg){
 var id=svg.dataset.id,ex=EXBY[id];
 if(svg.__p3d||EXCLUS[id]||!ex||!ex.mo||!ex._tl||!ex._view)return;
 var r=svg.getBoundingClientRect();if(r.width<8||r.height<8||r.top>(window.innerHeight||800)+500||r.bottom<-500)return;
 if(state!==2){load();return}
 var live=!!svg.closest('.fig')&&!MO_REDUCED,c=document.createElement('canvas'),dpr=Math.min(2,window.devicePixelRatio||1);
 c.className='p3d';c.setAttribute('aria-hidden','true');
 c.width=Math.round(Math.min(600,Math.max(160,r.width*dpr)));c.height=Math.round(c.width/1.2);
 c.style.cssText='display:block;margin:0 auto;object-fit:contain;max-width:100%;width:'+r.width+'px;height:'+r.height+'px';
 if(live)c.dataset.live='1';
 if(svg.getAttribute('data-mir'))c.style.transform='scaleX(-1)';
 engine.draw(id,live?moPose(ex,performance.now()/1000):tenue(ex),c);
 svg.__p3d=c;svg.parentNode.insertBefore(c,svg);svg.style.display='none';
}
function passe(){document.querySelectorAll('svg.mo').forEach(monte)}
var attente=false;
function plusTard(){if(!attente){attente=true;requestAnimationFrame(function(){attente=false;if(state===0||state===2)passe()})}}
var avant=moApply;
moApply=function(svg,P){avant(svg,P);var c=svg.__p3d;if(c&&c.dataset.live&&c.isConnected)engine.draw(svg.dataset.id,P,c)};
var st=document.createElement('style');st.textContent='.fig:has(canvas.p3d) .sdleg{display:none}';document.head.appendChild(st);
addEventListener('scroll',plusTard,{passive:true,capture:true});
window.perso3d={moteur:function(){return engine},charger:load,tenue:tenue};
new MutationObserver(plusTard).observe(document.body,{childList:true,subtree:true});
plusTard();
})();
