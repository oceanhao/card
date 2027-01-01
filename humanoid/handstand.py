from numpy import*
v=0
for c in rb'''"uc)j;WY'^9~a9~9Cvp9WgGuHIkZ^/*Hd}w_ 1Ckt|UawdU&]V`34bpPEWDb\!.zx"N-UZ,Z<PTV ?lH~_6 bk{K:AEeuFb!gQ${d7H _I}9x~=~)]Q+iOqjV^#%FGnItH+&1iT9@0zk+Ks)'865j+E<:SdrJ/T=t?@RUBY^Rr[e5+%dn7`E@n+$yEy]OR[z#yz}6L*z<nxpM%.HyO4.b6Csjd$Z&aInvH`G,6FkPY(h@!i 2)v9}ILs'7-]SaiO4TMFlJKrcU'lH}O19LF?I^S`j=T/YpmEVae!H=VFoag)3QS'e$\ibBJ;w5b[A/i_"7)qFkWH{!p"f`dl%(_g}h4[8FKlC=<"ctS Gxf42)&:d'JKNEWxGLf6J<&/IcLajpeh-Q"[w/xS/8;H#:#X:)jM+\H@809SJxd`WhAha2Qxp}NY;36y:::;3v2y!%BM.Ot$Vq\1#K91obm%6/%]|(U?+&"s5#p9u@qv-`J0bFD-J9?O>S|:,TNw~6y*y3?q\N0B-q-{Djw{to[aVSRg5$U^oT9!%K(i.3acrFIB<S`,;^!3Cga=4?Bt4DFJ$d+F)Dme4=I`VU6}z{}a)WY()%=;{^"c~Hfe#7^MpHoII1ck}5JhxNuI#SS~A+%[#^+ S&`RmN8^h*qG\<D+"lh#C&flS=4`rhNr49''':v=v*95+c-32
e,o,q,k=[array([v%b+0*(v:=v//b)for _ in[0]*n])for n,b in[(41,37),(17,263),(289,54),(697,11)]]
k=(k.reshape(17,41)-5)*2**((e-27)/4);o=(o-191)*.15;q=(q.reshape(17,17)-26)/22.9
class Policy:
 def reset(s):s.i=0
 def step(s,x):s.i+=1;return clip(k@x[:41]+o+q[s.i%17],-.4,.4)
