from math import*
import numpy as K
I,S,C,T,H,Q,M,N,A,G,L,U=pi,sin,cos,atan2,hypot,floor,min,max,abs,range,len,sum;a=21.3712;b=1,0,0,0,1,0,0,0,1;c=lambda x,p,q:N(p,M(x,q));d=lambda x:c(x,0,1);e=lambda x,p,q:c(Q(x+.5),p,q);f=lambda p:T(S(p),C(p))
def g(g,P,E,a6,Q,o):
 b=lambda r,u:g[r+c(u,0,95)];q=lambda p:e(p[0],0,95);R=lambda r,u,w:(b(r,u-w)+g[r+u]+b(r,u+w))/3;S=lambda r,u,w:N(E[r+c(u-w,0,95)],E[r+u],E[r+c(u+w,0,95)]);t=lambda r,u:A(g[r+u+1]-g[r+u-1])if 0<u<95 else 0;T=lambda p:p and 1<=p[0]<=94 and 0<=p[1]<=71;F,H,x,y,B,U=[0]*6,[0,0],A(Q),.76604,-.64279,.86603;a7=(1.5,0,1,0,0,0,1,0,0,1,36,58,1,55),(0,-.8,0,-y,B,1,0,0,B,y,20,56,2,47),(0,.8,0,y,B,-1,0,0,-B,y,20,56,2,47),(-2.2,0,-U,0,-.5,0,-1,-.5,0,U,24,59,1,52)
 def ae(U,a4,V,W):
  G=lambda p,h:J+e(p[1],0,71)*96 if p and 0<=p[1]<h else-1;X=V[2];K=a/X;y,n,a5,L=e(.18*K,1,4),e(.48*K,2,15),e(.95*K,4,24),e(.24*K,1,7);a7=lambda v,r,u:M(A(v-b(r,u-n)),A(v-b(r,u+n)));i,j,w,s,O,Y=q(a4),G(a4,72),q(V),G(V,72),G(U,I[13]),G(W,72);Z,a8,z=q(U)if U else 0,q(W)if W else 0,A(m);a9=.25 if z>1.65 and(i-n<0 or i+n>95)else 1;_,B,C=M(b(j,i-y),g[j+i],b(j,i+y)),b(j,i-n),b(j,i+n);aa=d(1-2.2*(N(A(b(O,Z-n)),A(b(O,Z+n)),A(g[M(J+6816,O+192)+Z]))if O>=0 else N(A(B),A(C))));a0=.5*(aa+d(1-1.8*M(A(B),A(C))))*(.25+.75*d(1-1.4*M(A(b(j,i-a5)),A(b(j,i+a5)))))*a9;T=N(0,M(N(B,C),0)-_)*c(1-.6*A(M(B,C)),.3,1);ab=R(s,w,y);ac=a7(ab,s,w);ad=a7(R(Y,a8,N(1,y>>1)),Y,a8)if Y>=0 else 0;ae=N(M(t(s,w-L),t(s,w+L)),M(t(j,i-L),t(j,i+L)));a1=ac+.75*ae;af=(.55*N(0,M(B,C)-_)+.45*T)*(.25+a1+.9*ad+.4*A(ab-_))*a0;ag=af+.6*ae*(.2+ac+.8*ad+.5*T)*aa*a9;ah=N(S(j,i,y),S(s,w,y))*(.25+T+a1)*a0;D=N(0,N(A(g[j+i]-P[j+i]),A(g[s+w]-P[s+w]))-.035)*(.35+T+a1)*(.3+.7*a0)if a6 else 0;a2,a3=ag+.8*ah,A(m-Q*c(f,-4,4)*.18)
  def E(a,b):F[a]=N(F[a],b)
  if-10<=f<=.8 and a3<=1.44+1.2*x if o else 1.5<=f<=10 and a3<=1.79+1.2*x:E(0,af);E(1,ah);E(2,D)
  if-5<=f<=.6 and a3<=1.48+1.15*x if o else 1.2<=f<=4.5 and z<=1.88+1.15*x:E(3,a2)
  if l==3 and X<=8.5 and z<=2.4 if o else l==0 and 2.2<=f<=9 and z<=1.2:E(4,D if o else ag)
  if A(f)<=2.8 and z<=2.5:E(5,D)
  if X<=8.5 and z<=2.6 and a2+1.5*D>H[0]:H[:]=a2+1.5*D,[l,i/96-.04,(s-J)/6912-.03,.09,.18,1]
 for l in G(4):
  I=a7[l];V,W,X,Y,Z,_,a0,a1,a2,a3=I[:10];J=l*6912
  for a8 in G(*I[10:13]):
   K=(1-(a8+.5)/36)*1.68453;a4=Z+K*a3
   if a4>=-.025:continue
   C=-.58/a4
   if C<.3 or C>10.5:continue
   for a9 in G(2,94,2):
    a5=((a9+.5)/48-1)*2.24604;f,m=V+C*(X+a5*_+K*a1),W+C*(Y+a5*a0+K*a2)
    if f<-11.5 or f>11.2 or A(m)>3.6 or(-2.28<=f<=2.28 and A(m)<=.88):continue
    L,O=f-V,m-W;aa,ab,ac=L*X+O*Y,a*(L*_+O*a0),L*a1+O*a2;D=lambda z:(i:=(aa+(z-1.5)*Z))>.18 and(48+ab/i,36-a*(ac+(z-1.5)*a3)/i,i);n,j=D(.58),D(1.16)
    if T(n)and T(j)and .32<=j[2]<=10.2:ae(D(.08),n,j,D(1.6))
 return F,H[1]
def h(O,P):
 def i(c,d,e,f,a=0):
  b=[x for r in G(c,d+1)for x in O[r*96+e:r*96+f+1]]
  return U(x<-.3 if a>2 else A(x)if a>1 else-x if a else x for x in b)/L(b)if b else 0
 u=m=B=C=0;n=1.9
 while n<10:
  w=a/n;R,S=.88*w,c((11.5-n)/4,.35,1);o=lambda k:M(71,Q(36+k*w+.5));j,D,T,s=o(1.5),o(1.24),o(.84),o(.3);V,W,E=N(38,j-2),M(55,j+1),M(54,j+2);X=M(56,E+6);y=lambda a,b:i(D,j,a,b,1);l=-1.24
  while l<1.3:
   Y=48+l*w;h=lambda k,p=2,q=93:e(Y+k*R,p,q);f,g=h(-1),h(1)
   if g-f>=3:
    F=lambda a,b:i(V,W,h(a,0,95),h(b,0,95),2);t=N(1,(g-f+1)//3);H=N(0,M(y(f,f+t-1),y(f+t,g-t),y(g-t+1,g)));I,Z=i(s-1,s+1,h(-.72),h(.72)),i(T,D-1,f,g);J,_=d(1-2.5*i(E,X,f,g,2)),d(1-2.5*N(F(-2,-1.18),F(1.18,2)));K=c(1.195-.3*A(l),.7,1)*S;z=K*H*(.25+N(0,-I)+.6*N(0,Z-I))*(.25+.75*_)*(.3+.7*J);u=N(u,z)
    if A(l)<=.95:
     if z>B:B,C=z,[0,f/96,s/72,(g-f)/96,(j-s)/72,1]
     m=N(m,K*H*(.3+.7*J))
   l+=.31
  n*=1.175
 return -3.36+6.59*u+3.98*m+19.31*i(39,51,40,55,3)-339.72*N(0,P-.28),m,C
def i(k,l=0):
 h=H(*k)
 if h<=7 or h>=12:return[*b]
 a,i,j=[v/h for v in k];e=H(i,j);f,g,c,d=i/e,j/e,C(l),S(l)
 return[c*e,-c*a*f-d*g,-c*a*g+d*f,d*e,-d*a*f+c*g,-d*a*g-c*f,a,i,j]
def j(h,m,n,o,p,z):
 q=f(m-h[0]);d=h[2]=1 if q<0 else-1;r=-q*d-I/2;e,s=c(4.19-.03*n-.007*o+.058*r-.009*d,3.6,4.3),c(6.74-.005*n+.006*o-.82*r-.047*d,6.48,7);t,u=z*d,f((h[0]-m)*d);g=e-t;i,v,w,x,j=N(25,Q(g*12+.5)),c(C(u)/N(.3,S(u)),-.65,.65),s-p,s-e,[]
 def y(c,d,e,h,g):a=j[-1]if j else 0;b=H(c-a[0],d-a[1])if a else 0;j.append([c,d,e,h,a[4]+b if a else 0,g if g!=9 else f(e-a[2])/b if b>.001 else 0])
 for b in G(i):a=b/(i-1);k=1-a;y(p+w*a*a*(3-2*a)+g*v*a*k*k,t+g*a,T(g,6*w*a*k+g*v*k*(1-3*a)),2*(b<i-1),9)
 for b in G(125):
  if b<84:l=I/2*(1-b/83);y(x+e*S(l),e*(1-C(l)),l,-1.5,1/e)
  else:y(x*(1-(b-83)/41),0,0,-1.2*(b<124),0)
 h[4]=i
 return j
def k(d,H,w,f):
 k,m,x,o=K.float64,K.float32,K.minimum,lambda a:a.ravel().tolist();p=m(k(H).reshape(-1,3).mean(1));I=K.sort(p[::13]);J=p.reshape(4,72,96);y=float(sorted((v for c,r in zip(G(4),(46,38,38,42))for v in J[c,r:r+9:2,20:76:4].flat))[181]);n=m((k(p)-y)/N(45,y-I[106])).reshape(288,96);z=n if d.f is None else d.f;q,t=k(n),k(z);B=A(q-t);e=B.copy();e[:,1:]=x(e[:,1:],A(q[:,1:]-t[:,:-1]));e[:,:-1]=x(e[:,:-1],A(q[:,:-1]-t[:,1:]));e=k(m(e));O=m((e-1.9*e.sum(1)[:,None]/96-.055).clip(0));C=(B>.035).sum()<968;d.f=n;D=o(n);P,Q=g(D,o(z),o(O),C,w,f);R,S,T=(-5.86,0,0)if f else h(D,A(w));u=((-5.67,1.68,2.92,0,.96,1.75,0,-.66),(-5.79,1.69,.61,0,1.79,0,0,0),(-3.1,.47,0,2.46,0,.66,.71,-1.1),(-3.75,.69,0,2.04,0,1.79,.71,0))[C*2+f];V=u[0]+U((P[i]*u[i+1]for i in G(6)))+u[7]*S
 def W(e,a,h):
  b,g=d.s,c(h,-5,5);e[:]=(e+[g])[-12:]
  if L(e)<2:b[a]=b[a+1]=g
  (b[a],b[a+1])=.55*b[a]+.45*g,.85*b[a+1]+.15*g
  return g,b[a],b[a+1],N(e[-3:]),N(e[-12 if f else-6:]),U(e[-4:])/M(L(e),4)
 j,l=W(d.k[2],10,V),W(d.k[3],12,R);E=1.38+.25*j[0]+.273*j[1]+.338*j[2]+.11*j[3]+.119*j[4]+.274*j[5]-.045*f-.061*l[2];F=-10 if f else-1.58+.162*(l[0]+l[1]+l[2]+l[3]);d.m=2 if F>0 and F>=E-.5 else+(E>.35);d.b=[X]if(X:=(0,Q,T)[d.m])else[]
def l(b,c,z):
 n,g,h,m,d,a=b.t,b.s,b.k,b.p,b.v,b.R
 if n<=30:
  if n>=25:h[1].append([*c])
  if n==30:b.R=i([U(q[f]for q in h[1])/6 for f in G(3)])
  return
 j,k,l=c[3]/30,c[4]/30,c[5]/30;e=H(j,k,l);o,p,y=1 if e<1e-7 else S(e)/e,.5 if e<1e-7 else(1-C(e))/(e*e),[]
 for r in 0,3,6:s,t,u=a[r],a[r+1],a[r+2];v,w,x=t*l-u*k,u*j-s*l,s*k-t*j;y+=[s+o*v+p*(w*l-x*k),t+o*w+p*(x*j-v*l),u+o*x+p*(v*k-w*j)]
 a=b.R=y;g[0]=T(a[3],a[0]);g[1]+=1
 for f in 0,1:d[f]+=(a[f*3]*c[0]+a[f*3+1]*c[1]+a[f*3+2]*c[2])/30
 if z[1]>.35 and A(H(*c[:3])-9.81)<.14 and e*e<5.556e-7and(H(*c[:2])<.85):h[0][:]=(h[0]+[[*c]])[-5:]
 else:h[0].clear()
 if L(h[0])>4:
  if g[1]>8:m[0]-=d[0]*g[1]/60;m[1]-=d[1]*g[1]/60
  d[0]=d[1]=g[1]=0;a=b.R=i([sorted(q[f]for q in h[0])[2]for f in G(3)],g[0])
 b.sp=d[0]*a[0]+d[1]*a[3];m[0]+=d[0]/30;m[1]+=d[1]/30
class P:
 def __init__(a,c):a.g,a.p,a.v,a.R=[*c],[0,0],[0,0],[*b];a.s,a.k=[0,0,1]+[0]*6+[2]+[0]*4,[[],[],[],[]];a.sp=a.m=a.h=a.P=0;a.t=a.u=-1;a.a,a.b,a.f=[0,1,0,False],[],None
 def step(b,Z,B,e=0):
  e=e or b.a;b.t+=1;l(b,Z,e);h,a,m,i,D=b.t,b.s,b.p,b.g,b.R;n=i[2]*I/180;E,F=C(n),S(n);J,K=m[0]-1.5*D[0]-i[0],m[1]-1.5*D[3]-i[1];r,O=1.5+J*E+K*F,K*E-J*F
  if B is not None:
   k(b,B,e[2],+e[3]);P,Q,R,T=i[0]-m[0],i[1]-m[1],C(a[0]),S(a[0]);U=P*R+Q*T
   if h==30:b.P=j(a,n,U,A(Q*R-P*T),r,O)
   if h>29 and not h%30:a[9],b.u=c(2.03-.75*e[3]+.019*U,1.15,2.25),h
  if h>=30:
   V,_,s,d,t=O*a[2],f((a[0]-n)*a[2]),A(b.sp),b.P,-1 if a[3]else 1;g=[0,1,0,t<0]
   if d and not b.h:
    o=L(d)-1 if a[3]else a[4]-1;p=a[5]=M(G(a[5],M(o+1,a[5]+60)),key=lambda j:H(d[j][0]-r,d[j][1]-V));u,v=0,1;W=d[o][4]-d[p][4]
    if W<.08 or(a[3]and o-p<2):
     if not a[3]:
      if s<.05:a[3],a[5],a[7],a[8]=1,a[4],0,0
     else:b.h=1
    else:
     q=d[p];w=q[2];a0=-S(w)*(r-q[0])+C(w)*(V-q[1]);X=d[M(o,p+2)][5]-t*(.58*a0+1.45*f(_-w));x,Y=A(X),M(A(q[3]),a[9],(1.6*W)**.5+.05);y=Y-s
     if Y<.05:a[7]=a[8]=0
     elif s<.02 and y>0:a[8]+=1;u,v=M(.15+.4*a[8]/30,.75),0
     else:a[8],a[7]=0,c(a[7]+y/30,-.4,.4);z=.07+.3*y+.35*a[7];u,v=(M(z,.75),0)if z>=0 else(0,M(1,-z*.8))
     g=[u,v,c((-1 if X*a[2]<0 else 1)*(2.86*x-1.56*x*x),-1,1),t<0]
   a[6]=g[2]=c(g[2],N(-.8,a[6]-.1),M(.8,a[6]+.1));b.a=[0,1,g[2],g[3]]if b.m else g
  return b.a
