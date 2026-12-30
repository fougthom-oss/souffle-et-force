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
 if(infos[id])return infos[id];if(SUR[id])return infos[id]={sur:SUR[id],ex:EXBY[id]};var ex=EXBY[id],K=ex._tl.K,f=ex._view==='face'&&!PROFIL[id],c=(PROFIL[id]||CHARNIERE[id])?((function(P){return(P[0][0]<P[2][0]?-1:1)*(PROFIL[id]||1)})(tenue(ex))):(ex._face||1),o={front:f,c:c};
 if(f){var da=0,dl=0;K.forEach(function(P){var v=P.map(p3),u=v[1].clone().sub(v[2]).normalize(),g=V(u.y,-u.x);da+=v[4].clone().add(v[3]).sub(v[6]).sub(v[5]).dot(g);dl+=v[8].clone().add(v[7]).sub(v[10]).sub(v[9]).dot(g)});
  o.bras=da>=0?{Left:[3,4],Right:[5,6]}:{Left:[5,6],Right:[3,4]};o.jambes=dl>=0?{Left:[7,8],Right:[9,10]}:{Left:[9,10],Right:[7,8]}}
 else{var P=tenue(ex),v=P.map(p3),u=v[1].clone().sub(v[2]),n=nrm(sub(P[2],P[1])),fw=V(c*n[1],c*n[0]),procheG=u.clone().cross(fw).z>0;
  var a=[3,4],b=[5,6],j=ex._swapL?[9,10]:[7,8],k=ex._swapL?[7,8]:[9,10];
  o.bras=procheG?{Left:a,Right:b}:{Left:b,Right:a};o.jambes=procheG?{Left:j,Right:k}:{Left:k,Right:j};o.proche=procheG?'Left':'Right'}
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
 return{rot:rot,v:v};
}
/* postures réglées directement en 3D (d’après les consignes de l’exercice et des références de la posture).
   x = vers la droite de l’écran, y = vers le haut, z = vers nous ; G = côté gauche du personnage, D = droit */
function avancement(ex,P){var K=ex._tl.K,A=K[0],B=tenue(ex),n=0,d=0;A.forEach(function(a,i){var x=B[i][0]-a[0],y=B[i][1]-a[1];n+=(P[i][0]-a[0])*x+(P[i][1]-a[1])*y;d+=x*x+y*y});return d?Math.max(0,Math.min(1,n/d)):1}
function melange(cles,k){var n=cles.length-1,i=Math.min(n-1,Math.floor(k*n)),u=k*n-i,a=cles[i],b=cles[i+1],o={};
 Object.keys(a).forEach(function(c){o[c]=V(a[c][0],a[c][1],a[c][2]).normalize().lerp(V(b[c][0],b[c][1],b[c][2]).normalize(),u).normalize()});return o}
function solve3(P,o){
 var m=melange(o.sur.cles,avancement(o.ex,P)),rot={};
 rot.Hips=rot.Spine=basis(m.dos,m.ventre);
 var chest=basis(m.buste,m.poitrine);rot.Spine1=rot.Hips.clone().slerp(chest,.6);rot.Spine2=rot.LeftShoulder=rot.RightShoulder=chest;
 var head=basis(m.tete,m.visage);rot.Neck=chest.clone().slerp(head,.5);rot.Head=head;
 function membre(nom,dir,base){return rot[nom]=swing(DOWN.clone().applyQuaternion(base),dir).multiply(base)}
 [['Left','G'],['Right','D']].forEach(function(c){
  var n=c[0],g=c[1],ua=membre(n+'Arm',m['bras'+g],chest);rot[n+'Hand']=membre(n+'ForeArm',m['avant'+g],ua);
  var ul=membre(n+'UpLeg',m['cuisse'+g],rot.Hips);membre(n+'Leg',m['jambe'+g],ul);
  rot[n+'Foot']=basis(m['jambe'+g].clone().negate(),m['pied'+g]);
 });
 return{rot:rot,v:[null,null,V(0,0,0)]};
}
var W={};
function apply(P,o){
 var k=o.sur?solve3(P,o):solve(P,o),rot=k.rot,restMid=by.LeftUpLeg.pos.clone().add(by.RightUpLeg.pos).multiplyScalar(.5),root=V(k.v[2].x,k.v[2].y,0);
 W={};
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
 });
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
 (EXBY[id].x||[]).forEach(function(l){var pts=l.trim().split(/\s+/).map(function(s){var a=s.split(',');return p3([+a[0],+a[1]])});
  for(var i=1;i<pts.length;i++){var d=pts[i].clone().sub(pts[i-1]),m=new T.Mesh(new T.CylinderGeometry(.022,.022,d.length(),8),mat);m.position.copy(pts[i-1]).add(pts[i]).multiplyScalar(.5);m.position.z=-.16;m.quaternion.setFromUnitVectors(AY,d.normalize());g.add(m)}});
 g.visible=false;sc.add(g);return objets[id]=g;
}
var boxes={};
function box(id){
 if(boxes[id])return boxes[id];var o=info(id),b=new T.Box3();
 var vus=[];EXBY[id]._tl.segs.forEach(function(s){(o.sur?[0,.25,.5,.75,1]:[0,1]).forEach(function(u){vus.push(s.a.map(function(a,i){return[a[0]+(s.b[i][0]-a[0])*u,a[1]+(s.b[i][1]-a[1])*u]}))})});
 vus.forEach(function(P){apply(P,o);Object.keys(W).forEach(function(n){b.expandByPoint(W[n].p)})});
 (EXBY[id].x||[]).forEach(function(l){l.trim().split(/\s+/).forEach(function(s){var a=s.split(',');b.expandByPoint(p3([+a[0],+a[1]]))})});
 return boxes[id]=b.expandByScalar(.13);
}
function draw(id,P,target){
 var o=info(id),bx=box(id),c=bx.getCenter(V(0,0)),sz=bx.getSize(V(0,0)),mt=materiel(id);
 apply(P,o);mt.visible=true;
 cam.aspect=1.2;cam.updateProjectionMatrix();
 var tn=Math.tan(cam.fov*Math.PI/360),dist=Math.max(sz.y/2/tn,sz.x/2/(tn*cam.aspect))*1.05+.2,yaw=o.sur?o.sur.tour:o.front?0:.3,haut=o.sur?o.sur.haut:.14;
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
