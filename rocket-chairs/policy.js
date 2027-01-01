export default([x,y,z,w,a,b,c],[i,j,r,l,m,t],p,o,k=-1)=>{
let{min:L,max:M,hypot:H}=Math,C=(x,b=6.96)=>M(-b,L(x,b)),d=1/0
if(k<0||o[k]){k=-2;p.map(([X,Y,Z],e)=>{let f=H(X-x-.14*i-.46*(b*w+a*c),Y-y-.14*j-.46*(b*c-a*w))-.103*Z
if(!o[e]&&f<d)k=e,d=f})}
let[X,Y,Z]=p[k]||[x,y],s=H(X-=x,Y-=y),h=k<0?11.6:Z+1.109+L(5.88,.07*s*s+.8*s-.009*(i*i+j*j)),q=M(.86,s/2.65),u=(X+.04*Y)/q,v=(Y-.04*X)/q,U=.42*i+.3*u,V=.42*j+.3*v
p.map(([X,Y,Z],e)=>{if(e!=k){
let A=x-X,B=y-Y,f=Z+2.45+3.23*o[e]-14*M(0,L(H(A+.36*U,B+.36*V),H(A+U,B+V))-1.9),g=L(1.3,.4*M(0,f-z-.58))
h=M(h,f);u+=g*(A+.35*B);v+=g*(B-.35*A)}})
let F=(9.81+4.35*(C((L(12.15,h)-z)*1.81,4.5)-r))/M(.5,1-2*(a*a+b*b)),G=10.94/M(1,H(u-=i,v-=j)/1.621),A=G*(u*w+v*c)-91.2*b,B=G*(v*w-u*c)+91.2*a,E=w*w+c*c
return[k,M(0,L(22,F)),C((A*c-B*w)/E-6.93*l),C((A*w+B*c)/E-6.93*m),C(-.324*t,.72)]}
