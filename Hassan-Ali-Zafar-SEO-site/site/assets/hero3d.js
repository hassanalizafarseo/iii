(function(){
var host=document.getElementById('stage3d');if(!host)return;
var hero=host.closest('.hero'),R=matchMedia('(prefers-reduced-motion: reduce)').matches;
var btn=document.getElementById('lt');
function gl(){try{var c=document.createElement('canvas');return!!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}}
var on=false,lit=0,tgt=0,growT=-1,sway=0,vis=true;
function setOn(v,snap){on=v;tgt=v?1:0;if(snap)lit=tgt;hero.classList.toggle('on',v);if(btn)btn.setAttribute('aria-pressed',v);if(v&&!snap)growT=performance.now();}
if(!gl()){host.classList.add('nogl');setOn(true,true);if(btn)btn.onclick=function(){setOn(!on,true)};return}
var s=document.createElement('script');s.src=host.getAttribute('data-three');s.onload=init;s.onerror=function(){setOn(true,true)};document.head.appendChild(s);
function glowTex(T,c1,c2){var c=document.createElement('canvas');c.width=c.height=256;var x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,c1);g.addColorStop(.45,c2);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)}
function init(){
var T=THREE,W=host.clientWidth||600,H=host.clientHeight||700;
var rd=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
rd.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.5:2));rd.outputEncoding=T.sRGBEncoding;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.2;
var cv=rd.domElement;cv.setAttribute('aria-hidden','true');host.insertBefore(cv,host.firstChild);
var sc=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.1,80);
var rig=new T.Group();sc.add(rig);
var amb=new T.AmbientLight(0x9fb4e0,.12);sc.add(amb);
var rim=new T.PointLight(0x10b981,0,16);rim.position.set(-4,3,-2);sc.add(rim);
var fill=new T.PointLight(0xf59e0b,0,14);fill.position.set(4.5,2.5,3);sc.add(fill);
var key=new T.DirectionalLight(0xfff1d6,0);key.position.set(1.5,3,6);sc.add(key);
var PH=5.7,PW=PH*392/614,PX=1.2;
/* podium */
var pod=new T.Mesh(new T.CylinderGeometry(3.7,3.9,.18,80),new T.MeshStandardMaterial({color:0x0c1830,roughness:.5,metalness:.35}));pod.position.set(-.4,-.09,0);rig.add(pod);
var ring=new T.Mesh(new T.RingGeometry(3.52,3.66,120),new T.MeshBasicMaterial({color:0x34d399,transparent:true,opacity:0,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(-.4,.01,0);rig.add(ring);
/* halo behind person */
var halo=new T.Mesh(new T.PlaneGeometry(7,7),new T.MeshBasicMaterial({map:glowTex(T,'rgba(52,211,153,.85)','rgba(16,185,129,.25)'),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));halo.position.set(PX,3.3,-1.2);rig.add(halo);
var halo2=new T.Mesh(new T.PlaneGeometry(5,5),new T.MeshBasicMaterial({map:glowTex(T,'rgba(251,191,36,.7)','rgba(245,158,11,.2)'),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));halo2.position.set(PX+.4,4.2,-1.0);rig.add(halo2);
/* person */
var tex=new T.TextureLoader().load(host.getAttribute('data-photo'));tex.encoding=T.sRGBEncoding;tex.anisotropy=16;
var pm=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.5,toneMapped:false,color:0x333333});
var person=new T.Mesh(new T.PlaneGeometry(PW,PH),pm);person.position.set(PX,.4+PH/2,0);rig.add(person);
var outl=new T.Mesh(new T.PlaneGeometry(PW,PH),new T.MeshBasicMaterial({map:tex,color:0x34d399,transparent:true,alphaTest:.5,opacity:0,blending:T.AdditiveBlending}));outl.scale.set(1.045,1.03,1);outl.position.set(PX,.4+PH/2+.03,-.06);rig.add(outl);
/* lectern */
var fc=document.createElement('canvas');fc.width=320;fc.height=220;var x=fc.getContext('2d');x.fillStyle='#0F172A';x.fillRect(0,0,320,220);var g=x.createLinearGradient(0,0,320,220);g.addColorStop(0,'#FBBF24');g.addColorStop(1,'#F59E0B');x.fillStyle=g;x.font='800 130px sans-serif';x.textAlign='center';x.fillText('#1',160,138);x.fillStyle='#34D399';x.font='700 24px sans-serif';x.fillText('SEO EXPERT',160,188);x.strokeStyle='#10B981';x.lineWidth=6;x.strokeRect(3,3,314,214);
var ft=new T.CanvasTexture(fc);ft.encoding=T.sRGBEncoding;ft.anisotropy=8;
var sm=new T.MeshStandardMaterial({color:0x14213d,roughness:.4,metalness:.5});
var lec=new T.Mesh(new T.BoxGeometry(2.3,1.1,.9),[sm,sm,sm,sm,new T.MeshStandardMaterial({map:ft,roughness:.4,metalness:.3}),sm]);lec.scale.set(.8,.55,.8);lec.position.set(PX+.2,.3,.6);rig.add(lec);
/* bars (backdrop, behind person) */
var hs=[.9,1.55,2.25,2.95,3.7],bars=[],gm=new T.MeshStandardMaterial({color:0x10b981,emissive:0x064e3b,emissiveIntensity:.6,roughness:.3,metalness:.3}),gd=new T.MeshStandardMaterial({color:0xf59e0b,emissive:0x7c4a03,emissiveIntensity:.7,roughness:.3,metalness:.3});
var bg=new T.BoxGeometry(.5,1,.5);bg.translate(0,.5,0);var BX=function(i){return -2.9+i*.66};
for(var i=0;i<5;i++){var b=new T.Mesh(bg,i==4?gd:gm);b.position.set(BX(i),0,-.7);b.scale.y=.001;var e=new T.LineSegments(new T.EdgesGeometry(bg),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.35}));b.add(e);rig.add(b);bars.push(b)}
var pts=hs.map(function(h,i){return new T.Vector3(BX(i),h+.3,-.7)}),curve=new T.CatmullRomCurve3(pts),tube=new T.TubeGeometry(curve,60,.04,8,false),tl=new T.Mesh(tube,new T.MeshBasicMaterial({color:0xfbbf24}));rig.add(tl);var tc=tube.index.count;tube.setDrawRange(0,0);
var arr=new T.Mesh(new T.ConeGeometry(.14,.34,16),new T.MeshBasicMaterial({color:0xfbbf24}));arr.position.set(pts[4].x+.06,pts[4].y+.08,-.7);arr.rotation.z=-.5;arr.visible=false;rig.add(arr);
/* orbit ring + satellites */
var orb=new T.Group();orb.position.set(PX,3.3,0);orb.rotation.set(1.25,0,.25);rig.add(orb);
var or=new T.Mesh(new T.TorusGeometry(2.35,.014,8,160),new T.MeshBasicMaterial({color:0xfbbf24,transparent:true,opacity:0}));orb.add(or);
var sats=[];[[0xfbbf24,0],[0x34d399,2.1],[0xffffff,4.2]].forEach(function(a){var m=new T.Mesh(new T.SphereGeometry(.09,16,12),new T.MeshBasicMaterial({color:a[0]}));m.userData.a=a[1];orb.add(m);sats.push(m)});
/* floating shapes in front (depth parallax) */
var fl=[];[[-2.2,5.0,1.8,0x34d399,.2,0],[3.1,5.4,1.4,0xfbbf24,.16,1],[3.3,1.6,1.9,0x34d399,.14,2]].forEach(function(a){var m=new T.Mesh(a[5]==1?new T.OctahedronGeometry(a[4]):new T.IcosahedronGeometry(a[4]),new T.MeshStandardMaterial({color:a[3],emissive:a[3],emissiveIntensity:.5,roughness:.2,metalness:.4,wireframe:a[5]==2}));m.position.set(a[0],a[1],a[2]);m.userData.p=a;rig.add(m);fl.push(m)});
/* particles */
var N=innerWidth<700?70:170,pa=new Float32Array(N*3);for(i=0;i<N;i++){pa[i*3]=(Math.random()-.5)*9;pa[i*3+1]=Math.random()*7;pa[i*3+2]=(Math.random()-.5)*5}
var pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pa,3));var ptm=new T.PointsMaterial({color:0x6ee7b7,size:.05,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false});var pp=new T.Points(pg,ptm);rig.add(pp);
/* lamp */
var LY=11,LD=5.3;var lamp=new T.Group();lamp.position.set(PX-2.4,LY,.6);sc.add(lamp);
var cord=new T.Mesh(new T.CylinderGeometry(.015,.015,LD-.2,6),new T.MeshBasicMaterial({color:0x64748b}));cord.position.y=-(LD-.2)/2;lamp.add(cord);
var shade=new T.Mesh(new T.CylinderGeometry(.16,.66,.5,40,1,true),new T.MeshStandardMaterial({color:0x0f172a,metalness:.7,roughness:.3,side:T.DoubleSide}));shade.position.y=-LD-.05+.05;lamp.add(shade);
var rimS=new T.Mesh(new T.TorusGeometry(.66,.025,8,40),new T.MeshBasicMaterial({color:0xf59e0b}));rimS.rotation.x=Math.PI/2;rimS.position.y=-LD-.3;lamp.add(rimS);
var bulb=new T.Mesh(new T.SphereGeometry(.18,24,16),new T.MeshBasicMaterial({color:0x475569}));bulb.position.y=-LD-.22;lamp.add(bulb);
var glow=new T.Sprite(new T.SpriteMaterial({map:glowTex(T,'rgba(255,236,190,1)','rgba(255,214,120,.4)'),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));glow.scale.set(2.8,2.8,1);glow.position.y=-LD-.22;lamp.add(glow);
var sp=new T.SpotLight(0xffe2a8,0,22,.6,.6,1.1);sp.position.set(0,-LD-.22,0);lamp.add(sp);var tg=new T.Object3D();tg.position.set(2.3,-LD-6,-.5);lamp.add(tg);sp.target=tg;
var cm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{u:{value:0}},vertexShader:'varying vec2 v;varying vec3 n;varying vec3 vp;void main(){v=uv;n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);vp=-m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float u;varying vec2 v;varying vec3 n;varying vec3 vp;void main(){float f=pow(abs(dot(normalize(n),normalize(vp))),1.5);float a=v.y*v.y*.45*f*u;gl_FragColor=vec4(1.,.86,.55,a);}'});
var cone=new T.Mesh(new T.ConeGeometry(3.1,5.6,48,1,true),cm);cone.position.y=-LD-.3-2.8;lamp.add(cone);
function fit(){W=host.clientWidth;H=host.clientHeight;rd.setSize(W,H);cam.aspect=W/H;var d=11.6,need=5.9/(2*Math.tan(16*Math.PI/360)*cam.aspect),dh=7.4/(2*Math.tan(16*Math.PI/360));d=Math.max(Math.min(d,dh+.5),need);cam.position.set(-.1,3.3,d);cam.lookAt(-.1,3.15,0);cam.updateProjectionMatrix()}
fit();new ResizeObserver(fit).observe(host);
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(host);
var mx=0,my=0,cx=0,cy=0;
hero.addEventListener('pointermove',function(e){var r=host.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5)*2;my=((e.clientY-r.top)/r.height-.5)*2;if(!R){host.querySelectorAll('.fc').forEach(function(f){f.style.setProperty('--mx',mx.toFixed(2));f.style.setProperty('--my',my.toFixed(2))})}});
function toggle(){setOn(!on);sway=.14}
if(btn)btn.onclick=toggle;
var rc=new T.Raycaster(),mv=new T.Vector2(),hit=[shade,bulb,rimS,cord];
function pick(e){var r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rc.setFromCamera(mv,cam);return rc.intersectObjects(hit,false).length>0}
cv.addEventListener('click',function(e){if(pick(e))toggle()});
cv.addEventListener('pointermove',function(e){cv.style.cursor=pick(e)?'pointer':'default'});
function ease(t){t=Math.min(1,Math.max(0,t));return 1-Math.pow(1-t,3)}
function back(t){t=Math.min(1,Math.max(0,t));var c=1.4;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}
var last=performance.now();
function frame(now){
requestAnimationFrame(frame);if(!vis||document.hidden)return;
var dt=Math.min(.05,(now-last)/1000);last=now;
lit+=(tgt-lit)*Math.min(1,dt*(tgt>lit?9:12));
sway*=Math.pow(.35,dt);var t=now/1000,ang=R?0:Math.sin(t*.9)*.03+Math.sin(t*2.1)*sway;lamp.rotation.z=ang;
sp.intensity=lit*75;glow.material.opacity=lit;cm.uniforms.u.value=lit;bulb.material.color.setRGB(.28+lit*.72,.33+lit*.6,.41+lit*.4);
amb.intensity=.12+lit*.35;rim.intensity=lit*1.8;fill.intensity=lit*1.1;key.intensity=lit*.75;ring.material.opacity=lit*.7;ptm.opacity=.15+lit*.6;
halo.material.opacity=lit*.5;halo2.material.opacity=lit*.3;outl.visible=false;or.material.opacity=lit*.8;pm.color.setScalar(.28+.72*lit);
var gt=growT<0?0:(now-growT)/1000;
for(var i=0;i<5;i++){var k=growT<0?0:back((gt-.25-i*.13)/.9);bars[i].scale.y=Math.max(.001,hs[i]*k*(tgt?1:Math.max(0,lit)))}
var pr=ease((gt-.9)/1.1)*(tgt?1:lit);tube.setDrawRange(0,Math.floor(tc*pr/3)*3);arr.visible=pr>.98&&lit>.5;
if(!R){var a=pp.geometry.attributes.position;for(i=0;i<N;i++){var y=a.getY(i)+dt*.14;if(y>7)y=0;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(t+i)*.0012)}a.needsUpdate=true;
cx+=(mx-cx)*.06;cy+=(my-cy)*.06;rig.rotation.y=cx*.2;rig.rotation.x=cy*.04;person.position.y=.4+PH/2+Math.sin(t*1.1)*.025;
orb.rotation.z=.25+t*.12;sats.forEach(function(m){var q=t*.6+m.userData.a;m.position.set(Math.cos(q)*2.35,Math.sin(q)*2.35,0)});
fl.forEach(function(m,j){m.rotation.x=t*.5+j;m.rotation.y=t*.7;m.position.y=m.userData.p[1]+Math.sin(t*.9+j*2)*.18;m.position.x=m.userData.p[0]+cx*(.3+j*.15)})}
rd.render(sc,cam)}
host.classList.add('ready');
if(R){setOn(true,true);growT=performance.now()-4000;requestAnimationFrame(function(n){frame(n)});return}
var seq=[[500,1],[620,0],[760,1],[860,0],[1150,1],[1220,.3],[1330,1]];
setOn(false,true);requestAnimationFrame(frame);
seq.forEach(function(s,idx){setTimeout(function(){var v=s[1]>0;hero.classList.toggle('on',v&&s[1]>.5);if(idx==seq.length-1){setOn(true)}else{lit=tgt=s[1];on=v}},s[0])});
}
})();
