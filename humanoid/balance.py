from numpy import *
k=(array([*b"EhPz$xyLlz|{f+%TD`eN[,?Av-4_5|HKKIwQb_@>_4JxJ@550&VMNvC|)ZNXN&*O{`F*nRSC6ns:+nZ%s]%HCZ/5KDQ#BJS2Yni`~T=WlOi&XG)G=aBbngN>ODMCF_B-7D5pAM[Q6>]%5Wrr[}-Jn:CyJ]WWvf7MIqQu|K8Y<0UK~wZj(*8Kw$F-pLWUny.}>bDi&1*&>)5(C8&B?dm`aTOgI3@+cYx2w)n\\u[2ynN5f{_m<No1u]PGPfX:3T?=Bxk*8}K3YzAoS,tXdxXYxM^BR_.DR.cI>M:X>cQvR$EsxKp<QWeqtW*|2:KFZshJ\\0R_lW^(Ry,E6/)ISI.'QcSZgXNp|neD[vWTumH:sh$WSP0QwDC?fZR12N#`dKI4)IlrP`&^+%*k*E4>;?@[ihIQ{I<R]O$L%OU=t>MQ$HGN.?[VpG^+O{u?<K:9->6,kAzB-PO1[K<w"])-35).reshape(-1,3)@[8464,92,1]
g=(k[:,None]//[870,1]%870-433).reshape(17,-1)/2**((array([*b'D<FO`S_f8KeSmVyYw}9GGGMahqkQnSoOoUv}']).reshape(2,-1).repeat([8,9],0)-32)/6)
i=c_[8:16,31:39].reshape(2,8)
class Policy:
 def reset(s):0
 def step(s,x):
  r,l=x[i]
  a=g[:8]@[*x[[0,1,3,6,22,24,26,29]],1,*(r+l),x[273]]
  b=g[8:]@[*x[[2,4,5,7,23,25,27,28,30]],*(r-l),x[274]]
  r,l=a[1:]+b[2:],a[1:]-b[2:]
  l[4:6]*=-1
  return (array([a[0],*b[:2],*r[:4],*l[:4],*r[4:],*l[4:]]).clip(-1,1)*.4).astype('f')
