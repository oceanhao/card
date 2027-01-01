def step(q,v,p,o,k=-1):
 x,y,z,w,a,b,c=q
 i,j,r,l,m,t=v
 u=x+y*1j
 V=i+j*1j
 R=w+c*1j
 M=max
 L=min
 C=lambda x,b=6.96:M(-b,L(b,x))
 if k<0 or o[k]:
  U=u+.14*V+.46*(b-a*1j)*R
  k=L((i for i,f in enumerate(o)if not f),key=lambda i:abs(p[i][0]+1j*p[i][1]-U)-.103*p[i][2],default=-2)
 X,Y,H=p[k]if k>=0 else(x,y,0)
 d=X+1j*Y-u
 s=abs(d)
 h=H+1.109+L(5.88,.07*s*s+.8*s-.009*abs(V)**2)if k>=0 else 11.6
 D=d*(1-.04j)/M(.86,s/2.65)
 W=.42*V+.3*D
 for e,(X,Y,Z)in enumerate(p):
  if e!=k:
   g=u-X-Y*1j
   f=Z+2.45+3.23*o[e]-14*M(0,L(abs(g+.36*W),abs(g+W))-1.9)
   h=M(h,f)
   D+=g*(1-.35j)*L(1.3,.4*M(0,f-z-.58))
 h=L(12.15,h)-z
 F=(9.81+4.35*(C(h*1.81,4.5)-r))/M(.5,1-2*(a*a+b*b))
 D-=V
 T=(10.94*D*R.conjugate()/M(1,abs(D)/1.621)-91.2*(b-a*1j))/R-6.93*(m-1j*l)
 return k,M(0,L(22,F)),C(-T.imag),C(T.real),C(-.324*t,.72)
