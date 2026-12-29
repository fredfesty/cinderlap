// Terrain, road, barriers, bridges and water. One mesh, one shader; the road is painted per pixel from its own coordinates.
import { TRI_FN } from './shaders.js';
export const GROUND_VS = `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 aB;uniform mat4 uVP,uVPn,uPVP;out vec3 vP,vN;out vec4 vA,vB,vC,vQ;
void main(){vP=aP;vN=aN;vA=aA;vB=aB;gl_Position=uVP*vec4(aP,1.);vC=uVPn*vec4(aP,1.);vQ=uPVP*vec4(aP,1.);}`;
export const GSHADOW_VS = `layout(location=0) in vec3 aP;uniform mat4 uVP;void main(){gl_Position=uVP*vec4(aP,1.);}`;
export const GSHADOW_FS = `void main(){}`;
export const SKID_VS = `layout(location=0) in vec4 aA;uniform vec4 uBx;out float vK;flat out float vC;out vec2 vQ;layout(location=1) in vec2 aB;void main(){vec2 p=(aA.xy-uBx.xy)*uBx.zw*2.-1.;vK=aA.z;vC=aA.w;vQ=aB;gl_Position=vec4(p,0.,1.);}`;
export const SKID_FS = `in float vK;flat in float vC;in vec2 vQ;out vec4 o;void main(){float e=vC<1.5?smoothstep(1.,.55,abs(vQ.x)):smoothstep(1.,.2,length(vQ));float k=vK*e;o=vC<.5?vec4(k,0.,0.,0.):vC<1.5?vec4(0.,k,0.,0.):vec4(k,k,0.,0.);}`;
export const GROUND_FS = `${TRI_FN}
in vec3 vP,vN;in vec4 vA,vB,vC,vQ;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec3 o2;layout(location=3) out vec2 o3;
uniform sampler2DArray uDet;uniform sampler2D uNoise,uSkid;uniform float uTime,uLap,uWet,uNight;uniform vec4 uBx;uniform vec3 uC[10];uniform vec4 uPt[14];uniform float uPk[14];uniform int uTheme,uNp;uniform vec3 uCam;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float N1(vec2 p){return texture(uNoise,p).x;}

#ifdef LITE
// The kinds of ground are told apart with ifs. A texture that picks its own sharpness would make the card run all of them, so the sharpness is worked out once.
float gL;
#define TN(p,k) textureLod(uNoise,p,max(0.,gL+log2(k)))
#define TS(s,p) textureLod(s,p,0.)
#define SKIP if(abs(e.x)>1.7)continue;
vec4 trk(sampler2DArray D,vec3 p,float k,vec3 b,float l,out vec3 dn){int i=b.x>b.y&&b.x>b.z?0:b.y>b.z?1:2;vec4 t=textureLod(D,vec3(i==0?p.yz:i==1?p.zx:p.xy,l),max(0.,gL+log2(k)));vec2 a=t.xy*2.-1.;dn=i==0?vec3(0.,a):i==1?vec3(a.y,0.,a.x):vec3(a,0.);return t;}
#else
#define TN(p,k) texture(uNoise,p)
#define TS(s,p) texture(s,p)
#define SKIP
#define trk(D,p,k,b,l,d) tri(D,p,b,l,d)
#endif
void main(){
#ifdef LITE
 gL=log2(512.*sqrt(length(dFdx(vP))*length(dFdy(vP)))+1e-6);
#endif

 int K=int(vA.w+.5);vec3 n0=normalize(vN),n=n0,b=pow(abs(n0),vec3(4.));b/=b.x+b.y+b.z;vec3 c=vec3(.3),em=vec3(0.),d1;float r=.8,m=0.,ao=1.,cav=.5,org=0.;vec3 P=vP;
 vec4 big=texture(uNoise,P.xy*.013),mid=texture(uNoise,P.xy*.061+.3),fin=texture(uNoise,P.xy*.31);
 if(K==0){ // open ground
  float slope=1.-n0.z,edge=vA.y;float rk=smoothstep(.16,.36,slope+(mid.x-.5)*.18);vec4 t;vec3 gd;
  vec4 g=trk(uDet,P*.23,.23,b,uTheme==1||uTheme==4?5.:uTheme==3?6.:4.,gd);vec3 rd;vec4 q=trk(uDet,P*vec3(.11,.11,.15),.11,b,3.,rd);
  vec3 ga=mix(uC[0],uC[1],smoothstep(.38,.62,big.x*.6+mid.y*.4));ga*=.62+.62*g.z;ga*=.80+.4*fin.x;
  vec3 rc=uC[2];if(uTheme==1){float st=TN(vec2(P.z*.11+.03*mid.x,P.x*.002+P.y*.0015),.05).x;rc=mix(uC[2],uC[2]*vec3(1.5,1.25,1.05),smoothstep(.40,.62,st));rc*=.80+.35*smoothstep(.3,.7,TN(vec2(P.z*.46,.3+mid.y*.02),.05).x);}
  rc*=.55+.85*q.z;c=mix(ga,rc,rk);d1=mix(gd*(uTheme==2?.35:.9),rd*1.1,rk);r=mix(.88,.72,rk);cav=mix(g.z,q.z,rk);
  if(uTheme==2){float s=smoothstep(.52,.30,slope+(mid.x-.5)*.25);c=mix(rc,vec3(.70,.78,.90)*(.86+.2*g.z),s);r=mix(r,.55,s);d1*=mix(1.,.4,s);em+=vec3(.9,.95,1.)*step(.993,hash(floor(P.xy*9.)))*s*.05;}
  if(uTheme==3){vec2 q2=P.xy*.5,f=abs(fract(q2)-.5);float jn=smoothstep(.485,.47,max(f.x,f.y));c=mix(uC[0],uC[1],hash(floor(q2)))*(.6+.6*g.z)*mix(.45,1.,jn);r=.45;d1*=.4;}
  if(uTheme==4){float cr=TN(P.xy*.045+mid.xy*.05,.045).z;float h=smoothstep(.70,.86,cr)*smoothstep(3.5,-1.5,P.z)*smoothstep(1.5,5.,edge);em+=vec3(1.,.20,.03)*h*2.4*(.7+.3*sin(uTime*1.3+mid.x*20.));c*=1.-.7*h;}
  if(uTheme==0){float sand=smoothstep(-.4,-1.7,P.z+(mid.x-.5));c=mix(c,vec3(.36,.29,.18)*(.7+.5*g.z),sand*(1.-rk*.5));r=mix(r,.7,sand);}
  if(uTheme==1){float bed=smoothstep(-.6,-2.,P.z);c=mix(c,c*vec3(.75,.7,.65),bed);}
 }else if(K==1){ // road and run-off
  float s=vA.x,o=vA.y,w=vA.z,a=abs(o),cu=vB.y;vec3 td;vec4 t=trk(uDet,P*.42,.42,b,6.,td);vec3 bd;vec4 bt=trk(uDet,P*.12,.12,b,5.,bd);float ew=(mid.x-.5)*.9+(fin.x-.5)*.5;
  float kerb=smoothstep(.016,.024,abs(cu)),rough=uTheme==2||uTheme==1?1.:0.;float out_=smoothstep(w+(rough>.5?-.25:.55)+ew*rough,w+(rough>.5?.45:.62)+ew*rough,a);
  vec3 rc=uC[3]*(.62+.60*t.z)*(.82+.36*bt.z)*(.86+.28*big.y);r=.82-.12*bt.w;d1=td*.55+bd*.15;
  float pk=smoothstep(.60,.64,TN(P.xy*.017+.61,.017).x);rc*=mix(1.,.80,pk); // old repairs
  float crk=smoothstep(.93,.985,TN(P.xy*.055+fin.xy*.012,.055).z);rc*=1.-.55*crk*(1.-rough*.6);
  float rub=exp(-pow((o-vB.x)/2.1,2.));rc*=1.-(uTheme==2?.16:.34)*rub*(.75+.5*mid.y);r-=.08*rub;
  float wear=smoothstep(.25,.6,mid.y*.6+fin.x*.5);float ln=smoothstep(.13,.07,abs(a-(w-.38)))*wear;if(uTheme==3){ln=max(ln,smoothstep(.10,.05,abs(a-.0))*step(.45,fract(s*.125))*wear);}rc=mix(rc,uC[4],ln*(rough>.5?.35:.8));
  // planks on the quays, tramlines and joints elsewhere
  vec3 off_=mix(uC[0],uC[1],mid.x)*(.6+.6*bt.z);if(uTheme==3){vec2 q2=vec2(s,o)*.8,f=abs(fract(q2)-.5);off_*=mix(.55,1.,smoothstep(.49,.46,max(f.x,f.y)));}
  c=mix(rc,off_,out_);r=mix(r,.88,out_);
  float kb=kerb*smoothstep(w-.12,w-.04,a)*smoothstep(w+.86,w+.78,a)*(1.-rough*.0);if(kb>0.){float st=step(.5,fract(s*.42));vec3 kc=mix(uC[5],uC[6],st)*(.75+.35*fin.x)*(.7+.3*t.z);c=mix(c,kc,kb);r=mix(r,.45,kb);d1*=1.-.5*kb;n=normalize(n+vec3(0.,0.,0.)+kb*.0);float bump=sin(s*7.9)*.12;d1.xy+=kb*bump;}
  // start line and grid
  float sl=s>uLap*.5?s-uLap:s;if(abs(sl)<1.7&&a<w){vec2 q=floor(vec2(sl/.85,o/.85));c=mix(vec3(.02),vec3(.82),mod(q.x+q.y,2.))*(.7+.4*t.z);r=.5;}
  if(sl<-3.&&sl>-36.&&a<w){float g=mod(-sl-5.,7.2);float sd=o>0.?0.:3.6;g=mod(-sl-5.2-sd+7.2,7.2);float bx=(smoothstep(.10,.04,abs(g))*smoothstep(1.35,1.25,abs(a-w*.42)));c=mix(c,uC[4],bx*.85);}
  // painted and spilled things
  float bo=0.;for(int i=0;i<uNp;i++){vec4 q=uPt[i];float ds=s-q.x;if(ds<-uLap*.5)ds+=uLap;if(ds>uLap*.5)ds-=uLap;float k=uPk[i];vec2 e=vec2((ds-q.y*.5)/(q.y*.5+.6),(o-q.z)/(q.w+.3));SKIP
   if(k<.5){if(abs(e.x)<1.&&abs(o-q.z)<q.w){float ch=fract(ds*.36-abs(o-q.z)*.30-uTime*2.2);float g=smoothstep(.0,.06,ch)*smoothstep(.52,.42,ch);float ed=smoothstep(q.w,q.w-.12,abs(o-q.z))*(1.-smoothstep(q.w-.25,q.w-.35,abs(o-q.z)));c=mix(c,vec3(.03,.035,.04),.9);r=.35;em+=(vec3(1.,.55,.06)*g*2.6+vec3(1.,.35,.03)*ed*1.6);}}
   else{float l=length(e)+ (mid.x-.5)*.55+(fin.x-.5)*.22;float f=smoothstep(1.,.86,l);if(f>0.){
     if(k<1.5){c=mix(c,vec3(.42,.62,.74)*(.75+.35*mid.y),f*.92);r=mix(r,.10,f);d1*=1.-.85*f;float cc=smoothstep(.86,.97,TN(P.xy*.07+.2,.07).z);c+=vec3(.25,.3,.32)*cc*f;}
     else if(k<2.5){c*=mix(1.,.38,f);r=mix(r,.04,f);d1*=1.-.93*f;}
     else if(k<3.5){c=mix(c,vec3(.010,.009,.012),f*.94);r=mix(r,.10,f);d1*=1.-.8*f;float fl=.5+.5*sin(mid.x*22.+fin.x*6.);c+=f*vec3(.05,.02,.06)*fl*smoothstep(.4,.9,l);}
     else{c=mix(c,uC[1]*1.1*(.5+.8*bt.z),f*.8);r=mix(r,.92,f);}}}}
  vec2 sk=TS(uSkid,(P.xy-uBx.xy)*uBx.zw).xy;float sm=vB.z>.5?sk.y:sk.x;c=mix(c,uTheme==2?c*vec3(.55,.62,.70):vec3(.012),sm*.78);r=mix(r,.62,sm*.5);
  if(uWet>0.){float pd=smoothstep(.50,.64,TN(P.xy*.035,.035).x*.75+mid.y*.3-out_*.05);float we=uWet*mix(.45,1.,pd);c*=mix(1.,.55,we);r=mix(r,mix(.34,.055,pd),uWet);d1*=1.-.9*pd*uWet;vec2 rp=P.xy*1.4,ri=floor(rp);float h=hash(ri),ph=fract(uTime*1.6+h);float l=length(fract(rp)-.5-(vec2(h,hash(ri+7.))-.5)*.4);d1.xy+=normalize(fract(rp)-.5+1e-4)*sin((l-ph*.5)*50.)*smoothstep(.06,.0,abs(l-ph*.45))*(1.-ph)*.5*uWet;}
  if(uTheme==2){float dr=smoothstep(.45,.75,mid.x*.6+fin.x*.4+smoothstep(w*.55,w,a)*.35);c=mix(c,vec3(.72,.80,.90),dr*.75*(1.-sm*.6));}
  cav=t.z;ao=mix(1.,.82,smoothstep(w+vB.w-1.2,w+vB.w,a));
 }else if(K==2){ // barriers: x along, y up the inside, over the top, down the outside
  float s=vA.x,h=vA.y,cu=vB.y*vB.x;vec4 t=trk(uDet,P*.5,.5,b,uTheme==1?5.:uTheme==4?1.:5.,d1);d1*=.5;float blk=floor(s/3.),jo=smoothstep(.06,.02,abs(fract(s/3.)-.5)*0.+min(fract(s/3.),1.-fract(s/3.)));
  vec3 a1=uC[7],a2=uC[8];c=mix(a1,a2,step(.5,fract(blk*.5)));if(h>1.&&h<2.)c=mix(c,uC[9],.75);c*=(.6+.6*t.z)*(.82+.3*fin.x);c*=1.-.6*jo;r=.55;
  if(cu>.026&&h<1.){float ch=fract(s*.36*sign(vB.x)*-1.+abs(h-.5)*.9);float g=step(.5,ch);c=mix(vec3(.05),vec3(.95,.72,.10),g)*(.8+.25*fin.x);em+=vec3(1.,.62,.08)*g*(uNight*.9+.05);r=.4;}
  float gr=smoothstep(.45,.0,h)*.55;c*=1.-gr;ao=mix(.55,1.,smoothstep(0.,.6,h));m=uTheme==4?.6:0.;if(uTheme==2&&h>.85&&h<2.1){c=mix(c,vec3(.75,.82,.92),.85);r=.6;}
 }else if(K==3){ // bridge and gantry steel
  vec4 t=trk(uDet,P*.35,.35,b,uTheme==0||uTheme==4?0.:5.,d1);c=uC[2]*mix(.6,1.1,t.z)*(uTheme==3?1.4:1.);if(uTheme==0||uTheme==4){c=mix(vec3(.30,.10,.06),vec3(.20,.22,.24),smoothstep(.4,.6,mid.x))*(.5+.7*t.z);m=.7;}r=.55;cav=t.z;ao=.85;
 }else{ // water, ice or lava. A.y: depth
  float dep=vA.y;if(uTheme==4){vec2 q=P.xy*.030;float tt=uTime*.018;vec2 w=vec2(TN(q*.5+tt,.5).x,TN(q*.5-tt+.4,.5).y)-.5;float nn=TN(q+w*.55+vec2(tt,0.),.05).x,n2=TN(q*2.7-w*.8-vec2(0.,tt*1.6),2.7).z;float h=smoothstep(.36,.72,nn*.62+n2*.42);h=max(h,smoothstep(1.1,.2,dep)*.8);em=mix(vec3(.10,.012,.002),vec3(1.,.24,.025)*2.1+vec3(.9,.5,.12)*pow(h,6.)*1.6,pow(h,1.7));c=vec3(.015);r=mix(.8,.35,h);d1=vec3((TN(q+w*.55+vec2(tt+.01,0.),.05).x-nn)*4.,(TN(q+w*.55+vec2(tt,.01),.05).x-nn)*4.,0.);n=vec3(0,0,1);}
  else{vec2 q=P.xy*.05;vec2 a1=TN(q+uTime*vec2(.012,.009),.05).xy,a2=TN(q*2.3-uTime*vec2(.017,.006),2.3).yx;float e=.006;float h0=TN(q*1.3+uTime*.011,1.3).x+.5*TN(q*3.1-uTime*.02,3.1).x,hx=TN((q+vec2(e,0.))*1.3+uTime*.011,.05).x+.5*TN((q+vec2(e,0.))*3.1-uTime*.02,.05).x,hy=TN((q+vec2(0.,e))*1.3+uTime*.011,.05).x+.5*TN((q+vec2(0.,e))*3.1-uTime*.02,.05).x;d1=vec3((h0-hx),(h0-hy),0.)*7.;n=vec3(0,0,1);
   float dk=1.-exp(-max(dep,0.)*.55);c=mix(uC[8]*1.6,uC[9],dk);c*=.8+.4*a1.x;r=.09;float fo=smoothstep(.85,.0,dep+.35*sin(uTime*1.1+a1.x*14.)-.2)*smoothstep(.35,.6,a2.x+a1.y*.4);fo=max(fo,smoothstep(.72,.80,h0*.62+.05*sin(uTime+P.x*.2))*.35);c=mix(c,vec3(.75,.84,.86),fo*.85);r=mix(r,.7,fo);if(uTheme==2){float ic=smoothstep(.46,.52,TN(P.xy*.028,.028).x);c=mix(c,vec3(.55,.70,.80),ic);r=mix(r,.28,ic);d1*=1.-.8*ic;}}
 }
 vec3 N=normalize(n+d1);ao*=mix(1.,smoothstep(0.,.5,cav),.5);
 o0=vec4(sqrt(clamp(c,0.,1.)),m);o1=vec4(octE(N),clamp(r,.045,1.),clamp(ao,0.,.999)+org);o2=em;o3=(vC.xy/vC.w-vQ.xy/vQ.w)*.5;}`;
