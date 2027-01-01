export default(t,p,s,q,v,o=-1)=>{
let{sin:S,cos:C,hypot:H,acos:A,atan2:B,min:M,PI:P,sqrt:R,max:G}=Math,w=0,L=0
for(let [_,[r,h],[x,y,z],[a,b,c]=[x,y,z]]of p){
L=G(L,H(x,z)+r,H(a,c)+r)
a-=x;c-=z
let u=G(0,M(1,-(x*a+z*c)/(a*a+c*c||1))),d=R((r+11)**2-(x+u*a)**2-(z+u*c)**2)
if(h||d)w=G(w,Math.abs(y+u*(b-y))+(h||d-11))
}
o=o<0?0:M(1,(t-o)*6)
let k=M(1,t*5),u=G(0,L-58)*k,r=w+(t?25:29)+23*o,a=M(.46,8/w,.47-u*.013)*S(t*2.3)-u*.0065,l=r*S(a),j=r*C(a),y=10*k+4*S(t*3.3)-l*.68-u*.83,z=M(98+k*(-2+5*S(t*3))+u*.62,R(13924-(y+83-j)**2)+l,R(15625-(y+j)**2)-l),f=[.3*S(t*1.4),.14*S(t*1.8)]
for(let i of [0,1]){
let u=1-2*i,b=y+83*(1-i)-u*j,h=z-u*l,d=B(h,b),e=u*A(M(1,H(b,h)/(120+14*i)))
f.push(d+e,-2*e,a+i*P+(t?-q[2+4*i]-q[3+4*i]:e-d),u*k*(1-o)*(s+.25*(s-v.at(-2))))
}
for(let i of [0,1,2]){
let x=.5+.5*S(t*3-i)
f.push(.03+.21*x,.12+.43*x,.28+.53*x)
}
return f
}
