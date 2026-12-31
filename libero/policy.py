import numpy as n,base64
from scipy.interpolate import CubicSpline
from scipy.spatial.transform import Rotation
R=Rotation.from_rotvec
z=int.from_bytes(base64.b85decode('xCGdFx;;hox0fImfI2tOWw?iR11fkB@G(8Y58C6zXDfu|GI*njgO#9HhhYB2Q&w!vxN5IxY1=l84ZY}`F#}yI@PVGFRqG(a^PiCHVdAR6_n2i`%l`85exUS!F8B=elvP-2fDT%a^9VmS=4@8Y&0oCBpe%qh*wYI1SaFgQjcAMo6jWAPF_cp&C+ZZ;P4|IJ7+`VZWV`6uWJ~?Romy5$+$d7?91MKYxjB2i3XZMG#|zQJN-F%TuF}V!T5sX^zd1fICW4&+3q!qtUgAG5of8U=m0a!28I=I0N*@I1+})<5ISzir(YdpB>m!IO!I@S1OM1d>I^~izGDB#)1u|L0v+m>h^*cP1A{l8TVkUS2Y3JmGp;o;+!5)Q4m!5e2$e^8fm_9~K#{9kxen)O*J)P`W)O$?;jKVTo?{UI*g1&fB4Zt<1p;UMiCucU-H9heFl1?L+M#WnBY(vrZp4Drg@(?w%bjK(OBK>c6%F{n>Glm1GQeoB;fMYtB!jOfCGJk4h6PBdhggfM%#FQJ%Y`ztz19Z^}!bSV86CRz4_lYfTHcG#mF$5+iH4;Pm%9HakFC2W#UtJ@UIwrS1m>-nkjpg3L1Dx-zYK1=GhQEeUtXiIRf!}elHWGuEv2MD&;J+b}f@Q*YoTiO1%+xo#DJk!iTgzda9B5^ng1WH^=9XfTs=NHTSom3(cmy|UW`3{@o*rdtbfL5jWf2tKF^9H*iAI8@<i)e*Pgd*)x#c02i(=&ZKtTm2{;0nB#9qOJ!5gTtZ1KNyc|OI=Y(R_qO;<eo*;k&t_rJRJC^X9h;ladJ$-Kt)=QqFPFhK@u9!W5N4%1`mW?ju_v})oj5GbYguP$bMg2ncL8S<>H<aWxs=<@9rG>rVQCFS0O_NOA7zs+zVI!Ew1heDVL1{a$0((`FRbYs-ZnPVY<$w-$;(rCW2cc!Il6o~4TjCX*_v2ovp$VeB)(Y)w#Z#gVv2Ci$^(?=ZWZ$GEVdbfe=TT^Wiz*Er^oTpO_&<>f!'),'big')
def f(i):global z;z,j=divmod(z,i);return j
E=[[f(320),128+f(153),f(15)+8,f(4)+8,f(7)-3,f(80)-31,f(69)-32,f(7)-3]for _ in range(20)]+[[]]
def C(I,k):
 if not k:
  y,x=n.where(I[161:280,65:141].max(2)<42)
  if not len(x):return 0
  v=y.min()-19;return [v*3,(49-x.mean())*2.1-v*.37]
 u,v,r,s,a,b,c,d=k
 q=n.arange(-r,r+1);x,y=u+q,v+q[:,None]
 def e(x,y,a,i,j):
  h=abs(a)-1;return(I[y+j,x+i,h]*1.-I[y-j,x-i,h])*n.sign(a)
 j,i=divmod((e(x,y,a,2,0)+e(x+b,y+c,d,0,2)).argmax(),2*r+1)
 z=(j-r)*s/(3.1+.009*(v-180))
 return [z,(r-i)*s/5+.0018*(u-180)*z]
S={k:[[f(527)-262,f(115)-86,f(131)-58,f(246)+2,f(32)-10]+([f(17)-9,f(12)-3,f(34)-16]if f(2)else[])for _ in range(f(10)+2)]for k in 'bbq,tab,sal,mil,ora,mid,ope,pus,rac,win,lef,boo,rig,mug,cho,clo,dra,top,woo,pots,pot,tur,betw,ketc,box i,stove a,sto,plate a,sauce a,tom,alp,bot,but,bas,cre,put,to the r,ram,nex,box'.split(',')}
class Policy:
 def reset(p):p.t=0
 def step(p,I,W,X,L):
  t=p.t
  if not t:
   p.g=g=[];a=n.r_[X[:3]*1000,0,0,0];l=0;P=[[l,*a]]
   for h,x,y,z,k,*r in next(b for w,b in S.items()if w in L):
    if k<0:g+=[h-4];k=~k
    b=n.array([x,y,z,*(r or [0]*3)])*[5.,5,5,10,10,10]
    if k:b[:2]+=C(I[::-1,::-1],E[k-1])
    if h<0:
     h*=-5
     if l:
      l+=max(12,round((h-a[2])/8))
      P+=[l,*a[:2],h,*a[3:]],
     l+=max(17,round(n.linalg.norm(b[:2]-a[:2])/8))
     P+=[l,*b[:2],h,*b[3:]],
     l+=max(11,round((h-b[2])/8))
     g+=[l-2];P+=[l,*b],;l+=8
    else:l=h
    P+=[l,*b],;a=b
   H=n.array(P);p.Y=CubicSpline(H[:,0],H[:,1:],bc_type='natural')(n.arange(l+1))
   p.R=R(p.Y[:,3:]*.01)*R([n.pi,0,0])
  m=len(p.Y)-1;p.t+=1
  u=(p.Y[min(m,t+3),:3]-X[:3]*1000)*.026
  v=(p.R[min(m,t+5)]*R(X[3:6]).inv()).as_rotvec()*1.6
  g=2*(sum(t>=k for k in p.g)%2)-1 if t<m-1 else -1
  return n.array([*u,*v,g],'f').clip(-1,1)
