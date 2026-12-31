from numpy import *
k=(array([*b'FW?mWOltNngYf;%8DoSblYyBo{^hyh.@QWd2>@a/\'w1),K>EK6^W)lS<nQem=[C@p5J<;c5b?P^UPLQbZ/9$Cc)a"ISFR3qA`VZ;,iVyWJ%x@og\\0;J;d-3c.SXIgV@\\BOHTQQ"Av9HGQE2-d0i>O<M@tW`uJldBhM>1fM.EB72S/prR.J6xl+2?HT:JaAL%FQc>AiQDwhfKM?*\'fcjz0.QosB@gjwXqe9]nNw-s"[)[y.J@P8SPqbn?X5B\'lRKKg:V\\6T9iPLB?i#^UvK_#JDyq-?=!c@AI46iNL5Y,gUjzA<tMSOT>\'Mx4Cd:6>yE>:H(uUEs^EwglQ\\*VK#dMq-Ox?j-%FMoS(<Yz([ydG&1HZhHi:U5rb;=FD\\K5i[K{L1pGsQuH/,C"8/^]^Y=N2KKBLOPJO5:oq93>8n$mN/\\o9HPKI8='])-33).reshape(-1,3)@[8281,91,1]
g=(k[:,None]//[867,1]%867-433).flat[:-1].reshape(17,-1)/2**((array([*b'D<DP]T_f8KTSZktst8IHEI_fqjRUNVkllu']).reshape(2,-1)[(arange(17)>7)*1]-32)/6)
class Policy:
 def reset(s):pass
 def step(s,x):
  r,l,h,j=x[8:12],x[12:16],x[31:35],x[35:39]
  a=g[:8]@[*x[[0,1,3,6,22,24,26,29]],1,*(r+l),*(h+j)]
  b=g[8:]@[*x[[2,4,5,7,23,25,27,28,30]],*(r-l),*(h-j)]
  r,l=a[1:]+b[2:],a[1:]-b[2:]
  l[4:6]*=-1
  return (array([a[0],*b[:2],*r[:4],*l[:4],*r[4:],*l[4:]]).clip(-1,1)*.4).astype('f')
