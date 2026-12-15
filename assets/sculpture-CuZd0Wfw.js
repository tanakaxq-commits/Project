import{W as U,S as ee,O as te,V as _,X as D,Y as oe,o as re,Z as M,_ as z,$ as se,n as ae,a0 as ne,i as ie,a1 as ce}from"./three.module-Cc_PuLo9.js";const O=Math.PI*2;class J extends ce{constructor(o){super(),this.mode=o}mode;getPoint(o,p=new _){const s=o*O,a=this.mode===0?1.4+.13*Math.cos(s*3+.2):1.31+.19*Math.sin(s*4);return p.set(a*Math.cos(s),a*Math.sin(s),this.mode===0?.51*Math.sin(s*3+.2):.58*Math.cos(s*4))}}const le=`
  varying vec3 n;
  varying vec3 pos;
  varying vec3 world;
  void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    pos=position;
    n=normalize(normalMatrix*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,me=`
  varying vec3 n;
  varying vec3 pos;
  varying vec3 world;
  uniform float orange;
  uniform float light;
  uniform float radius;
  uniform vec3 center;
  float strip(vec3 r,vec3 axis,float w,float f){
    return 1.-smoothstep(w,w+f,abs(dot(r,normalize(axis))));
  }
  vec3 studio(vec3 r){
    float h=r.y+.14*r.x+.18*r.z;
    vec3 shade=vec3(.07,.088,.119);
    vec3 wall=mix(vec3(.48,.51,.55),vec3(.64,.67,.71),light);
    vec3 sky=mix(wall,vec3(.82,.87,.92),smoothstep(.05,.58,h));
    sky=mix(sky,shade,smoothstep(.4,.87,r.x+.55*r.z)*.95);
    sky=mix(sky,shade*.3,(1.-smoothstep(.11,.55,h))*.9);
    sky=mix(sky,vec3(.23,.26,.30),smoothstep(.02,.28,-h));
    sky=mix(sky,wall,smoothstep(.21,.88,-h));
    sky*=1.-.93*strip(r,vec3(-.7,.06,1.),.21,.17)*smoothstep(.01,.65,-r.x);
    sky*=1.-.88*strip(r,vec3(.6,1.,.45),.08,.24)*smoothstep(.01,.33,r.x);
    sky+=vec3(.93,.93,.93)*strip(r,vec3(.3,1.,-.53),.18,.14)*smoothstep(.05,.45,r.z);
    sky+=vec3(.77,.8,.85)*strip(r,vec3(-1.,.16,.28),.027,.11)*smoothstep(.24,.74,r.y);
    sky+=vec3(.94,.90,.86)*strip(r,vec3(-.35,1.,.42),.03,.12)*smoothstep(.17,.65,-r.z);
    return sky;
  }
  void main(){
    vec3 N=normalize(n);
    vec3 r=reflect(vec3(0.,0.,-1.),N);
    float f=pow(1.-abs(N.z),3.);
    float ao=smoothstep(.63,1.70,length(pos));
    vec3 look=world-center;
    float hit=dot(r,-normalize(look));
    float dist=length(cross(look,r));
    float mask=(1.-smoothstep(.65*radius,1.15*radius+.0001,dist))*smoothstep(.2,.65,hit);
    vec3 metal=studio(r)*(.54+.46*ao);
    metal=mix(metal,vec3(.97,.16,.036)*(.32+.68*ao),mask*.96);
    metal+=f*vec3(.25,.26,.28);
    float dl=dot(N,normalize(vec3(-.58,.82,.74)));
    vec3 rubber=mix(vec3(.35,.035,.008),vec3(1.,.31,.035),smoothstep(-.66,.34,dl));
    rubber+=smoothstep(.10,.99,dl)*vec3(.09,.165,.06);
    rubber+=vec3(.17,.07,.025)*smoothstep(.25,1.,-N.y);
    rubber+=vec3(.98,.78,.56)*pow(max(0.,dot(r,normalize(vec3(-.56,.8,.3)))),16.)*.33;
    rubber+=vec3(.43,.27,.2)*strip(r,vec3(.23,1.,-.62),.04,.18)*smoothstep(.10,.64,r.z)*.6;
    rubber=mix(rubber,studio(r),.07+.34*f);
    vec3 c=mix(metal,rubber,orange);
    float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
    gl_FragColor=vec4(c+dither/195.,1.);
  }
`;function ve(l,o,p){const s=l.getContext("webgl2",{alpha:!0,antialias:!0});if(!s)return;const a=new U({canvas:l,context:s,antialias:!0,alpha:!0});a.setClearColor(0,0);const R=new ee,m=new te(-3,3,2.5,-2.5,.01,30);m.position.z=9;const W=new _,I=e=>new ie({vertexShader:le,fragmentShader:me,uniforms:{orange:{value:e},light:{value:1},center:{value:W},radius:{value:.75}}}),h=I(0),n=I(1),j=new D(new J(0),156,.47,48,!0),B=new D(new J(1),176,.36,44,!0),T=new oe(1.39,.168,32,144),G=new re(1,64,40),k=new M,f=new M,x=[new M,new M,new M];R.add(f),f.add(k),k.add(...x),x[0].add(new z(j,h));for(let e=0;e<6;e++){const t=new z(T,e===2?n:h);t.rotation.y=(e-2.5)*.33,t.rotation.x=.4,x[1].add(t)}x[2].add(new z(B,n));const u=new z(G,n);f.add(u);const K=Array.from({length:180},(e,t)=>new _(2.68*Math.cos(t*O/180),2.68*Math.sin(t*O/180),0)),i=new se(new ae().setFromPoints(K),new ne({transparent:!0,opacity:.38}));i.rotation.order="ZXY",i.rotation.x=1.25,i.rotation.z=.38,f.add(i);const Q=[.19,.114,.27].map((e,t)=>{const r=new z(G,t===1?n:h);return r.scale.setScalar(e),i.add(r),r});let v=0,w=0,L=performance.now(),q=!0,d=-1,g=0,P=0,V=0,b=0,S=0,A=0,C=0;const X=new ResizeObserver(()=>{const e=l.clientWidth,t=l.clientHeight;if(!e||!t)return;const r=Math.max(2.23,3.05*t/e);m.top=r,m.bottom=-r,m.left=-r*e/t,m.right=r*e/t,m.updateProjectionMatrix(),a.setPixelRatio(Math.min(window.devicePixelRatio,1.7)),a.setSize(e,t,!1)});X.observe(l);const E=e=>{if(w=0,!q||document.hidden)return;if(e-L<1e3/60-1){w=requestAnimationFrame(E);return}const t=Math.min(.034,(e-L)*.001);L=e,p||(v+=t),d!==o.shape&&(d=o.shape,g=p?1:.82,P=0,x.forEach((c,y)=>c.visible=y===d),u.material=d===2?h:n),V!==o.hit&&(V=o.hit,C=p?0:7);const r=1-Math.exp(-t*10);b+=(o.x*(o.held?1.12:.17)-b)*r,S+=(o.y*(o.held?1.04:.15)-S)*r;const Z=o.held?1:0;C+=((Z-A)*167-C*10)*t,A+=C*t,P+=((1-g)*140-P*13)*t,g+=P*t;const N=p?Z:A;f.scale.set(g*(1+.1*N),g*(1-.22*N),g),f.position.set(b*.28,Math.sin(v*1.1)*.056-S*.26,0),k.rotation.set(-.43+.1*Math.sin(v*.48)+S,.32+b+.11*Math.sin(v*.65),-.3+v*.095+b*.6),d===1&&(k.rotation.z+=.85);const H=d===1?.86:.755;u.scale.setScalar(H+.05*N),u.position.set(.075+.07*Math.sin(v*.78),-.03,.15),u.getWorldPosition(W);for(const c of[h,n])c.uniforms.light.value=o.light?1:0,c.uniforms.radius.value=c===u.material?0:H;i.material.color.set(o.light?7172471:15133680),Q.forEach((c,y)=>{const $=[2.93,3.77,.35][y]+.14*Math.sin(v*.77+y*2);c.position.set(2.68*Math.cos($),2.68*Math.sin($),0),c.material=y===1||y===2&&d===2?n:h}),a.render(R,m),w=requestAnimationFrame(E)},F=()=>{!w&&q&&!document.hidden&&(w=requestAnimationFrame(E))},Y=new IntersectionObserver(([e])=>{q=e.isIntersecting,F()});return Y.observe(l),document.addEventListener("visibilitychange",F),F(),()=>{document.removeEventListener("visibilitychange",F),cancelAnimationFrame(w),Y.disconnect(),X.disconnect(),[G,T,B,j,h,n,i.geometry,i.material].forEach(e=>e.dispose()),a.dispose()}}export{ve as mount};
