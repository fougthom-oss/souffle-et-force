/* Personnage 3D (Mixamo) pour quelques postures. Si la 3D ne se charge pas, le dessin habituel reste. */
(function(){
var POSTURES={chien:{front:false,mains:true,sens:[1,-.55]},cobra:{front:false,mains:true,sens:[-1,-.05]},vira2:{front:true},trikona:{front:true}};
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
function swing(a,b){return new T.Quaternion().setFromUnitVectors(a.clone().normalize(),b.clone().normalize())}
var DOWN=V(0,-1,0);
/* repos : bras et jambes ramenés le long du corps */
var align={};function al(a,b,keys){var q=swing(by[b].pos.clone().sub(by[a].pos),DOWN);keys.forEach(function(k){align[k]=q})}
['Left','Right'].forEach(function(s){al(s+'Arm',s+'ForeArm',[s+'Arm']);al(s+'ForeArm',s+'Hand',[s+'ForeArm',s+'Hand']);al(s+'UpLeg',s+'Leg',[s+'UpLeg']);al(s+'Leg',s+'Foot',[s+'Leg'])});
/* à partir des 12 points du dessin : une orientation pour chaque os */
function solve(P,po){
 po.s=po.front?1:(P[0][0]<P[2][0]?-1:1);if(po.sens)po.pied=[po.s*po.sens[0],po.sens[1]];
 var v=P.map(function(p){return V((p[0]-60)/48,(94-p[1])/48)});
 function dir(a,b){return v[b].clone().sub(v[a])}
 var face=po.front, rot={};
 var upLow=dir(2,11),upHigh=dir(11,1);
 function fwd(u){return face?V(0,0,1):V(u.y,-u.x,0).multiplyScalar(po.s)}
 rot.Hips=basis(upLow,fwd(upLow));rot.Spine=rot.Hips;
 var chest=basis(upHigh,fwd(upHigh));rot.Spine1=rot.Hips.clone().slerp(chest,.6);rot.Spine2=rot.LeftShoulder=rot.RightShoulder=chest;
 var h=dir(1,0),head=basis(h,fwd(h));rot.Neck=chest.clone().slerp(head,.5);rot.Head=head;
 /* de face, la gauche du personnage est à droite de l'écran */
 var arms=[[3,4],[5,6]],legs=[[7,8],[9,10]];
 if(face){if(P[3][0]<P[5][0])arms.reverse();if(P[8][0]<P[10][0])legs.reverse()}
 [['Left',0,1],['Right',1,-1]].forEach(function(s){
  var n=s[0],a=arms[s[1]],l=legs[s[1]];
  function limb(name,from,to,base){var t=dir(from,to);if(t.lengthSq()<1e-6)t=DOWN.clone().applyQuaternion(base);rot[name]=swing(DOWN.clone().applyQuaternion(base),t).multiply(base);return rot[name]}
  var ua=limb(n+'Arm',1,a[0],chest);limb(n+'ForeArm',a[0],a[1],ua);
  var ul=limb(n+'UpLeg',2,l[0],rot.Hips);limb(n+'Leg',l[0],l[1],ul);
  rot[n+'Hand']=rot[n+'ForeArm'];
  if(po.mains){var cur=DOWN.clone().applyQuaternion(rot[n+'ForeArm']);rot[n+'Hand']=swing(cur,V(po.s,-.05,0)).multiply(rot[n+'ForeArm'])}
 });
 return{rot:rot,v:v,legs:legs,arms:arms};
}
var W={};
function apply(P,po){
 var k=solve(P,po),rot=k.rot,restMid=by.LeftUpLeg.pos.clone().add(by.RightUpLeg.pos).multiplyScalar(.5),root=V(k.v[2].x,k.v[2].y,0);
 W={};
 order.forEach(function(b){
  var par=b.p>=0?list[b.p]:null,Q=par&&W[par.n],n=b.n,q,p;
  if(rot[n]){q=rot[n].clone();if(align[n])q.multiply(align[n]);q.multiply(b.q)}
  else if(/Foot$/.test(n)){var side=n.replace('Foot','');
   if(po.pied){var rest=V(0,-.35,1).normalize(),cur=rest.clone().applyQuaternion(rot.Hips.clone());q=basis(V(0,1,0),V(po.s,0,0));var toe=rest.clone().applyQuaternion(q);q=swing(toe,V(po.pied[0],po.pied[1],0)).multiply(q).multiply(b.q)}
   else q=b.q.clone()}
  else if(Q){q=Q.q.clone().multiply(par.q.clone().invert()).multiply(b.q)}
  else q=rot.Hips.clone().multiply(b.q);
  if(n==='Hips')p=root.clone().add(b.pos.clone().sub(restMid).multiplyScalar(S).applyQuaternion(rot.Hips));
  else if(Q)p=b.pos.clone().sub(par.pos).multiplyScalar(S).applyQuaternion(Q.q.clone().multiply(par.q.clone().invert())).add(Q.p);
  else p=b.pos.clone().multiplyScalar(S);
  W[n]={p:p,q:q};
 });
 /* le point le plus bas touche le sol */
 var min=1e9;['LeftHand','RightHand','LeftFoot','RightFoot','LeftToeBase','RightToeBase','LeftLeg','RightLeg','Hips','LeftForeArm','RightForeArm','Spine1','Head'].forEach(function(n){if(W[n]){var r=/Hips|Spine|Head/.test(n)?.11:/Hand|Toe/.test(n)?.025:.06;min=Math.min(min,W[n].p.y-r)}});
 order.forEach(function(b){var w=W[b.n];w.p.y-=min;b.bone.matrixWorld.compose(w.p,w.q,b.s.clone().multiplyScalar(S))});
}

sol.material.color.set(0xD8CFC2);sol.material.transparent=true;sol.material.opacity=.55;
var boxes={};
function box(id){
 if(boxes[id])return boxes[id];var po=POSTURES[id],b=new T.Box3();
 EXBY[id]._tl.segs.forEach(function(s){[s.a,s.b].forEach(function(P){apply(P,po);Object.keys(W).forEach(function(n){b.expandByPoint(W[n].p)})})});
 return boxes[id]=b.expandByScalar(.13);
}
function draw(id,P,target){
 var po=POSTURES[id],bx=box(id),c=bx.getCenter(V(0,0)),sz=bx.getSize(V(0,0));
 apply(P,po);
 cam.aspect=1.2;cam.updateProjectionMatrix();
 var tn=Math.tan(cam.fov*Math.PI/360),dist=Math.max(sz.y/2/tn,sz.x/2/(tn*cam.aspect))*1.05+.2,yaw=po.front?0:.3;
 cam.position.set(c.x+Math.sin(yaw)*dist,c.y+dist*.14,c.z+Math.cos(yaw)*dist);cam.lookAt(c);sol.position.x=c.x;R.render(sc,cam);
 var g=target.getContext('2d');g.clearRect(0,0,target.width,target.height);g.drawImage(cv,0,0,target.width,target.height);
}
return{draw:draw,images:Promise.all(images)};
}
/* posture tenue : image fixe la plus parlante (la plus éloignée du départ) */
function tenue(ex){var K=ex._tl.K,best=K[0],max=-1;K.forEach(function(k){var d=0;k.forEach(function(p,j){d+=Math.hypot(p[0]-K[0][j][0],p[1]-K[0][j][1])});if(d>max){max=d;best=k}});return best}
function monte(svg){
 var id=svg.dataset.id,ex=EXBY[id];
 if(svg.__p3d||!POSTURES[id]||!ex||!ex._tl)return;
 var r=svg.getBoundingClientRect();if(r.width<8||r.height<8)return;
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
new MutationObserver(plusTard).observe(document.body,{childList:true,subtree:true});
plusTard();
})();
