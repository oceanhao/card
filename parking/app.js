import He from"./policy.js";function Go(e){let t=Math.imul(2166136261,e+9453)>>>0,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=(x,d,u)=>Math.round((x+(d-x)*o())/u)*u,r=1+Math.floor(3*o()),n=+s(-.9,1.35,.05).toFixed(2),i=+s(-.35,.35,.05).toFixed(2),l=s(-5,5,.5),f=+s(7,8.6,.1).toFixed(1),c=o()<.5?-1:1,h=[n+s(4.04,5.13,.01),s(7.81,8.64,.01),s(11.23,12.86,.01)].slice(0,r).map((x,d)=>{let u=(d===1?-c:c)*s(1.81,2.21,.01);return x.toFixed(2)+"_"+u.toFixed(2)}).join(";");return{seed:e,x:n,y:i,angle:l,gap:f,traffic:"free",walkers:0,points:h,bay:""}}function Re(e){let t=Math.floor(Math.random()*6499)+1,o=t<=2100?t:t+3500;return o===e&&(o=o===9999||o===2100?1:o+1),Go(o)}var{cos:Te,sin:Fe,hypot:Yo,PI:Xo}=Math,Bt=(e,t)=>e.map((o,s)=>o-t[s]),$t=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],te=e=>{let t=Yo(...e)||1;return e.map(o=>o/t)},$e=(e,t,o)=>te($t(Bt(t,e),Bt(o,e))),ee=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255],q=Xo*2,j=class{data=[];vertex(t,o,s,r){this.data.push(...t,...o,...s,r)}tri(t,o,s,r,n=0,i=$e(t,o,s)){let l=ee(r);this.vertex(t,i,l,n),this.vertex(o,i,l,n),this.vertex(s,i,l,n)}quad(t,o,s,r,n,i=0,l=$e(t,o,s)){this.tri(t,o,s,n,i,l),this.tri(t,s,r,n,i,l)}box(t,o,s,r,n,i,l,f=0,c=0){let a=[];for(let h of[-1,1])for(let[x,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push([t+(Te(c)*r*x-Fe(c)*n*d)/2,o+(Fe(c)*r*x+Te(c)*n*d)/2,s+h*i/2]);this.quad(a[4],a[5],a[6],a[7],l,f),s>i/2+.01&&this.quad(a[3],a[2],a[1],a[0],l,f);for(let h=0;h<4;h++){let x=(h+1)%4;this.quad(a[h],a[x],a[4+x],a[4+h],l,f)}}loft(t,o,s,r=!0){let n=t.length,i=t[0].length,l=ee(o),f=t.map((a,h)=>a.map((x,d)=>{let u=Bt(t[Math.min(n-1,h+1)][d],t[Math.max(0,h-1)][d]),p=Bt(a[(d+1)%i],a[(d+i-1)%i]);return te($t(p,u))})),c=(a,h)=>this.vertex(t[a][h],f[a][h],l,s);for(let a=0;a<n-1;a++)for(let h=0;h<i;h++){let x=(h+1)%i;c(a,h),c(a,x),c(a+1,x),c(a,h),c(a+1,x),c(a+1,h)}if(r){let a=t.at(-1);for(let h=1;h<i-1;h++)this.tri(a[0],a[h],a[h+1],o,s,[0,0,1])}}rod(t,o,s,r,n=0,i=7){let l=te(Bt(o,t)),f=te($t(l,Math.abs(l[0])>.7?[0,1,0]:[1,0,0])),c=$t(l,f),a=h=>Array.from({length:i},(x,d)=>h.map((u,p)=>u+s*(Te(d*q/i)*f[p]+Fe(d*q/i)*c[p])));this.loft([a(t),a(o)],r,n,!1)}};var{cos:Y,sin:dt,hypot:V,abs:W,min:to,max:Lt,PI:oo}=Math,Ce=[[488297,2437962,12485726,2170401,1.76],[14631533,2371907,15774605,5256740,1.63],[8671725,1581616,14065275,3022886,1.7],[16757013,3753046,10053453,2826529,1.82],[1154008,2438217,15115649,2168603,1.75],[6470705,2107705,11761747,4927523,1.67]],kt=20,Et=e=>e.appearance*kt+Math.round(e.stride/.7*kt/2)%kt;function oe(e){let t=Math.floor(e/kt),o=e%kt*q/kt,[s,r,n,i,l]=Ce[t],f=l/1.72,c=new j;function a(p,m,v,w,E,T=10){return Array.from({length:T},(F,M)=>[p+w*Y(q*M/T),m+E*dt(q*M/T),v])}function h(p,m,v,w,E){let T=Math.atan2(m[0]-p[0],m[2]-p[2]),F=Y(T),M=-dt(T),R=([y,C,g],b)=>Array.from({length:7},(P,I)=>{let S=q*I/7;return[y+F*b*Y(S),C+b*dt(S),g+M*b*Y(S)]});c.loft([R(p,v),R(m,w)],E,0)}let x=.889+.019*Y(2*o),d=x+.395,u=x+.677;c.loft([a(0,0,x-.113,.147,.185),a(.012,0,d-.258,.128,.166),a(.025,0,d,.15,.193),a(.021,0,d+.092,.12,.2),a(.022,0,d+.14,.082,.123)],s,0),c.loft([a(.025,0,d+.119,.064,.064),a(.043,0,u-.075,.074,.072)],n,0),c.loft([a(.054,0,u-.114,.078,.073),a(.048,0,u-.03,.119,.096),a(.041,0,u+.063,.12,.104),a(.03,0,u+.115,.085,.081)],n,0),c.loft([a(-.009,0,u-.04,.08,.099),a(.02,0,u+.052,.129,.114),a(.031,0,u+.109,.107,.099),a(.024,0,u+.142,.052,.056)],i,0),t%3===1&&c.loft([a(-.105,0,u-.227,.055,.105),a(-.059,0,u+.036,.083,.109)],i,0),t%3===0&&(c.loft([a(.032,0,u+.08,.141,.119),a(.031,0,u+.146,.099,.094),a(.03,0,u+.16,.048,.055)],2504777,0),c.box(.152,0,u+.071,.157,.19,.017,2504777));for(let p of[-1,1]){let m=o+(p<0?oo:0),v=dt(m),w=Lt(0,Y(m)),E=[.262*v-.06*w,p*.091,.104+.114*w],T=E[0],F=E[2]-x,M=V(T,F),R=Math.sqrt(Lt(.001,.425**2-M**2/4)),y=[T/2-F/M*R,p*.098,x+F/2+T/M*R];h([0,p*.09,x+.011],y,.104,.078,r),h(y,E,.081,.057,r),c.loft([a(E[0]+.059,p*.091,E[2]-.098,.139,.067,8),a(E[0]+.055,p*.091,E[2]-.05,.137,.066,8),a(E[0]+.027,p*.091,E[2]+.013,.092,.065,8)],15986922,0);let C=[.019,p*.181,d+.048],g=[-.12*v,p*.227,d-.198],b=[.102-.199*v,p*.235,d-.41+.066*W(v)];h(C,g,.085,.068,s),h(g,b,.069,.055,s),h(b,[b[0]+.031,b[1],b[2]-.101],.046,.033,n)}for(let p=0;p<c.data.length;p+=10)for(let m=0;m<3;m++)c.data[p+m]*=f;for(let p=0;p<3;p++){let m=.38-p*.068,v=.276-p*.053,w=a(-.04,0,.009+.002*p,m,v,12);for(let E=0;E<12;E++)c.tri([-.04,0,.009+.002*p],w[E],w[(E+1)%12],[12499894,11249573,8684160][p],8)}return c}function N(e,t){let o=Y(t.a),s=dt(t.a),r=e.x-t.x,n=e.y-t.y;return V(Lt(0,W(r*o+n*s)-t.length/2),Lt(0,W(n*o-r*s)-t.width/2))}function Ko(e,t,o=.8){return t.x>=-8&&t.x<=25&&W(t.y)<8&&N(t,e.ego)>o&&(!e.lead||N(t,e.lead)>.77)&&e.people.every(s=>V(s.x-t.x,s.y-t.y)>.8)&&e.parked.every(s=>N(t,s)>.43)}function Vo(e,t,o,s){let n=e.slots.filter(c=>c.side===s).reduce((c,a)=>W(a.x-t)<W(c.x-t)?a:c),i=Math.min(n.x+.86,Math.max(n.x-.86,t)),l=s>0?2.48:-2.19,f=[];return o*s<-2.28&&f.push([t,s>0?-2.18:2.39]),W(i-t)>.05&&f.push([t,l-.47*s],[t+(i-t)*.28,l],[i,l]),f.push([i,s*9.98]),f}function Pe(e,{x:t,y:o}){return e.people.length<6&&!e.result&&Ko(e,{x:t,y:o},e.ego.reverse?.85:1.06)&&(W(o)<=2.4||e.slots.some(s=>s.side===Math.sign(o)&&W(t-s.x)<1.06))}function no(e,t,o=null){if(e.people.length>=6||e.result)return!1;let s=e.ego,r=t()<.5?-1:1;for(let n=0;n<(o?1:32);n++){let i=o?o.y>0?-1:1:n<6?r:t()<.5?-1:1,f=s.reverse?s.x-3.95*Y(s.a):s.x+4.36*Y(s.a),c=o?o.x:n>=9?s.x-2+t()*10:f+(t()-.32)*2,a=e.slots.find(m=>m.side===-i&&W(c-m.x)<.93),h=o?o.y:-i*(a?2.85+t()*1.62:1.86+t()*.41);if(!Pe(e,{x:c,y:h}))continue;let x=Vo(e,c,h,i),d=1.05+.57*t(),u=(Math.floor(t()*Ce.length)+e.serial)%Ce.length,p={x:c,y:h,a:i*oo/2,path:x,waypoint:0,speed:d,appearance:u,stride:0,id:++e.serial};return e.people.push(p),!0}return!1}function eo(e,t){let o=[...e.parked,e.ego];e.lead&&o.push(e.lead);let s=Math.sign(t.path.at(-1)[1]),r=.32,n=[],i=new Set;function l(c,a,h=.59){for(let x of o)if(W(x.x-c)<3.5&&W(x.y-a)<3.5&&N({x:c,y:a},x)<h)return!1;return!0}function f(c,a,h,x){let d=c+256*a;if(i.has(d))return;i.add(d);let u=t.x+r*c,p=t.y+r*a;u<-10||u>27||W(p)>10.4||x&&!l(u,p)||n.push({i:c,j:a,x:u,y:p,cost:h,prev:x,score:h+9.8-s*p})}for(f(0,0,0,null);n.length;){let c=0;for(let h=1;h<n.length;h++)n[h].score<n[c].score&&(c=h);let a=n.splice(c,1)[0];if(a.y*s>9.75){let h=[];for(let u=a;u.prev;u=u.prev)h.push(u);let x=[],d=t;for(;h.length;){let u=0;for(;u<h.length-1;u++){let p=h[u].x-d.x,m=h[u].y-d.y,v=V(p,m),w=.14;for(;w<v&&l(d.x+p*w/v,d.y+m*w/v,.53);w+=.14);if(w>=v)break}d=h[u],x.push([d.x,d.y]),h.length=u}return x}for(let h=-1;h<=1;h++)for(let x=-1;x<=1;x++)(h||x)&&f(a.i+h,a.j+x,a.cost+r*V(h,x),a)}return null}function so(e){for(let t of e.people){let o=t.path[t.waypoint];if(!o)continue;let s=o[0]-t.x,r=o[1]-t.y,n=V(s,r);if(n<.036){t.waypoint++;continue}let i=to(t.speed/30,n),l=Math.atan2(r,s),f=to(1.07,n),c={x:t.x+s*f/n,y:t.y+r*f/n},a=m=>m&&m.speed<.32&&N(c,m)<.48&&N(c,m)<N(t,m);if(t.defer)t.defer--;else if(a(e.ego)||a(e.lead)||e.parked.some(a)){t.defer=18;let m=eo(e,t);if(m){t.path=m,t.waypoint=0;continue}}let h=e.people.filter(m=>m!==t&&V(m.x-t.x,m.y-t.y)<1.03),x=m=>m&&N(t,m)<.74,d=[e.ego,e.lead,...e.parked].filter(x),u=1/0,p;for(let m of h.length?[0,.45,-.45,.83,-.83,1.31,-1.31]:[0]){let v=l+m,w=t.x+i*Y(v),E=t.y+i*dt(v);if(d.some(F=>N({x:w,y:E},F)<.43&&N({x:w,y:E},F)<N(t,F)))continue;let T=W(m)+(m<0?.27:0);for(let F of h){let M=V(w-F.x,E-F.y),R=V(t.x-F.x,t.y-F.y);M<.51&&M<R?T=1/0:T+=9*Lt(0,.78-V(w+.33*Y(v)-F.x,E+.33*dt(v)-F.y))}T<u&&(u=T,p={x:w,y:E,a:v})}if(p)Object.assign(t,p),t.stride+=i;else if(!t.defer){t.defer=25;let m=eo(e,t);m&&(t.path=m,t.waypoint=0)}}e.people=e.people.filter(t=>t.waypoint<t.path.length)}var{sin:co,cos:lo,sign:fo,abs:Jo}=Math,ne=[1599989,16750650,16250869,2703946,12963802,11745335,4413302,15460318,5397608,2897733,15067110,10924719,5928298,15461094],_t=16777215,io=1581354,Dt=13028816,ro=(e,t)=>fo(e)*Jo(e)**t;function ao(e,t,o){function s(n,i){let l=-1/0;for(let f=0;f<n.length;f++){let c=n[f],a=n[(f+1)%n.length];i<Math.min(c[1],a[1])||i>Math.max(c[1],a[1])||c[1]===a[1]||(l=Math.max(l,o*(c[0]+(a[0]-c[0])*(i-c[1])/(a[1]-c[1]))))}return l}function r(n,i,l){let f=t.findIndex(x=>x[0][2]>=i);if(f<1)throw Error("Body panel height");let c=t[f-1],a=t[f],h=s(c,n)+(s(a,n)-s(c,n))*(i-c[0][2])/(a[0][2]-c[0][2]);if(!Number.isFinite(h))throw Error("Body panel width");return[o*(h+l),n,i]}return(n,i,l,f,c,a,h=0,x=.013,d=6)=>{let u=(p,m)=>r(n+(i-n)*p/d,l+(f-l)*p/d+m,x);for(let p=0;p<d;p++)e.quad(u(p,0),u(p+1,0),u(p+1,c),u(p,c),a,h)}}function Qo(e,t,o,s,r){let n=fo(o),i=.343,l=r?20:10;function f(d,u){return Array.from({length:l},(p,m)=>[t+d*lo(m*q/l),o+n*u,i+d*co(m*q/l)])}let c=f(.374,-.014),a=f(.345,.014),h=f(.246,.021),x=f(.221,.023);for(let d=0;d<l;d++){let u=(d+1)%l,p=[0,n,0];if(r&&e.quad(c[d],c[u],a[u],a[d],1251358,4,p),e.quad(a[d],a[u],h[u],h[d],2106924,4,p),e.quad(h[d],h[u],x[u],x[d],Dt,3,p),e.tri(x[d],x[u],[t,o+n*.023,i],3686473,4,p),r&&d%4<2||!r&&d%2===0){let m=f(.066,.039);e.quad(m[d],m[u],x[u],x[d],Dt,3,p),r&&e.tri(m[d],m[u],[t,o+n*.042,i],9871274,3,p)}}e.box(t,o-n*.095,i,.47,.179,.582,1712165,4)}function se(e,t=!0){let o=new j,s=e===2,r=e===1,n=[2.34,2.16,2.395][e],i=[.93,.91,.96][e],l=[1.47,1.53,1.75][e],f=s?1.03:.91,c=t?28:12;function a(y,C,g,b,P=.35){return Array.from({length:c},(I,S)=>{let B=q*S/c,D=ro(lo(B),P),U=ro(co(B),P);return[(y+C)/2+(C-y)*D/2,g*U,b]})}let h=(y,C)=>o.loft(y,_t,C);o.loft([a(-n+.29,n-.25,i-.145,.095),a(-n+.104,n-.077,i-.07,.228)],1909802,4);let x=[a(-n+.16,n-.14,i-.095,.18),a(-n+.02,n-.02,i-.02,.33),a(-n,n,i,.53),a(-n+.045,n-.08,i,.76),a(-n+.17,n-.32,i-.055,f-.035),a(-n+.32,n-.64,i-.1,f)];h(x,1);let d=-(s||r?n-.17:n-.39),u=n-(s?.89:.92),p=-(s?1.77:r?1.46:.99),m=s?.65:.53,v=i-.059,w=i-.22;o.loft([a(d,u,v,f-.08),a(d+.06,u-.07,v-.02,f+.04),a(p-.1,m+.09,w+.054,l-.095,.39),a(p,m,w,l-.04,.41)],1517622,2),h([a(p-.07,m+.055,w+.02,l-.073,.42),a(p+.03,m-.04,w-.022,l-.01,.46),a(p+.18,m-.15,w-.13,l,.55)],1);let E=i-.012,T=s?.665:.593,F=ao(o,x,1),M=ao(o,x,-1),R=t?9:5;M(-.662,.662,.577,.577,.051,3611945,4,.014,R),M(-.675,.675,.608,.608,.019,12719146,6,.019,R),F(-.663,.663,.292,.292,.129,1515305,4,.013,R),(s||r)&&F(-.392,.392,.522,.522,T-.426,1910577,4,.017);for(let y of[F,M])y(-.272,.272,.389,.389,.157,2238515,4,.021,2),y(-.234,.234,.406,.406,.116,15133679,8,.028,2),t&&(y(-.152,.152,.448,.448,.033,5462885,4,.033,2),y(-.04,.04,.672,.672,.044,12764874,3,.032,1));for(let y of[-1,1]){F(.408*y,.834*y,T-.016,T+.024,.124,2110012,4,.018,R),F(.444*y,.828*y,T+.028,T+.074,.047,14806268,5,.035,R),M(.401*y,.826*y,.569,.601,.134,5576233,4,.018,R),M(.412*y,.814*y,.632,.668,.048,13178918,6,.031,R),M(.684*y,.814*y,.604,.619,.057,11802669,6,.032,4),M(.451*y,.599*y,.588,.599,.027,12832466,7,.031,3),M(.022*y,.663*y,.241,.249,.055,io,4,.018,5),o.box(0,y*E,.242,2.99,.048,.105,2238771,4);for(let b of[-(s?1.52:r?1.36:1.5),s?1.47:r?1.29:1.375])Qo(o,b,y*E,i,t);let C=(b,P,I,S,B)=>o.rod([b,y*(v-.04),f-.036],[P,y*(w-.008),l-.052],I,S,B,t?6:4);C(u-.28,m-.099,.05,_t,1),C(d+.26,p+.12,.084,_t,1),C(-.335,-.382,.044,1383975,4);let g=(b,P)=>a(.92-P,.92+P,P,b,.72).map(([I,S,B])=>[I,S+y*(i+.006),B]);if(o.loft([g(f-.043,.069),g(f+.031,.118),g(f+.077,.086)],_t,1),o.quad([-.39,y*v,f],[-.255,y*v,f],[-.301,y*(w+.052),l-.071],[-.423,y*(w+.052),l-.071],1450283,4),!!t){o.box(.818,y*(i+.023),f+.016,.019,.107,.061,4544618,2);for(let b of[-1.106,-.177])o.box(b,y*(i-.012),f-.22,.18,.024,.036,10135989,3);o.rod([d+.26,y*(v+.005),f],[u-.248,y*(v+.005),f],.016,Dt,3),o.rod([p+.063,y*(w+.015),l-.041],[m-.111,y*(w+.015),l-.041],.022,Dt,3),o.rod([u-.04,y*.59,f-.01],[n-.32,y*.52,f-.035],.012,14016237,3),M(.42*y,.616*y,.251,.255,.038,7831952,3,.021,4),F(.489*y,.605*y,T+.014,T+.024,.061,15463679,5,.034,4),F(.705*y,.801*y,.313,.344,.133,2436146,4,.022,4),s&&o.rod([p+.1,y*.608,l+.025],[m-.155,y*.608,l+.025],.027,Dt,3)}}if(!r){let y=(p+m)/2,C=(m-p)*.36;o.loft([a(y-C,y+C,w-.12,l-.014),a(y-C+.027,y+C-.027,w-.15,l+.009)],2109767,2),o.box(y,0,l+.011,.034,2*(w-.185),.01,io,4)}return t&&((s||r)&&o.box(p-.023,0,l-.046,.17,1.32,.052,_t,1),o.box(p-.062,0,l-.067,.081,.433,.024,10949403,6)),o}var{sin:Dn,cos:Un,atan2:jn,min:Zo,max:$o,abs:Nn,sqrt:Wn,hypot:On,sign:qn}=Math;var X=(e,t,o)=>$o(t,Zo(e,o)),ie=[0,.072,.151,.24,.345,.47],re=[0,.2,.4,.6,.8,1];function ae(e,t,o,s=t.length-1){if(e<t[0])return o[0];if(e>=t[s])return o[s];let r=0,n=s;for(;r+1<n;){let i=r+n>>1;t[i]<=e?r=i:n=i}return o[r]+(o[n]-o[r])*((e-t[r])/(t[n]-t[r]))}var tn=["proceed","pedestrian","vehicle"],Ut=class{constructor(t,o){this.predict=t,this.core=new t(o),this.prev=[0,1,0,!1]}get tick(){return this.core.t}get wantsRGB(){return(this.core.t+1)%3===0}get path(){let t=this.core.P,o=this.core.s[4];return t?t.map((s,r)=>[s[0],s[1],s[2],s[3],r>=o?1:0]):null}get lastPlan(){return{decision:this.core.h?"hold":"project",tick:this.core.u??-1}}get observation(){let t=this.core.m|0,s=(this.core.b||[]).map(r=>Array.isArray(r)?{id:r[0],box:[r[1],r[2],r[3],r[4]],hazard:!!r[5],score:r[6]??1}:r);return{action:tn[t]||"proceed",tracks:s}}step(t,o){if(!!o!==this.wantsRGB)throw Error("Unexpected sensor timing");return this.prev=this.core.step(t,o,this.prev),this.prev}};var{PI:jt,cos:nt,sin:st,abs:J,hypot:en,min:ho,max:Ie,sign:on,sqrt:nn}=Math,O=1/30,Z=3.16,it={seed:74,side:1,bay:"",traffic:"free",walkers:0,points:"",x:0,y:0,angle:0,gap:8.2,distance:28},ze={x:[-1.5,3.2],y:[-.7,.7],angle:[-9,9],gap:[6.4,9],distance:[12,28]};function $(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function Be(e={}){let t={...it,...e};for(let[o,[s,r]]of Object.entries(ze))t[o]=X(Number.isFinite(+t[o])?+t[o]:it[o],s,r);return t.seed=X(Math.round(Number(t.seed))||74,1,9999),t.side=+t.side==-1?-1:1,["free","pass","stop"].includes(t.traffic)||(t.traffic="free"),t.walkers=X(Math.floor(Number(t.walkers))||0,0,6),t.points=String(t.points||"").split(";").filter(o=>/^r[0-9]{0,9}$/.test(o)||/^-?\d{1,2}(?:\.\d{1,2})?_-?\d{1,2}(?:\.\d{1,2})?$/.test(o)).slice(0,6).join(";"),t.bay=String(t.bay||"").toUpperCase(),t}function Se(e,t,o,s,r=0){return{x:e,y:t,a:o,paint:s,kind:r,speed:0,braking:!1,reverse:!1,steer:0,length:[4.68,4.32,4.79][r],width:[1.86,1.82,1.92][r]}}function sn(e){let t=[],o=$(2557+e*13);for(let s of[-1,1]){let r=o()<.5?-2:-1,n=o()<.38?1:2;for(let i of[r,0,n]){let l=(s===1?"B":"A")+String(i+9).padStart(2,"0");t.push({id:l,i,side:s,x:8+i*Z,y:s===1?5.6:-5.3,a:-s*jt/2})}}return t}function rn(e){let t=Be(e),o=$(t.seed+64255),s=Se(t.x,t.y,t.angle*jt/180,0),r=sn(t.seed),n=r.find(f=>f.id===t.bay)||r.find(f=>f.side===t.side&&f.i===0);t.bay=n.id,t.side=n.side;let i=t.traffic==="free"?null:Se(t.x+t.gap,.22,0,1,1),l=[];for(let f of[-1,1])for(let c=-7;c<=11;c++){let a=Math.floor(o()*3),h=2+Math.floor(o()*12),x=(o()<.7?-1:1)*f*jt/2+(o()-.5)*.048,d=8+c*Z+(o()-.5)*.26,u=(f===1?5.6:-5.3)+(o()-.5)*.22;o()<.16&&(c<-5||c>5)||r.some(m=>m.side===f&&m.i===c)||l.push(Se(d,u,x,h,a))}return{cfg:t,ego:s,goal:n,lead:i,parked:l,slots:r}}function uo(e,t){let o=e.x-t.x,s=e.y-t.y;if(o*o+s*s>30)return!1;let r=J(nt(e.a-t.a)),n=J(st(e.a-t.a));for(let[i,l]of[[e,t],[t,e]])if(2*J(o*nt(i.a)+s*st(i.a))>=i.length+l.length*r+l.width*n||2*J(s*nt(i.a)-o*st(i.a))>=i.width+l.width*r+l.length*n)return!1;return!0}function po({ego:e,goal:t}){let o=t.x-e.x,s=t.y-e.y,r=nt(e.a),n=st(e.a);return[o*r+s*n,s*r-o*n,(t.a-e.a)*180/jt]}function an(e,[t,o,s,r]){let{x:n,y:i,a:l,speed:f}=e;e.braking=o>.05,e.reverse=r,e.steer=s,e.drive=(e.drive||0)*.68+.32*t,o>.35&&(e.drive=0);let c=5.7*e.drive-.24-.43*f-10.5*o;e.speed=Ie(0,f+c*O);let a=(r?-1:1)*(f+e.speed)*.5*O,h=a*on(s)*ae(J(s),re,ie);e.a+=h,e.x+=a*nt(l+h/2)+1.5*(nt(e.a)-nt(l)),e.y+=a*st(l+h/2)+1.5*(st(e.a)-st(l));let x=e.x-n,d=e.y-i,u=(x-(e.dx||0))/(O*O),p=(d-(e.dy||0))/(O*O);e.dx=x,e.dy=d;let m=nt(e.a),v=st(e.a);return[u*m+p*v,p*m-u*v,9.81,0,0,h/O]}var Nt=class{constructor(t,o){Object.assign(this,rn(o)),this.policy=new Ut(t,po(this)),this.action=[0,1,0,!1],this.imu=[0,0,9.81,0,0,0],this.time=this.settled=this.plans=0,this.history=[[this.ego.x,this.ego.y]],this.traffic="auto",this.events=[],this.result="",this.error=null,this.limit=60,this.people=[],this.vision={tracks:[],warning:!1,stops:0,pending:!1,cleared:-1e3},this.serial=this.choices=0,this.selected=!!o?.bay&&String(o.bay).toUpperCase()===this.goal.id;let s=this.cfg.points?this.cfg.points.split(";"):Array(this.cfg.walkers).fill("r");this.cfg.points="",this.cfg.walkers=0;for(let r of s){let[n,i]=r.split("_").map(Number);this.addPerson(r[0]==="r"?null:{x:n,y:i},r[0]==="r"?+r.slice(1):0)}}choose(t){if(this.time!==0)return!1;let o=this.slots.find(s=>s.id===t);return o?(this.goal=o,this.cfg.side=o.side,this.cfg.bay=o.id,this.selected=!0,this.policy=new Ut(this.policy.predict,po(this)),!0):!1}addPerson(t,o=0){if(t&&(t={x:+t.x.toFixed(2),y:+t.y.toFixed(2)}),!no(this,$(o||this.cfg.seed*57397+1319*(this.choices+1)),t))return!1;if(this.choices++,!this.time){let r=t?t.x.toFixed(2)+"_"+t.y.toFixed(2):"r"+(o||"");this.cfg.points=[this.cfg.points,r].filter(Boolean).join(";")}return!0}get phase(){return this.result?this.result:this.vision.warning?"pedestrian":this.settled?"steady":this.policy.observation?.action==="vehicle"?"yield":this.policy.lastPlan?.decision==="hold"?"hold":this.action[3]?"reverse":this.policy.tick<30?"ready":"drive"}get leadMoving(){return this.traffic==="go"||this.traffic==="auto"&&this.time>=3.6&&(this.cfg.traffic!=="stop"||this.lead.x-this.cfg.x-this.cfg.gap<4.2)}setTraffic(t){!this.lead||this.result||this.traffic===t||(this.traffic=t,this.events.push([this.policy.tick+1,t]))}moveLead(){let t=this.lead;if(!t)return;let o=Ie(0,this.cfg.x+this.cfg.gap+this.cfg.distance-t.x),s=this.people.some(n=>n.x>=t.x-1.8&&n.x<t.x+3.11+.67*t.speed&&J(n.y-t.y)<2.1),r=this.leadMoving&&!s?ho(4.16,nn(2*3.2*o)):0;t.braking=r===0||r<t.speed,t.speed=X(r,Ie(0,t.speed-5.5*O),t.speed+2.85*O),t.x+=ho(t.speed*O,o)}step(t){if(this.result)return;let o=this.policy.wantsRGB?t():null;if(this.action=this.policy.step(this.imu,o),this.policy.lastPlan?.tick===this.policy.tick&&this.plans++,o){let{action:h,tracks:x}=this.policy.observation,d=this.vision,u=h==="pedestrian",p=d.pending&&h==="proceed"&&this.ego.speed>.16;this.vision={tracks:x,warning:u,stops:d.stops+Number(u&&!d.warning),pending:u||d.pending&&!p,cleared:u?-1e3:p?this.policy.tick:d.cleared}}this.imu=an(this.ego,this.action),this.moveLead(),so(this),this.time=(this.policy.tick+1)*O;let{x:s,y:r,a:n,speed:i}=this.ego,[l,f]=this.history.at(-1);en(s-l,r-f)>.12&&this.history.push([s,r]);let c=this.goal;this.error={long:J(c.y-r),lat:J(c.x-s),yaw:J((n-c.a)*180/jt+450)%180},this.error.yaw=J(this.error.yaw-90),this.policy.observation.action==="proceed"&&this.action[3]&&!this.action[0]&&i*3.6<.001&&this.error.long<=1&&this.error.lat<=.6&&this.error.yaw<=10?this.settled++:this.settled=0,this.people.some(h=>N(h,this.ego)<.265||this.lead&&N(h,this.lead)<.265)?this.result="contact":this.lead&&uo(this.ego,this.lead)||this.parked.some(h=>uo(this.ego,h))?this.result="collision":this.settled>60?this.result="success":this.time>=this.limit&&(this.result=this.vision.warning||this.phase==="yield"?"blocked":"timeout")}};var{cos:ce,sin:le,PI:fe}=Math;function de(e){let t=document.createElement("canvas");t.width=2048,t.height=1024;let o=t.getContext("2d"),s=$(2883);o.scale(32,32),o.translate(20,16),o.fillStyle="#ddd4c9",o.fillRect(-20,-16,64,32),o.fillStyle="#cfcbc5";for(let n of[-1,1])o.fillRect(-20,n>0?8.34:-16,64,7.9);for(let n=0;n<420;n++){let i=s()*64-20,l=s()*24-12;o.save(),o.translate(i,l),o.rotate(s()*fe),o.fillStyle="rgba(75,62,52,"+(.01+s()*.048)+")",o.beginPath(),o.ellipse(0,0,.05+s()*.52,.036+s()*.15,0,0,q),o.fill(),o.restore()}for(let n of[-1,1]){let i=n>0?5.6:-5.3;for(let l=-8;l<=11;l++){let f=8+l*Z;o.fillStyle="#fffefa",o.fillRect(f+.5*Z-.062,i-2.584,.124,5.168),o.fillRect(f-Z*.5,i+n*2.584-.066,Z-.002,.132),o.save(),o.translate(f,i+n*1.968),o.rotate(n<0?fe:0),o.textAlign="center",o.fillStyle="#fffefa",o.scale(.01,.01),o.font="bold 42px sans-serif",o.fillText((n>0?"B":"A")+String(l+9).padStart(2,"0"),0,0),o.restore()}}function r(n,i,l,f,c,a){o.fillStyle="rgba(33,34,43,"+a+")",o.beginPath(),o.roundRect(n-l*.5,i-f*.5,l,f,c),o.fill()}for(let n of e){o.save(),o.translate(n.x,n.y),o.rotate(n.a);let i=-.46*ce(n.a)+.32*le(n.a),l=.46*le(n.a)+.32*ce(n.a);for(let f=0;f<6;f++)r(i,l,n.length+.044*f,n.width+.047*f,.3,.087);for(let f=0;f<7;f++)r(0,0,n.length-.54+.147*f,n.width-.4+.14*f,.34,.135-.015*f);o.restore()}return t}function xo(){let e=$(91),t=256,o=new Uint8Array(t*t*4);for(let s=0;s<t*t;s++)o[s*4]=(e()+e()+e())*85,o[s*4+1]=e()*255,o[s*4+2]=e()*255,o[s*4+3]=255;return o}function he(){let e=new j,t=$(3254);function o(r,n,i,l){e.box(r,n,.24*i,.196,.196,i*.5,7426889);let f=[5800026,7641694,7704673,5145183,7113811][l%5];for(let c=0;c<3;c++){let a=i*(.26-.043*c),h=(.34+.16*c)*i,x=Array.from({length:8},(d,u)=>{let p=u*fe/4+c*.19,m=a*(.85+t()*.31);return[r+ce(p)*m,n+le(p)*m,h+t()*.135*i]});for(let d=0;d<8;d++)e.tri(x[d],x[(d+1)%8],[r,n,h+.362*i],f,9),e.tri(x[(d+1)%8],x[d],[r,n,h-.054*i],f,9)}}function s(r,n){e.rod([r,n,0],[r,n,7.2],.052,5857387),e.box(r,n,.28,.34,.34,.56,8750992);for(let i of[-1,1])e.rod([r,n,6.91],[r+i*1.72,n,7.67],.041,5857387),e.box(r+i*1.86,n,7.68,.71,.32,.134,3883593),e.box(r+i*1.86,n,7.61,.65,.29,.037,16774620,8)}for(let r of[-1,1]){let n=r>0?8.42:-8.14;e.box(11,n+r*1.16,.07,67,2.36,.14,14210766),e.box(11,n,.1,67,.142,.2,16118763),e.box(11,r*15.55,.031,67,9.6,.062,9347700);for(let i=0;i<17;i++)o(-19+i*4+t(),r*(11.8+t()*2.2),4.8+t()*3.3,i);for(let i of[-3,2,8])s(8+(i+.5)*Z,n+.54*r);for(let i=-6;i<=10;i++){if(i%3===0)continue;let l=8+i*Z;e.box(l,n-.42*r,.072,1.55,.16,.144,11842997);for(let f of[-.48,.48])e.box(l+f,n-.42*r,.147,.23,.16,.012,15590598)}}for(let r=0;r<13;r++)o(-23-t()*2,-22+r*3.64,4+t()*5,r),o(47+t()*2,-22+r*3.61,4+t()*4,r);for(let r=0;r<4;r++)for(let n=-3;n<=3;n++){let i=fe/2*r,l=ce(i),f=le(i),c=(r%2===0?43:22)+t()*6,a=11+l*c-f*n*12,h=f*c+l*n*12,x=2+(t()*4|0),d=3.1*x+1,u=[14602175,12502989,15065303,11250602][(r+n+4)%4];e.box(a,h,d*.5,8,11.98,d,u,0,i),e.box(a,h,d,8.2,12.12,.24,6449259,0,i);for(let p=0;p<x;p++)for(let m=0;m<5;m++){let v=(m-2)*2.2,w=t()<.75?5465459:9409686,E=[a-4.02*l-f*v,h-4.02*f+l*v,2.1+p*3.1],T=[f*.7,-l*.7,.9];e.quad([E[0]+T[0],E[1]+T[1],E[2]-.9],[E[0]-T[0],E[1]-T[1],E[2]-.9],[E[0]-T[0],E[1]-T[1],E[2]+.9],[E[0]+T[0],E[1]+T[1],E[2]+.9],w,8)}}return e}function ue({data:e,width:t},o=new Uint8Array(82944)){if(t!==576||e.length!==384*72*36)throw Error("Unexpected RGB rig");let s=t*4,r=0;for(let n=0;n<4;n++)for(let i=0;i<72;i++){let l=(431-3*i-(n>>1)*3*72)*s+(n&1)*96*12;for(let f=0;f<96;f++,l+=12)for(let c=0;c<3;c++){let a=l+c,h=a-s,x=h-s;o[r++]=(e[a]+e[a+4]+e[a+8]+e[h]+e[h+4]+e[h+8]+e[x]+e[x+4]+e[x+8]+4)/9|0}}return o}var{PI:Wt,cos:ht,sin:At,tan:cn}=Math,Mt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ln=[[1.5,0,0,0],[0,-.8,-90,-40],[0,.8,90,-40],[-2.2,0,180,-30]],pe=class{constructor(t,o,s,r,n){let i=ht(o),l=At(o),f=At(s),c=ht(s);this.eye=t,this.f=[i*c,l*c,f],this.r=[-l,i,0],this.u=[-i*f,-l*f,c],this.tx=r,this.ty=n}project(t,o,s=0){let r=[t-this.eye[0],o-this.eye[1],s-this.eye[2]],n=Mt(r,this.f);return[.5+.5*Mt(r,this.r)/(this.tx*n),.5-.5*Mt(r,this.u)/(this.ty*n),n]}ground(t,o){let s=this.f.map((r,n)=>r+(2*t-1)*this.tx*this.r[n]+(1-2*o)*this.ty*this.u[n]);return s[2]>=-.003?null:[this.eye[0]-s[0]*this.eye[2]/s[2],this.eye[1]-s[1]*this.eye[2]/s[2]]}detail(t,o){let s=[t-this.eye[0],o-this.eye[1],.74-this.eye[2]],r=Mt(s,this.f);return r<-2.7||Math.abs(Mt(s,this.r))>this.tx*r+4.35||Math.abs(Mt(s,this.u))>this.ty*r+4.35?-1:r*this.tx<16?1:0}},ut=288,Ot=ut*3/4;function Rt({x:e,y:t,a:o}){let s=cn(66*Wt/180),r=ht(o),n=At(o);return ln.map(([i,l,f,c])=>new pe([e+r*i-n*l,t+n*i+r*l,1.5],o+f*Wt/180,c*Wt/180,s,s*.75))}function xe({ego:e,goal:t,cfg:o},s,r={}){let n=r.view==="follow",i=(n?e.a:-Wt/2)+(r.yaw||0),l=r.pitch??(n?-.51:-1.24),f=Math.tan(24*Wt/180),c=f*s,a=(n?10.1:Math.max(10.65/f,12.65/c))*(r.zoom||1),h=n?e.x+1.1*ht(e.a):7.6+.21*o.x+Math.max(0,Math.min(2.7,(e.x-12)*.46)),x=n?e.y+1.1*At(e.a):.2+Math.min(s,1.5)*.536;return new pe([h+(r.x||0)-a*ht(l)*ht(i),x+(r.y||0)-a*ht(l)*At(i),(n?.55:0)-a*At(l)],i,l,c,f)}var Le=`
precision highp float;
uniform vec3 eye, F, U, R;
uniform vec2 tangents;
const vec3 sun = vec3(.502,-.363,.785);
const vec3 haze = vec3(.838,.877,.915);
`,mo=`#version 300 es
`+Le+`
layout(location=0) in vec3 position;
layout(location=1) in vec3 n;
layout(location=2) in vec3 paint;
layout(location=3) in float finish;
layout(location=4) in vec4 transform;
layout(location=5) in vec3 body;
layout(location=6) in vec2 lights;
out vec3 point, normal, base;
out float dist;
flat out int mat;
flat out vec2 lamps;
void main(){
  mat=int(finish+.5);
  lamps=lights;
  mat2 rot=mat2(transform.z,transform.w,-transform.w,transform.z);
  point=vec3(rot*position.xy+transform.xy,position.z);
  vec3 v=point-eye;
  float z=dot(F,v);
  gl_Position=vec4(vec2(dot(R,v),dot(U,v))/tangents,z*1.0010005-.12006,z);
  normal=vec3(rot*n.xy,n.z);
  base=mat==1 ? body : paint;
  dist=length(v);
}
`,go=`#version 300 es
`+Le+`
in vec3 point,normal,base;
in float dist;
flat in int mat;
flat in vec2 lamps;
out vec4 result;
void main(){
  vec3 n=normalize(normal);
  vec3 v=normalize(eye-point);
  float ndv=dot(v,n);
  if(ndv<0.) n=-n;
  float diffuse=max(0.,dot(n,sun));
  vec3 r=reflect(-v,n);
  float spec=max(0.,dot(r,sun));
  float edge=1.-abs(ndv);
  float glow=pow(edge,3.);
  vec3 color=base*(.648+.10*n.z+.344*diffuse);
  if(mat==1 || mat==2 || mat==3){
    float sky=smoothstep(-.07,.12,r.z);
    vec3 reflection=mix(vec3(.22,.212,.205),
      mix(vec3(.955,.951,.943),vec3(.307,.534,.763),sqrt(max(r.z,0.))),sky);
    float bands=1.-smoothstep(.001,.046,abs(r.z-.25+.052*sin(r.x*8.)));
    float sheen=smoothstep(.5,.99,r.z)*(.5+.5*sin(r.y*18.+r.x*4.));
    reflection+=vec3(.077*sheen-.078*bands);
    if(mat==1){
      color=base*(.49+.55*diffuse+.2*n.z);
      color+=reflection*(.068+.38*glow+.044*bands);
      color+=vec3(.46*pow(spec,72.)+.077*pow(spec,8.));
      color*=.8+.2*smoothstep(.18,.8,point.z);
    }else if(mat==2){
      color=base*.56+reflection*(.315+.32*glow)+vec3(.186*pow(spec,42.));
      color*=.78+.22*smoothstep(.87,1.38,point.z);
    }else color=base*.25+reflection*.82+vec3(pow(spec,16.));
  }else if(mat==4) color=base*(.69+.34*diffuse);
  else if(mat==5) color=base*(.89+.19*diffuse);
  else if(mat==6) color=mix(base*.88,vec3(1.,.13,.075),lamps.x);
  else if(mat==7) color=lamps.y>.5?vec3(1.,1.,.955):base*.55;
  else if(mat==8) color=base;
  else if(mat==9) color=base*(.73+.42*diffuse);
  color=mix(color,haze,smoothstep(11.,84.,dist)*.71);
  result=vec4(color,1.);
}
`,yo=`#version 300 es
precision highp float;
out vec2 uv;
void main() {
  uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(uv,1.,1.);
}
`,bo=`#version 300 es
`+Le+`
uniform sampler2D asphalt,noiseTex;
uniform vec4 ego,lead;
uniform vec2 goal;
uniform bool spectator;
in vec2 uv;
out vec4 result;
float box(vec2 p,vec2 b) {
  vec2 q=abs(p)-b;
  return length(max(q,0.))+min(max(q.x,q.y),0.);
}
float shadow(vec2 p,vec4 car,float len){
  mat2 rot=mat2(car.z,-car.w,car.w,car.z);
  vec2 d=p-car.xy;
  vec2 r=vec2(len,.78);
  float a=box(rot*d,r-vec2(.26))-.25;
  float b=box(rot*(d+vec2(.485,-.33)),r-vec2(.12))-.28;
  return .52*(1.-smoothstep(-.26,.51,a))+.42*(1.-smoothstep(-.065,.134,b));
}
vec3 sky(vec3 d){
  vec2 q=d.xy/max(d.z+.115,.03);
  float v=texture(noiseTex,q*.009).y*.55+texture(noiseTex,q*.027).z*.32
    +texture(noiseTex,q*.070).x*.13;
  vec3 s=mix(haze,vec3(.26,.36,.448),smoothstep(-.12,.83,d.z));
  s=mix(s,vec3(.914,.883,.856),smoothstep(.46,.84,v)*.55);
  return s+vec3(1.,.89,.76)*pow(max(0.,dot(sun,d)),35.)*.48;
}
void main(){
  vec3 d=normalize(F+R*(uv.x*tangents.x)+U*(uv.y*tangents.y));
  if(d.z>-.001) {result=vec4(sky(d),1.);return;}
  float t=-eye.z/d.z;
  vec2 p=eye.xy+t*d.xy;
  vec2 b=(p+vec2(20.,16.))/vec2(64.,32.);
  vec3 road=texture(asphalt,b).rgb;
  if(min(b.x,b.y)<0. || max(b.x,b.y)>1.) road=vec3(.725,.715,.71);
  float grain=texture(noiseTex,p*.179).x;
  float stain=texture(noiseTex,p*.016).y;
  float speckle=texture(noiseTex,p*.0025).z;
  road+=vec3(.15*(grain-.5)+.026*(stain-.5)+.025*(speckle-.5));
  float occ=max(shadow(p,ego,2.18),shadow(p,lead,2.04));
  road*=1.-occ*vec3(.95,.926,.87);
  if (spectator) {
    vec2 q=p-goal;
    float edge=box(q,vec2(1.37,2.39))-.08;
    float aa=clamp(fwidth(edge),.006,.096);
    float line=1.-smoothstep(.032,.034+aa,abs(edge));
    float str=(1.-smoothstep(-.02,aa,edge))*.21;
    road=mix(road,vec3(.055,.926,.714),str);
    road=mix(road,vec3(.008,.515,.373),line*.95);
    float corner=min(abs(q.x)-1.19,abs(q.y)-2.05);
    road=mix(road,vec3(.91,1.,.962),line*.95*smoothstep(.04,.09,corner));
  }
  float hazeMix=smoothstep(15.,90.,t)*.87;
  result=vec4(mix(road,haze,hazeMix),1.);
}
`;function vo(e,t,o){let s=e.createProgram();for(let[n,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,o]]){let l=e.createShader(n);if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(l));e.attachShader(s,l),e.deleteShader(l)}if(e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))throw Error(e.getProgramInfoLog(s));let r={p:s};for(let n=0;n<e.getProgramParameter(s,e.ACTIVE_UNIFORMS);n++){let i=e.getActiveUniform(s,n).name;r[i]=e.getUniformLocation(s,i)}return r}function me(e,t){let o=e.createVertexArray(),s=e.createBuffer(),r=e.createBuffer();e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t.data),e.STATIC_DRAW);function n(i,l,f,c,a){e.enableVertexAttribArray(i),e.vertexAttribPointer(i,l,e.FLOAT,!1,f*4,c*4),e.vertexAttribDivisor(i,a)}return n(0,3,10,0,0),n(1,3,10,3,0),n(2,3,10,6,0),n(3,1,10,9,0),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,576*4,e.DYNAMIC_DRAW),n(4,4,9,0,1),n(5,3,9,4,1),n(6,2,9,7,1),e.bindVertexArray(null),{vao:o,buffer:s,instances:r,count:t.data.length/10,attrs:new Float32Array(576),num:0}}function ge(e,t){let o=e.num++*9,s=t?[t.x,t.y,Math.cos(t.a),Math.sin(t.a),...ee(ne[t.paint]),+t.braking,+t.reverse]:[0,0,1,0,1,1,1,0,0];e.attrs.set(s,o)}function ye(e,t){!t.num||!t.count||(e.bindVertexArray(t.vao),e.bindBuffer(e.ARRAY_BUFFER,t.instances),e.bufferSubData(e.ARRAY_BUFFER,0,t.attrs,0,t.num*9),e.drawArraysInstanced(e.TRIANGLES,0,t.count,t.num),t.num=0)}function fn(e,t){let o=t*3/4,s=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,s);for(let[n,i]of[[e.RGBA8,e.COLOR_ATTACHMENT0],[e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT]]){let l=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,l),e.renderbufferStorage(e.RENDERBUFFER,n,t,o),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,l)}if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Camera buffers");e.bindFramebuffer(e.FRAMEBUFFER,null);let r=new Uint8Array(t*o*4);return{fb:s,w:t,h:o,pix:r,frame:new ImageData(new Uint8ClampedArray(r.buffer),t,o)}}function wo(e,t,o){e.activeTexture(e.TEXTURE0+t);let s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),o&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,256,256,0,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(e.TEXTURE_2D)),s}function ko(e,t,o){o?e.uniform4f(t,o.x,o.y,Math.cos(o.a),Math.sin(o.a)):e.uniform4f(t,300,300,1,0)}function Eo(e,t,o){e.useProgram(t.p),e.uniform3fv(t.eye,o.eye),e.uniform3fv(t.F,o.f),e.uniform3fv(t.R,o.r),e.uniform3fv(t.U,o.u),e.uniform2f(t.tangents,o.tx,o.ty)}var qt=class{constructor(t,o){let s=t.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"low-power"});if(!s)throw Error("WebGL 2");this.gl=s,this.lot=vo(s,yo,bo),this.solid=vo(s,mo,go),this.cars=Array.from({length:6},(r,n)=>me(s,se(n%3,n>=3))),this.backdrop=me(s,he()),this.line=me(s,new j),this.ped=[],this.map=wo(s,0),wo(s,1,xo()),this.small=fn(s,2*ut),this.display=o,this.stage=document.createElement("canvas"),this.stage.width=2*ut,this.stage.height=2*Ot,this.ctx=this.stage.getContext("2d",{alpha:!1}),s.useProgram(this.lot.p),s.uniform1i(this.lot.asphalt,0),s.uniform1i(this.lot.noiseTex,1),s.clearColor(.95,.95,.95,1)}reset(t){let o=this.gl;this.actors=[...t.parked,t.ego],t.lead&&this.actors.push(t.lead),this.sensorKey="",this.lastTrail=-1;let s=t.cfg.seed;s!==this.tag&&(this.tag=s,o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.map),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,de(t.parked)),o.generateMipmap(o.TEXTURE_2D))}updateTrail(t){if(this.lastTrail===t.length)return;this.lastTrail=t.length;let o=new j;for(let r=1;r<t.length;r++){let[n,i]=t[r-1],[l,f]=t[r],c=Math.hypot(l-n,f-i),a=.047*(i-f)/c,h=.047*(l-n)/c;o.quad([n+a,i+h,.024],[n-a,i-h,.024],[l-a,f-h,.024],[l+a,f+h,.024],2390271,8)}let s=this.gl;s.bindBuffer(s.ARRAY_BUFFER,this.line.buffer),s.bufferData(s.ARRAY_BUFFER,new Float32Array(o.data),s.DYNAMIC_DRAW),this.line.count=o.data.length/10}draw(t,o,s,r){let n=this.gl,i=this.lot;Eo(n,i,o),n.uniform2f(i.goal,t.goal.x,t.goal.y),n.uniform1i(i.spectator,s&&t.selected),ko(n,i.ego,t.ego),ko(n,i.lead,t.lead),n.bindVertexArray(null),n.disable(n.DEPTH_TEST),n.drawArrays(n.TRIANGLES,0,3),n.enable(n.DEPTH_TEST),Eo(n,this.solid,o),s&&r&&t.history.length>1&&(this.updateTrail(t.history),ge(this.line),ye(n,this.line)),o.f[2]>-.75&&(ge(this.backdrop),ye(n,this.backdrop));for(let l of this.actors){let f=o.detail(l.x,l.y);f>=0&&ge(this.cars[l.kind+3*f],l)}for(let l of this.cars)ye(n,l);for(let l of t.people){if(o.detail(l.x,l.y)<0)continue;let f=Et(l),c=this.ped[f]??=me(n,oe(f));ge(c,l),ye(n,c)}}main(t,o){let s=this.gl,{width:r,height:n}=s.canvas,i=xe(t,r/n,o);return s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,r,n),s.clear(s.DEPTH_BUFFER_BIT),this.draw(t,i,!0,o.trail),i}capture(t,o=!0){let s=this.gl,r=t.ego,n=t.lead,i=[r.x,r.y,r.a,+r.braking,+r.reverse,n?.x,n?.braking,...t.people.map(d=>[d.id,d.x,d.y,Et(d)])].join(":");if(i===this.sensorKey)return this.rgb;this.sensorKey=i;let{fb:l,w:f,h:c,pix:a,frame:h}=this.small;s.bindFramebuffer(s.FRAMEBUFFER,l),s.clear(s.DEPTH_BUFFER_BIT);let x=Rt(t.ego);for(let d=0;d<4;d++)s.viewport((d&1)*f/2,d<2?c/2:0,f/2,c/2),this.draw(t,x[d],!1,!1);return s.readPixels(0,0,f,c,s.RGBA,s.UNSIGNED_BYTE,a),s.bindFramebuffer(s.FRAMEBUFFER,null),this.rgb=ue({data:a,width:f}),o&&this.display&&(this.ctx.putImageData(h,0,0),this.display(this.stage,f,c)),this.rgb}};var{max:K,min:rt,floor:Mo,ceil:be,sin:dn,cos:hn,hypot:un}=Math;function Ao(e,t,o){return 4278190080|rt(255,K(0,e))|rt(255,K(0,t))<<8|rt(255,K(0,o))<<16}function Tt(e){let t=e.data,o=[],s=[],r=new Map;for(let n=0;n<t.length;n+=30){for(let a=n;a<n+30;a+=10){let h=t[a]+"/"+t[a+1]+"/"+t[a+2];r.has(h)||(r.set(h,o.length),o.push(t[a],t[a+1],t[a+2])),s.push(r.get(h))}let i=t[n+3]+t[n+13]+t[n+23],l=t[n+4]+t[n+14]+t[n+24],f=t[n+5]+t[n+15]+t[n+25],c=un(i,l,f)||1;s.push(i/c,l/c,f/c,t[n+6]*255,t[n+7]*255,t[n+8]*255,t[n+9])}return{xyz:new Float32Array(o),screen:new Float32Array(o.length),faces:new Float32Array(s)}}var Ht=class{constructor(t,o){this.w=t,this.h=o,this.frame=new ImageData(t,o),this.rgba=new Uint32Array(this.frame.data.buffer),this.depth=new Float32Array(t*o)}triangle(t,o,s,r,n,i,l,f,c,a){let{w:h,h:x,rgba:d,depth:u}=this;if(o>n){let R=t;t=r,r=R,R=o,o=n,n=R,R=s,s=i,i=R}if(n>f){let R=r;r=l,l=R,R=n,n=f,f=R,R=i,i=c,c=R}if(o>n){let R=t;t=r,r=R,R=o,o=n,n=R,R=s,s=i,i=R}let p=K(0,be(o)),m=rt(x,be(f));if(p>=m)return;let v=(l-t)/(f-o),w=(c-s)/(f-o),E=(r-t)/(n-o),T=(i-s)/(n-o),F=(l-r)/(f-n),M=(c-i)/(f-n);for(let R=p;R<m;R++){let y=t+(R-o)*v,C=s+(R-o)*w,g=R<n?t+(R-o)*E:r+(R-n)*F,b=R<n?s+(R-o)*T:i+(R-n)*M;if(y>g){let U=y;y=g,g=U,U=C,C=b,b=U}let P=K(0,be(y)),I=rt(h,be(g));if(P>=I)continue;let S=(b-C)/(g-y),B=C+(P-y)*S,D=P+R*h;for(let U=P;U<I;U++,D++,B+=S)B>u[D]&&(u[D]=B,d[D]=a)}}clipped(t,o,s,r,n){let i=[];for(let[l,f]of[[o,s],[s,r],[r,o]]){let c=t[l+2],a=t[f+2],h=c>0;if(h&&i.push([t[l],t[l+1],c]),h!==a>0){let x=h?1/c:c+.06,d=a>0?1/a:a+.06,u=(.06-x)/(d-x),p=m=>{let v=((m?this.h:this.w)-1)/2;return v+(t[l+m]-v)*((h?x/.06:1)*(1-u))+(t[f+m]-v)*((a>0?d/.06:1)*u)};i.push([p(0),p(1),1/.06])}}for(let l=2;l<i.length;l++)this.triangle(...i[0],...i[l-1],...i[l],n)}draw(t,o,s){let{xyz:r,screen:n,faces:i}=t,{eye:l,r:f,u:c,f:a,tx:h,ty:x}=this.camera,d=this.w,u=this.h,p=d/(2*h),m=u/(2*x),v=hn(o.a),w=dn(o.a),E=o.x-l[0],T=o.y-l[1],F=-l[2];for(let M=0;M<r.length;M+=3){let R=E+v*r[M]-w*r[M+1],y=T+w*r[M]+v*r[M+1],C=F+r[M+2],g=R*a[0]+y*a[1]+C*a[2],b=1/K(.06,g);n[M]=d*.5-.5+p*(R*f[0]+y*f[1])*b,n[M+1]=u*.5-.5+m*(R*c[0]+y*c[1]+C*c[2])*b,n[M+2]=g<.06?g-.06:b}for(let M=0;M<i.length;M+=10){let R=i[M],y=i[M+1],C=i[M+2],g=n[R+2],b=n[y+2],P=n[C+2];if(K(g,b,P)<=0)continue;let I=n[R],S=n[y],B=n[C],D=n[R+1],U=n[y+1],Ae=n[C+1];if(K(I,S,B)<0||rt(I,S,B)>d||K(D,U,Ae)<0||rt(D,U,Ae)>u)continue;let qo=v*i[M+3]-w*i[M+4],Ho=w*i[M+3]+v*i[M+4],zt=i[M+5],Ke=K(0,.502*qo-.363*Ho+.785*zt),ot=i[M+9],Ve=i[M+6],Je=i[M+7],Qe=i[M+8],ft=.654+.34*Ke+.104*zt,wt=0;ot===1?(Ve=s[0],Je=s[1],Qe=s[2],ft=.57+.48*Ke+.14*zt,wt=13+12*zt):ot===2?(ft=1,wt=13+26*zt):(ot===8||ot===5||ot===6||ot===7)&&(ft=1,(ot===6&&o.braking||ot===7&&o.reverse)&&(ft=1.34,wt=9));let Ze=Ao(Ve*ft+wt,Je*ft+wt,Qe*ft+wt);rt(g,b,P)<=0?this.clipped(n,R,y,C,Ze):this.triangle(I,D,g,S,U,b,B,Ae,P,Ze)}}background(t,o,s){this.camera=t;let{w:r,h:n,rgba:i,depth:l}=this,{eye:f,r:c,u:a,f:h,tx:x,ty:d}=t;l.fill(0);for(let u=0;u<n;u++){let p=d*((u+.5)*2/n-1),m=h[2]+p*a[2];if(m>=-.001){i.fill(Ao(210-166*m,225-120*m,236-57*m),u*r,(u+1)*r);continue}let v=-f[2]/m,w=v*x*2*c[0]/r,E=v*x*2*c[1]/r,T=f[0]+v*(h[0]+p*a[0])-w*(r-1)/2,F=f[1]+v*(h[1]+p*a[1])-E*(r-1)/2;for(let M=u*r,R=M+r;M<R;M++,T+=w,F+=E){let y=Mo((T+20)*32),C=Mo((F+16)*32),g=y<0||C<0||y>=2048||C>=1024?4291283920:o[2048*C+y];if(s){let b=K(Math.abs(T-s.x)-1.45,Math.abs(F-s.y)-2.47);b<.043&&(g=b>-.043?4284647944:4291354027)}i[M]=g}}}};var Ro={x:0,y:0,a:0},pn=ne.map(e=>[e>>16&255,e>>8&255,e&255]);function To(e){let t=new j,o=e.length/2,s=e.width/2;for(let r=0;r<4;r++){let l=function(f){let c=f*Math.PI/12,a=Math.cos(c),h=Math.sin(c);return[(o+.17-.064*r)*Math.sign(a)*Math.abs(a)**.34,(s+.15-.059*r)*Math.sign(h)*Math.abs(h)**.34,i]},n=[12894141,11249316,10065046,7697784][r],i=r*.003;for(let f=0;f<24;f++)t.tri([0,0,i],l(f),l(f+1),n,8)}return Tt(t)}function xn(e){let t=new j;for(let o=1;o<e.length;o++){let[s,r]=e[o-1],[n,i]=e[o],l=Math.hypot(s-n,r-i),f=.055*(r-i)/l,c=.055*(n-s)/l;t.quad([s-f,r-c,.038],[n-f,i-c,.038],[n+f,i+c,.038],[s+f,r+c,.038],1668598,8)}return Tt(t)}var ve=class{constructor(t,o){this.software=!0,this.canvas=t,this.display=o,this.ctx=t.getContext("2d",{alpha:!1}),this.stage=document.createElement("canvas"),this.stage.width=960,this.stage.height=860,this.sctx=this.stage.getContext("2d",{alpha:!1}),this.cars=Array.from({length:6},(s,r)=>Tt(se(r%3,r>=3))),this.scene=Tt(he()),this.ped=[],this.small=new Ht(ut,Ot),this.widePixels=new Uint32Array(ut*Ot*4)}reset(t){this.key="",this.lastTrail=-1;let o=t.cfg.seed;if(o!==this.tag){let s=de(t.parked);this.floor=new Uint32Array(s.getContext("2d").getImageData(0,0,2048,1024).data.buffer),this.tag=o}this.actors=[t.ego,...t.parked],t.lead&&this.actors.push(t.lead),this.carShadow=To(t.ego),t.lead&&(this.leadShadow=To(t.lead))}render(t,o,s,r=!1,n=!1){o.background(s,this.floor,r&&t.selected?t.goal:null),s.f[2]>-.75&&o.draw(this.scene,Ro),n&&t.history.length>1&&(this.lastTrail!==t.history.length&&(this.history=xn(t.history),this.lastTrail=t.history.length),o.draw(this.history,Ro));for(let i of this.actors){let l=s.detail(i.x,i.y);l<0||((i===t.ego||i===t.lead)&&o.draw(i===t.ego?this.carShadow:this.leadShadow,{x:i.x-.24,y:i.y+.19,a:i.a}),o.draw(this.cars[i.kind+(l&&r?3:0)],i,pn[i.paint]))}for(let i of t.people){if(s.detail(i.x,i.y)<0)continue;let l=Et(i);o.draw(this.ped[l]??=Tt(oe(l)),i)}}main(t,o){let{width:s,height:r}=this.canvas,n=Math.min(1,900/s,820/r,Math.sqrt(365e3/(s*r))),i=Math.round(s*n),l=Math.round(r*n);(this.mainBuffer?.w!==i||this.mainBuffer.h!==l)&&(this.mainBuffer=new Ht(i,l));let f=xe(t,s/r,o);return this.render(t,this.mainBuffer,f,!0,o.trail),this.sctx.putImageData(this.mainBuffer.frame,0,0),this.ctx.setTransform(1,0,0,-1,0,r),this.ctx.drawImage(this.stage,0,0,i,l,0,0,s,r),f}capture(t,o=!0){let s=t.ego,r=t.lead,n=[s.x,s.y,s.a,+s.braking,+s.reverse,r?.x,r?.braking,...t.people.map(h=>[h.id,h.x,h.y,Et(h)])].join(":");if(n===this.key)return this.rgb;this.key=n;let i=this.widePixels,l=Rt(t.ego),f=this.small,{w:c,h:a}=f;for(let h=0;h<4;h++){this.render(t,f,l[h]);let x=(h&1)*c,d=h<2?a:0;o&&this.sctx.putImageData(f.frame,x,d);for(let u=0;u<a;u++)i.set(f.rgba.subarray(u*c,(u+1)*c),2*c*(u+d)+x)}return this.rgb=ue({data:new Uint8Array(i.buffer),width:c*2}),o&&this.display&&this.display(this.stage,2*c,2*a),this.rgb}};var Gt=class{states=[];constructor(t){this.sim=t,this.remember()}update(){this.states.pop(),this.remember()}remember(){let t=this.sim,o=t.policy,s={people:t.people.map(n=>({...n})),serial:t.serial,choices:t.choices,vision:t.vision,ego:{...t.ego},lead:t.lead&&{...t.lead},action:t.action.slice(),imu:t.imu.slice(),time:t.time,settled:t.settled,plans:t.plans,result:t.result,error:t.error,traffic:t.traffic},r=structuredClone(o.core);this.states.push({world:s,core:r,prev:o.prev.slice(),length:t.history.length,events:t.events.length})}preview(t){let o=Math.max(0,Math.min(t,this.states.length-1)),{world:s,core:r,prev:n,length:i}=this.states[o],l=this.sim,f=Object.assign(Object.create(Object.getPrototypeOf(l.policy)),l.policy,{core:r,prev:n});return Object.assign(Object.create(Object.getPrototypeOf(l)),l,s,{policy:f,history:l.history.slice(0,i)})}rewind(t){let o=this.sim,s=o.policy,r=Math.max(0,Math.min(t,this.states.length-1)),{world:n,core:i,prev:l,length:f,events:c}=this.states[r];Object.assign(o,n,{people:n.people.map(a=>({...a})),ego:{...n.ego},lead:n.lead&&{...n.lead},action:n.action.slice(),imu:n.imu.slice()}),Object.assign(s.core,structuredClone(i)),s.prev=l.slice(),o.history.length=f,o.events.length=c,this.states.length=r+1}};var{cos:pt,sin:xt,abs:mn,hypot:_e,min:gn,max:Fo}=Math,yn="http://www.w3.org/2000/svg";function Ft(e,t){let o=document.createElementNS(yn,e);return o.setAttribute("class",t),o}function bn(e,t,o,s,r){let n=e.goal,i=e.policy.path||e.forecast,l=n.side,f=0,c=1/0,a=i.map(([d,u,p,,m],v)=>{let w=n.x+pt(n.a)*(d-1.5)-xt(n.a)*u*l+1.5*pt(n.a+p*l),E=n.y+xt(n.a)*(d-1.5)+pt(n.a)*u*l+1.5*xt(n.a+p*l),T=_e(e.ego.x-w,e.ego.y-E);m===+e.action[3]&&T<c&&(c=T,f=v);let[F,M,R]=t.project(w,E,.02);return{x:F*o,y:M*s,d:R,dist:T,phase:m}}),h=["",""],x=null;for(let d=f;d<a.length;d+=2){let u=a[d];if(u.dist<2.42||u.d<.2||_e(u.x,u.y)>o*5){x=null;continue}let p=u.phase;x&&p!==x.phase&&(h[p]+="M"+x.x.toFixed(1)+" "+x.y.toFixed(1)),h[p]+=(x?"L":"M")+u.x.toFixed(1)+" "+u.y.toFixed(1),x=u}for(let d=0;d<2;d++)r[d].setAttribute("d",h[d])}function Co(e,t){let o=e("stage"),s=[Ft("path","forth"),Ft("path","back")];e("routes").append(...s);let r="",n=[],i=[];function l(c){let a=c.slots.map(h=>h.id).join();a!==r&&(r=a,e("zones").replaceChildren(),e("choices").replaceChildren(),n=c.slots.map(h=>{let x=Ft("polygon","zone");e("zones").append(x);let d=document.createElement("button");return d.type="button",d.dataset.bay=h.id,d.className="spot",d.textContent=h.id,d.onclick=()=>t.pick(h.id),d.addEventListener("mouseenter",()=>x.classList.add("over")),d.addEventListener("mouseleave",()=>x.classList.remove("over")),e("choices").append(d),{shape:x,button:d}}))}function f(c,a,h){let x=o.clientWidth,d=o.clientHeight,u=c.time===0&&!t.placing(),p=a.f[2]<-.61;l(c);for(let v=0;v<c.slots.length;v++){let w=c.slots[v],{button:E,shape:T}=n[v],F=c.selected&&c.goal.id===w.id,[M,R,y]=a.project(w.x,w.y,.025),C=p&&y>.01&&M>.042&&M<.958&&R>.08&&R<.95&&(u||F&&_e(c.ego.x-w.x,c.ego.y-w.y)>2.37);if(E.hidden=!C,E.disabled=!u,E.setAttribute("aria-pressed",F),E.setAttribute("aria-label",t.tr("bay")+" "+w.id),E.style.left=M*100+"%",E.style.top=R*100+"%",T.style.display=C&&!F?"":"none",C&&!F){let g=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,P])=>{let[I,S]=a.project(w.x+b*1.43,w.y+P*2.455,.025);return(I*x).toFixed(1)+","+(S*d).toFixed(1)});T.setAttribute("points",g.join(" "))}}let m=h.trail&&p&&c.selected&&!c.result&&!!(c.forecast||c.policy.path);e("routes").style.display=m?"":"none",m&&bn(c,a,x,d,s);for(let v=0;v<Fo(i.length,c.people.length);v++){i[v]||(i.push(Ft("polygon","pedRing")),e("rings").append(i[v]));let w=c.people[v],E=i[v];if(E.style.display=w&&p?"":"none",!w||!p)continue;let T=[];for(let F=0;F<24;F++){let M=F*Math.PI/12,[R,y]=a.project(w.x+.48*pt(M),w.y+.48*xt(M),.01);T.push((R*x).toFixed(1)+","+(y*d).toFixed(1))}E.setAttribute("points",T.join(" "))}}return f}function Po(e){let t=e.map(({el:s})=>{let r=document.createElement("div");return r.className="boxes",s.append(r),r}),o;return s=>{if(o!==s.vision.tracks){o=s.vision.tracks;for(let r=0;r<e.length;r++){let n=e[r],i=t[r],l=0;for(let f of o)if(f.id===n.index&&f.hazard){let[c,a,h,x]=f.box,d=i.children[l++]||document.createElement("i");d.style.left=Fo(0,c-.02)*100+"%",d.style.top=a*100+"%",d.style.width=(h+.04)*100+"%",d.style.height=gn(1,x-a)*100+"%",d.parentNode||i.append(d)}for(;i.childElementCount>l;)i.lastChild.remove();n.el.classList.toggle("warn",l>0)}}}}function So(e){let t=Rt({x:0,y:0,a:0})[3],o=Ft("svg","guide");o.setAttribute("viewBox","0 0 400 300"),o.setAttribute("aria-hidden","true");let s=["near","medium","far"].map(n=>Ft("path",n));o.append(...s),e.append(o);let r;return n=>{let[,,i,l]=n.action,f=Math.round(i*85)/85,c=l&&!n.result;if(o.style.display=c?"":"none",!c||f===r)return;r=f;let a=Math.sign(f)*ae(mn(f),re,ie);function h(d,u){let p=-a*d,m=(a?xt(p)/a:-d)-1.5,v=a?(1-pt(p))/a:0,[w,E]=t.project(m-.84*pt(p)-u*xt(p),v-.84*xt(p)+u*pt(p));return(w*400).toFixed(1)+" "+(E*300).toFixed(1)}let x=[.18,.65,1.55,3.2];for(let d=0;d<s.length;d++){let u="";for(let p of[-1,1]){for(let m=0;m<=8;m++)u+=(m?"L":"M")+h(x[d]+(x[d+1]-x[d])*m/8,p*1.01);u+="L"+h(x[d+1],p*.69)}s[d].setAttribute("d",u)}}}const ICONS = {
  Download: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>',
  Copy: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  Check: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  Link2: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/></svg>'
};

function makeIcon(name) {
  const tpl = document.createElement('template');
  tpl.innerHTML = ICONS[name];
  return tpl.content.firstElementChild;
}

function Io(e, t, o, s) {
  let r = Co(e, s),
    n = null,
    i = e("view"),
    l = e("stage"),
    f = e("player"),
    c = { trail: !0 },
    a = new Map(),
    h,
    x = !1,
    d = 1,
    u = null,
    p;

  function m() {
    let g = e("drop"),
      b = h && u && h.ground(...u);
    g.hidden = !b || !s.placing();
    i.classList.toggle("aim", !!b && !s.placing() && !!s.slotAt({ x: b[0], y: b[1] }));
    if (!g.hidden) {
      g.style.left = u[0] * 100 + "%";
      g.style.top = u[1] * 100 + "%";
      g.classList.toggle("blocked", !Pe(p, { x: b[0], y: b[1] }));
    }
  }

  function v() {
    u = null;
    m();
  }
  i.addEventListener("pointerleave", v);
  i.addEventListener("pointercancel", v);

  function w() {
    for (let g of ["follow", "top", "trail"]) {
      e(g).setAttribute("aria-pressed", g === "trail" ? c.trail : c.view === g);
    }
    e("hint").classList.add("gone");
    t();
  }

  function E(g = "home") {
    for (let b of ["x", "y", "yaw", "pitch", "zoom"]) delete c[b];
    c.view = g;
    if (g === "top") c.pitch = -Math.PI / 2;
    w();
  }

  function T() {
    let g = l.clientWidth * l.clientHeight,
      b = Math.min(devicePixelRatio, 1.85, Math.sqrt(123e4 / Math.max(1, g))) * d,
      P = Math.max(2, Math.round(l.clientWidth * b)),
      I = Math.max(2, Math.round(l.clientHeight * b));
    if (P !== i.width || I !== i.height) {
      i.width = P;
      i.height = I;
      t();
    }
  }

  let F = g => {
    c.zoom = X((c.zoom || 1) * g, 0.34, 2.05);
    w();
  };

  function M(g) {
    let b = i.getBoundingClientRect();
    return [(g.clientX - b.x) / b.width, (g.clientY - b.y) / b.height];
  }

  function R() {
    let [g, b] = [...a.values()];
    return Math.hypot((g[0] - b[0]) * i.clientWidth, (g[1] - b[1]) * i.clientHeight);
  }

  i.addEventListener("pointerdown", g => {
    v();
    n = a.size || g.button !== 0 ? null : [g.clientX, g.clientY];
    i.setPointerCapture(g.pointerId);
    a.set(g.pointerId, M(g));
  });

  i.addEventListener("pointermove", g => {
    let b = a.get(g.pointerId);
    if (!b && g.pointerType === "mouse") {
      u = M(g);
      m();
    }
    if (!b || !h || (n && Math.hypot(n[0] - g.clientX, n[1] - g.clientY) < 5)) return;
    n = null;
    let P = M(g);
    if (a.size >= 2) {
      let I = R();
      a.set(g.pointerId, P);
      if (I > 4) F(I / Math.max(R(), 3));
      return;
    }
    a.set(g.pointerId, P);
    if (g.shiftKey || g.buttons === 2) {
      let I = h.ground(...b),
        S = h.ground(...P);
      if (I && S) {
        c.x = X((c.x || 0) + I[0] - S[0], -12, 20);
        c.y = X((c.y || 0) + I[1] - S[1], -7, 7);
      }
    } else {
      c.yaw = (c.yaw || 0) - (P[0] - b[0]) * 4.4;
      c.pitch = X((c.pitch ?? (c.view === "follow" ? -0.51 : -1.24)) - (P[1] - b[1]) * 2.1, -Math.PI / 2, -0.18);
      if (c.view === "top") c.view = "home";
    }
    w();
  });

  i.addEventListener("pointerup", g => {
    if (!h || !n || g.button !== 0 || a.size !== 1) return;
    n = null;
    let b = h.ground(...M(g));
    if (b) s.tap({ x: b[0], y: b[1] });
  });

  for (let g of ["pointerup", "pointercancel", "lostpointercapture"]) {
    i.addEventListener(g, b => a.delete(b.pointerId));
  }
  i.oncontextmenu = g => g.preventDefault();
  i.ondblclick = () => {
    if (!s.placing()) E();
  };
  i.addEventListener("wheel", g => {
    g.preventDefault();
    F(Math.exp(X(g.deltaY, -120, 120) * 0.00145));
  }, { passive: !1 });

  e("trail").onclick = () => {
    c.trail = !c.trail;
    w();
  };
  for (let g of ["top", "follow", "home"]) {
    e(g).onclick = () => E(c.view === g ? "home" : g);
  }

  function y(g) {
    x = g;
    f.classList.toggle("expanded", x);
    document.body.classList.toggle("locked", x);
    e("full").dataset.tip = x ? "exit" : "full";
    e("full").setAttribute("aria-pressed", String(x));
    o();
    T();
  }

  e("full").onclick = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    if (x) {
      y(!1);
      return;
    }
    try {
      await f.requestFullscreen();
    } catch {
      y(!0);
    }
  };
  document.addEventListener("fullscreenchange", () => y(document.fullscreenElement === f));
  document.addEventListener("keydown", g => {
    if (g.key === "Escape" && x && !document.fullscreenElement) y(!1);
  });
  new ResizeObserver(T).observe(l);
  T();

  return {
    resize(g) {
      d = g;
      T();
    },
    reset: E,
    render(g, b) {
      p = b;
      h = g.main(b, c);
      m();
      r(b, h, c);
    }
  };
}

async function copyText(text, container) {
  try {
    await navigator.clipboard.writeText(text);
    return !0;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.readOnly = !0;
    ta.className = "clipboard";
    (container || document.body).append(ta);
    ta.select();
    let ok = !1;
    try {
      ok = document.execCommand("copy");
    } catch {}
    ta.remove();
    return ok;
  }
}

function zo(e, t, o, s, r) {
  let n = e("modal"),
    i = e("content"),
    l = null,
    cache = {};

  function el(tag, text, cls) {
    let m = document.createElement(tag);
    if (text) m.textContent = text;
    if (cls) m.className = cls;
    return m;
  }

  function openModal(titleKey, wide = !1) {
    l = r();
    n.classList.toggle("wide", wide);
    e("heading").textContent = t(titleKey);
    i.replaceChildren();
    if (!n.open) n.showModal();
    e("close").focus();
  }

  e("close").onclick = () => n.close();
  n.addEventListener("close", () => {
    l?.();
    l = null;
  });
  n.onclick = d => {
    if (d.target !== n) return;
    let u = n.getBoundingClientRect();
    if (d.clientX < u.x || d.clientX > u.right || d.clientY < u.y || d.clientY > u.bottom) n.close();
  };

  e("viewCode").onclick = () => {
    openModal("code", !0);
    const bar = el("div", "", "codebar");
    const btnJs = el("button", "JavaScript · 7,896 B");
    btnJs.type = "button";
    const btnPy = el("button", "Python · 7,966 B");
    btnPy.type = "button";
    const dl = el("a", "", "tool");
    dl.id = "download";
    dl.title = t("downloadCode");
    dl.setAttribute("aria-label", t("downloadCode"));
    dl.append(makeIcon("Download"));
    const cp = el("button", "", "tool");
    cp.type = "button";
    cp.title = t("copyCode");
    cp.setAttribute("aria-label", t("copyCode"));
    cp.append(makeIcon("Copy"));
    bar.append(btnJs, btnPy, dl, cp);

    const pre = el("pre", "…");
    pre.id = "source";
    pre.tabIndex = 0;
    i.append(bar, pre);

    let activeExt = "js";
    async function loadTab(ext) {
      activeExt = ext;
      btnJs.setAttribute("aria-pressed", String(ext === "js"));
      btnPy.setAttribute("aria-pressed", String(ext === "py"));
      const file = "policy." + ext;
      dl.href = file;
      dl.download = file;
      cp.disabled = !0;
      cp.replaceChildren(makeIcon("Copy"));
      pre.textContent = "…";
      try {
        if (!cache[ext]) {
          const resp = await fetch(file);
          if (!resp.ok) throw new Error();
          cache[ext] = await resp.text();
        }
        if (activeExt !== ext || !n.open) return;
        const src = cache[ext];
        const bytes = new TextEncoder().encode(src).length.toLocaleString("en-US");
        (ext === "js" ? btnJs : btnPy).textContent = (ext === "js" ? "JavaScript · " : "Python · ") + bytes + " B";
        pre.textContent = src;
        pre.scrollTop = 0;
        cp.disabled = !1;
        cp.onclick = async () => {
          if (await copyText(src, n)) cp.replaceChildren(makeIcon("Check"));
        };
      } catch {
        pre.textContent = t("codeErr");
      }
    }
    btnJs.onclick = () => loadTab("js");
    btnPy.onclick = () => loadTab("py");
    loadTab("js");
  };

  e("share").onclick = () => {
    openModal("shareTitle", !1);
    const row = el("div", "", "copyrow");
    const inp = el("input");
    inp.readOnly = !0;
    inp.value = location.href;
    inp.setAttribute("aria-label", "URL");
    inp.onclick = () => inp.select();
    const btn = el("button", "", "btn black");
    btn.type = "button";
    btn.append(makeIcon("Link2"), el("span", t("copy")));
    btn.onclick = async () => {
      if (await copyText(inp.value, n)) {
        btn.replaceChildren(makeIcon("Check"), el("span", t("copied")));
      } else {
        inp.select();
      }
    };
    row.append(inp, btn);
    i.append(row);
  };

  e("settings").onclick = e("edit").onclick = () => {
    openModal("edit", !1);
    let d = o(),
      u = el("form"),
      p = el("label", t("seedLabel")),
      m = el("input");
    m.type = "number";
    m.min = 1;
    m.max = 9999;
    m.required = !0;
    m.value = d.seed;
    m.id = "seedEdit";
    p.append(m);
    u.append(p);
    let v = {};
    for (let [F, [M, R]] of Object.entries(ze)) {
      let y = el("label", t(F)),
        C = el("input"),
        g = el("output");
      C.type = "range";
      C.name = F;
      C.min = M;
      C.max = R;
      C.step = ["angle", "distance"].includes(F) ? 1 : 0.1;
      C.value = d[F];
      C.oninput = () => (g.value = C.value + (F === "angle" ? "°" : " m"));
      C.oninput();
      v[F] = C;
      y.append(C, g);
      y.hidden = (F === "gap" || F === "distance") && d.traffic === "free";
      u.append(y);
    }
    let w = el("div", "", "actions"),
      E = el("button", t("reset"), "btn"),
      T = el("button", t("apply"), "btn black");
    E.type = "button";
    E.onclick = () => {
      m.value = it.seed;
      for (let [F, M] of Object.entries(v)) {
        M.value = it[F];
        M.oninput();
      }
    };
    w.append(E, T);
    u.append(w);
    i.append(u);
    u.onsubmit = F => {
      F.preventDefault();
      let M = { seed: +m.value };
      for (let [R, y] of Object.entries(v)) M[R] = +y.value;
      l = null;
      n.close();
      s(M, !1);
    };
  };
}

const vn = {
  title: ["智能泊车", "PARKING"],
  subtitle: ["本地运行 · 纯实时 RGB 视觉计算（无上帝视角）", "Runs locally · Vision-only from live RGB cameras"],
  rgbInput: ["RGB 输入", "RGB INPUT"],
  rgbTip: ["策略仅接收这 4 路实时 RGB 像素，无上帝视角坐标", "Live 4×RGB pixels fed to policy — no privileged state"],
  code: ["查看代码", "View code"],
  copyCode: ["复制", "Copy"],
  downloadCode: ["下载", "Download"],
  codeErr: ["代码加载失败", "Code unavailable"],
  policyBytes: ["策略字节数", "Policy bytes"],
  cameras: ["视觉输入", "Policy input"],
  bay: ["目标车位", "Target bay"],
  pickShort: ["请选择车位", "Select bay"],
  reselect: ["重新选位", "Reselect bay"],
  begin: ["开始", "Start"],
  chosen: ["准备", "Ready"],
  people: ["行人", "Walkers"],
  add: ["添加", "Add"],
  place: ["放置", "Place"],
  remove: ["清空行人", "Clear walkers"],
  placeHint: ["点击空地放置行人", "Click clear ground"],
  done: ["完成", "Done"],
  crowded: ["行人已达 6 人", "Up to 6 walkers"],
  occupied: ["请选远离车辆的空地", "Pick clear ground"],
  pedestrian: ["行人让行", "Yielding"],
  contact: ["发生接触", "Contact"],
  paused: ["已暂停", "Paused"],
  share: ["分享", "Share"],
  shareTitle: ["分享本局", "Share scene"],
  seed: ["种子", "SEED"],
  seedLabel: ["场景种子", "Seed"],
  shuffle: ["换一局", "Shuffle"],
  configure: ["起点", "Pose"],
  edit: ["场景设置", "Scene setup"],
  trail: ["路径与轨迹", "Plan & trail"],
  follow: ["跟车视角", "Chase view"],
  top: ["俯视视角", "Top view"],
  home: ["重置视角", "Reset view"],
  full: ["全屏", "Fullscreen"],
  exit: ["退出全屏", "Exit fullscreen"],
  hint: ["拖动旋转 · 滚轮缩放", "Drag to orbit · Scroll to zoom"],
  touch: ["单指旋转 · 双指缩放", "Drag to orbit · Pinch to zoom"],
  front: ["前视", "Front"],
  rear: ["后视", "Rear"],
  left: ["左视", "Left"],
  right: ["右视", "Right"],
  all: ["四路", "All"],
  smart: ["随挡", "Auto"],
  smartTip: ["随挡位自动切换前视与后视", "Switch front and rear with gear"],
  surround: ["环视相机", "Cameras"],
  motion: ["车辆状态", "Vehicle"],
  gas: ["油门", "Throttle"],
  brake: ["制动", "Brake"],
  steer: ["转向", "Steering"],
  scenario: ["交通", "Traffic"],
  traffic: ["前车", "Lead"],
  free: ["无前车", "Clear"],
  pass: ["驶离", "Leaves"],
  stop: ["挡路", "Stops"],
  script: ["自动", "Auto"],
  halt: ["停车", "Hold"],
  go: ["驶离", "Go"],
  auto: ["自动换局", "Auto-next"],
  restart: ["重新开始", "Replay"],
  step: ["单步", "Step"],
  pause: ["暂停", "Pause"],
  resume: ["继续", "Resume"],
  retry: ["重播", "Replay"],
  speed: ["仿真速度", "Speed"],
  seek: ["仿真进度", "Timeline"],
  ready: ["起步准备", "Ready"],
  drive: ["向前行驶", "Driving"],
  yield: ["让行等待", "Yielding"],
  reverse: ["倒车入位", "Reversing"],
  steady: ["停稳确认", "Settling"],
  hold: ["制动停车", "Braking"],
  success: ["泊车成功", "Parked"],
  blocked: ["持续让行", "Blocked"],
  collision: ["发生碰撞", "Collision"],
  timeout: ["超时", "Timed out"],
  waiting: ["60 秒仍在让行", "Blocked at 60 s"],
  interrupted: ["仿真结束", "Run ended"],
  close: ["关闭", "Close"],
  apply: ["应用", "Apply"],
  reset: ["默认", "Reset"],
  x: ["前后偏移", "Forward"],
  y: ["横向偏移", "Lateral"],
  angle: ["起始朝向", "Heading"],
  gap: ["前车间距", "Lead gap"],
  distance: ["前车行程", "Lead travel"],
  copied: ["已复制", "Copied"],
  copy: ["复制链接", "Copy link"],
  init: ["正在准备场景…", "Preparing scene…"],
  bad: ["无法启动，请刷新重试。", "Unable to start. Reload to try again."]
};

function De(e) {
  return t => vn[t]?.[e === "zh" ? 0 : 1] ?? t;
}

const k = e => document.getElementById(e),
  vt = e => [...document.querySelectorAll(e)],
  Yt = new URLSearchParams(location.search);

let et = Yt.get("lang") === "zh" ? "zh" : "en",
  z = De(et),
  Lo = e => z(e),
  G = (e, t) => {
    const node = k(e);
    if (node && node.textContent !== t) node.textContent = t;
  },
  yt = (e, t) => e.setAttribute("aria-pressed", String(t)),
  A,
  bt,
  tt,
  It,
  L,
  _ = !1,
  Bo,
  Ge = !1,
  Pt = 0,
  H = !1,
  Q = !0,
  St = !1,
  _o = 1,
  Xt = 0,
  Kt = 0,
  Do,
  je = !1,
  at = null,
  Ne = -1,
  We = "",
  Vt = "",
  mt = 1,
  Ct = 0;

const coarsePointer = matchMedia("(pointer:coarse)");

function Uo() {
  for (let e of vt("[data-tip]")) {
    e.title = z(e.dataset.tip);
    e.setAttribute("aria-label", e.title);
  }
  G("hintText", z(coarsePointer.matches ? "touch" : "hint"));
}

function jo() {
  z = De(et);
  document.documentElement.lang = et === "zh" ? "zh-CN" : "en";
  document.title = "CARD / " + z("title");
  k("lang").lastElementChild.textContent = et === "zh" ? "EN" : "中文";
  for (let e of vt("[data-t]")) e.textContent = z(e.dataset.t);
  Uo();
  Vt = "";
}

function Me() {
  let e = new URLSearchParams();
  if (et === "zh") e.set("lang", et);
  for (let [t, o] of Object.entries(A.cfg)) {
    if (t === "side" || (t === "bay" && !A.selected)) continue;
    if (t === "seed" || t === "bay" || o !== it[t]) e.set(t, o);
  }
  if (Yt.get("render") === "cpu") e.set("render", "cpu");
  history.replaceState(null, "", location.pathname + (e.size ? "?" + e : ""));
}

const Zt = vt(".feed").map(e => ({
    el: e,
    index: +e.dataset.cam,
    ctx: e.querySelector("canvas").getContext("2d", { alpha: !1 })
  })),
  wn = Po(Zt),
  kn = So(Zt.find(e => e.index === 3).el);
let Jt = !1;

function Ue(e, t, o) {
  for (let { index: s, ctx: r } of Zt) {
    r.setTransform(1, 0, 0, -1, 0, 300);
    r.drawImage(e, (s & 1) * t / 2, s < 2 ? o / 2 : 0, t / 2, o / 2, 0, 0, 400, 300);
  }
}

function we(e, t = !1) {
  at = e;
  Jt = t;
  yt(k("multi"), at == null);
  yt(k("smartCam"), Jt);
  for (let { el: o, index: s } of Zt) {
    o.hidden = at != null && at !== s;
    o.classList.toggle("expanded", at === s);
    yt(o, at === s);
  }
}

const En = ["gas", "brake", "steer"].map(e => [
  k(e).querySelector("i"),
  k(e).querySelector("output")
]);

function Ee(e) {
  let t = e.policy.tick + 1,
    o = e.action[3] ? "R" : "D";
  k("seek").max = e.limit * 30;
  k("seek").value = t;
  k("seek").style.setProperty("--progress", (t / (e.limit * 0.3)).toFixed(2) + "%");
  G("time", e.time.toFixed(1));
  G("velocity", (e.ego.speed * 3.6).toFixed(1));
  G("gear", o);
  k("gear").dataset.r = +e.action[3];

  for (let f = 0; f < 3; f++) {
    let c = Math.round(e.action[f] * 100),
      [a, h] = En[f];
    if (h.value !== c + "%" || !a.style.width) {
      h.value = c + "%";
      a.style.width = Math.abs(c) / (f === 2 ? 2 : 1) + "%";
      if (f === 2) a.style.left = 50 + Math.min(0, c / 2) + "%";
    }
  }
  if (Jt && at !== (e.action[3] ? 3 : 0)) we(e.action[3] ? 3 : 0, !0);
  kn(e);
  wn(e);

  if (e.time > 2.5) k("hint").classList.add("gone");

  let r = e.vision.tracks.some(f => f.hazard),
    n = [
      e.phase,
      e.vision.warning,
      r,
      H,
      e.traffic,
      et,
      e.time === 0,
      e.selected,
      e.people.length,
      e.goal.id,
      _
    ].join("/");
  if (Vt === n) return;
  Vt = n;

  let i = !e.time,
    l = e.selected
      ? i
        ? z("chosen") + " · " + e.goal.id
        : !H && !e.result
          ? z("paused")
          : z(e.phase)
      : z("pickShort");

  const player = k("player");
  player.dataset.state = e.result
    ? e.result === "success"
      ? "won"
      : "failed"
    : !e.selected || (!H && !i)
      ? "paused"
      : e.vision.warning || e.phase === "yield"
        ? "paused"
        : "live";

  G("phase", l);
  G("bay", e.selected ? e.goal.id : "—");
  G("peopleCount", String(e.people.length));
  k("hint").hidden = _;
  k("placing").hidden = !_;
  k("hazard").hidden = !e.vision.warning || !!e.result;

  const playMode = H ? "pause" : e.result ? "retry" : e.time ? "resume" : "begin";
  k("play").dataset.mode = H ? "pause" : e.result ? "replay" : "play";
  k("play").lastElementChild.textContent = z(playMode);
  k("play").disabled = !e.selected;
  k("restart").disabled = !e.selected || i;
  k("step").disabled = !e.selected || !!e.result;
  k("clearWalkers").disabled = !e.people.length || !!e.result;
  k("placeWalker").disabled = k("randomWalker").disabled = k("fullWalker").disabled = !!e.result;
  k("reselect").hidden = i;
  k("leadTools").hidden = !e.lead;
  k("seek").disabled = i;
  k("outcome").hidden = !e.result;

  if (e.result) {
    let f = k("outcome"),
      c = e.result === "success";
    f.dataset.fail = +!c;
    const detail = c
      ? Math.hypot(e.error.long, e.error.lat).toFixed(2) + " m · " + e.error.yaw.toFixed(1) + "°"
      : z(e.result === "blocked" ? "waiting" : "interrupted");
    f.lastElementChild.textContent = z(e.result) + " · " + detail;
  }

  for (let f of vt("[data-act]")) {
    f.disabled = !e.lead || !!e.result;
    yt(f, f.dataset.act === e.traffic);
  }
}

function Ye() {
  if (!je && !document.hidden) {
    je = !0;
    requestAnimationFrame(Tn);
  }
}

function Qt() {
  Q = !0;
  Ye();
}

function lt(e, t = !1) {
  let o = [
    e.people.length ? e.time : "",
    e.ego.x,
    e.ego.y,
    e.ego.a,
    e.ego.braking,
    e.ego.reverse,
    e.lead?.x,
    e.lead?.braking
  ].join(",");
  if (t || e.result || e.policy.tick - Ne >= 3) {
    L.capture(e);
    Ne = e.policy.tick;
  }
  if (Q || o !== We) {
    It.render(L, e);
    We = o;
    Q = !1;
  }
  Ee(e);
}

function Mn() {
  if (mt < 1) {
    mt = 1;
    It.resize(mt);
  }
  Ct = 0;
}

function ct(e) {
  clearTimeout(Do);
  H = e && A.selected;
  if (!H) Mn();
  Xt = Kt = 0;
  if (A) Ee(tt || A);
  Ye();
}

function Xe() {
  if (!A.selected) return;
  let e = L.capture(A),
    t = A.goal,
    o = A.ego,
    s = t.x - o.x,
    r = t.y - o.y,
    n = Math.cos(o.a),
    i = Math.sin(o.a),
    l = new He([s * n + r * i, r * n - s * i, ((t.a - o.a) * 180) / Math.PI]),
    f = [0, 0, 9.81, 0, 0, 0];
  for (let c = 0; c <= 30; c++) l.step(f, c % 3 === 0 ? e : null);
  A.forecast = l.P ? l.P.map((c, a) => [c[0], c[1], c[2], c[3], a >= l.s[4] ? 1 : 0]) : null;
}

function defaultBayForSeed(seed) {
  const slots = sn(seed);
  return slots[(seed * 5 + 1) % slots.length].id;
}

function gt(e = {}, t = !1) {
  tt = null;
  _ = !1;
  yt(k("placeWalker"), !1);
  k("stage").classList.remove("placement");
  let o = A?.cfg || {};
  let nextCfg = { ...o, bay: A?.selected ? o.bay : "", ...e };
  if (!("bay" in e) && !nextCfg.bay) {
    nextCfg.bay = defaultBayForSeed(nextCfg.seed || 74);
  }
  A = new Nt(He, nextCfg);
  Ge = !!A.cfg.points;
  Pt = A.serial;
  L.reset(A);
  Xe();
  bt = new Gt(A);
  We = Vt = "";
  Q = !0;
  G("seed", "#" + A.cfg.seed);
  for (let s of vt("[data-mode]")) yt(s, s.dataset.mode === A.cfg.traffic);
  if (!A.time) k("hint").classList.remove("gone");
  Me();
  ct(t);
  lt(A, !0);
}

function Oe(e = !1) {
  let t = Re(A.cfg.seed);
  let slots = sn(t.seed);
  t.bay = e ? slots[Math.floor(Math.random() * slots.length)].id : defaultBayForSeed(t.seed);
  gt(t, e);
}

function No(e) {
  if (_ || !A.choose(e)) return;
  Xe();
  bt = new Gt(A);
  Vt = "";
  Me();
  Qt();
}

function An(e) {
  clearTimeout(Bo);
  G("toast", z(e));
  k("toast").hidden = !1;
  Bo = setTimeout(() => (k("toast").hidden = !0), 2300);
}

function qe(e, t = !1) {
  if (A.result) return;
  if (t) {
    Ge = !1;
    A.people = [];
    if (!A.time) {
      A.cfg.points = "";
      A.choices = 0;
      A.serial = 0;
      Pt = 0;
    }
  } else if (!A.addPerson(e, e ? 0 : 1 + Math.floor(Math.random() * 999999998))) {
    An(A.people.length >= 6 ? "crowded" : "occupied");
    return;
  }
  if (!A.time) {
    Xe();
    Me();
  }
  bt.update();
  Q = !0;
  lt(A, !0);
}

function ke(e) {
  _ = e && !A.result;
  k("stage").classList.toggle("placement", _);
  yt(k("placeWalker"), _);
  if (_ && !A.time) It.reset();
  Qt();
}

function Wo(e) {
  if (!A || A.time || A.result) return;
  return A.slots.find(t => Math.abs(t.x - e.x) < 1.5 && Math.abs(t.y - e.y) < 2.52);
}

function Rn(e) {
  if (_) {
    qe(e);
    return;
  }
  let t = Wo(e);
  if (t) No(t.id);
}

function Oo() {
  if (A.result) return;
  if (Ge && !A.settled && A.phase !== "hold" && A.people.length === 0) {
    let e = A.policy.tick + 1,
      t = A.serial - Pt;
    if (
      ((t === 0 && Pt < 3 && e >= 240 && e <= 600) ||
        (t === 0 && Pt >= 3 && e >= 420 && e <= 720 && A.action[3]) ||
        (t === 1 && Pt < 2 && e >= 540 && e <= 780 && A.action[3])) &&
      e % 30 === 0
    ) {
      let s = $(A.cfg.seed * 31337 + e * 7919);
      A.addPerson(null, 1 + Math.floor(s() * 999999998));
    }
  }
  A.step(() => (Ne = A.policy.tick + 1, L.capture(A)));
  bt.remember();
  if (A.result) {
    ke(!1);
    ct(!1);
    if (St) {
      Do = setTimeout(() => {
        if (St && A.result && !document.hidden) Oe(!0);
      }, 2600);
    }
  }
}

function Tn(e) {
  je = !1;
  if (!A || document.hidden) return;
  if (H) {
    let t = Xt ? Math.max(0, e - Xt) : 0;
    t > 56 && t < 1500 ? Ct++ : (Ct = Math.max(0, Ct - 0.24));
    if (Ct > 10 && mt > 0.75) {
      mt = Math.max(0.75, mt - 0.13);
      It.resize(mt);
      Ct = 0;
    }
    Kt += Math.min(0.2, t * 0.001) * _o;
    Xt = e;
    let o = 0;
    for (; Kt >= O && o++ < 12 && H; ) {
      Kt -= O;
      Oo();
    }
    if (o || Q) lt(A);
    if (H) Ye();
  } else if (Q) {
    lt(tt || A);
  }
}

function Fn() {
  A.result ? gt({}, !0) : ct(!H);
}

function Cn() {
  k("lang").onclick = () => {
    et = et === "zh" ? "en" : "zh";
    jo();
    Ee(A);
    Me();
    Qt();
  };
  k("play").onclick = Fn;
  k("step").onclick = () => {
    ct(!1);
    Oo();
    lt(A, !0);
  };
  k("restart").onclick = () => gt({}, !0);
  k("reselect").onclick = () => gt({ bay: "" }, !1);
  k("auto").onclick = () => {
    St = !St;
    k("auto").setAttribute("aria-checked", String(St));
    if (A.result && St) Oe(!0);
  };
  k("speed").onchange = () => {
    _o = +k("speed").value;
    k("speed").blur();
  };
  k("shuffle").onclick = () => Oe(!1);
  for (let t of vt("[data-mode]")) t.onclick = () => gt({ traffic: t.dataset.mode });
  for (let t of vt("[data-act]")) {
    t.onclick = () => {
      A.setTraffic(t.dataset.act);
      bt.update();
      Ee(A);
    };
  }
  k("randomWalker").onclick = k("fullWalker").onclick = () => qe();
  k("placeWalker").onclick = () => ke(!_);
  k("placeDone").onclick = () => ke(!1);
  k("clearWalkers").onclick = () => qe(null, !0);
  for (let { el: t, index: o } of Zt) t.onclick = () => we(at === o ? null : o);
  k("multi").onclick = () => we(null);
  k("smartCam").onclick = () => we(Jt ? null : A.action[3] ? 3 : 0, !Jt);
  k("seek").oninput = () => {
    let t = +k("seek").value;
    ct(!1);
    tt = bt.preview(t);
    L.reset(tt);
    Q = !0;
    lt(tt, !0);
  };
  function commitSeek() {
    if (tt) {
      bt.rewind(tt.policy.tick + 1);
      tt = null;
      L.reset(A);
      Q = !0;
      lt(A, !0);
    }
  }
  for (let t of ["change", "blur", "pointerup", "pointercancel"]) {
    k("seek").addEventListener(t, commitSeek);
  }
  coarsePointer.onchange = Uo;
  document.addEventListener("keydown", t => {
    if (_ && t.key === "Escape") ke(!1);
    if (
      k("modal").open ||
      !A ||
      t.ctrlKey ||
      t.metaKey ||
      t.altKey ||
      t.repeat ||
      t.target.matches("input,select,textarea,button:focus-visible")
    )
      return;
    let o = { Space: "play", KeyF: "full", KeyR: "restart", KeyN: "shuffle", ArrowRight: "step" }[t.code];
    if (o) {
      t.preventDefault();
      k(o).click();
    }
  });
  document.addEventListener("visibilitychange", () => {
    Xt = Kt = 0;
    if (!document.hidden) Qt();
  });
  zo(k, Lo, () => A.cfg, gt, () => {
    let t = H;
    ct(!1);
    return () => {
      if (t) ct(!0);
    };
  });
}

async function Pn() {
  jo();
  try {
    if (Yt.get("render") !== "cpu") L = new qt(k("view"), Ue);
  } catch {
    let o = k("view");
    o.replaceWith(o.cloneNode());
  }
  if (!L) L = new ve(k("view"), Ue);
  It = Io(k, Qt, Uo, { pick: No, tap: Rn, slotAt: Wo, placing: () => _, tr: Lo });
  let e = [...Yt].filter(([o]) => Object.hasOwn(it, o)),
    t = Be(e.length ? Object.fromEntries(e) : Re());
  if (!t.bay) {
    t.bay = Yt.has("side") ? (t.side < 0 ? "A09" : "B09") : defaultBayForSeed(t.seed);
  }
  gt(t);
  Cn();
  k("loading").hidden = !0;
  if (!L.software) {
    k("view").addEventListener("webglcontextlost", o => {
      o.preventDefault();
      ct(!1);
      k("loading").hidden = !1;
    });
    k("view").addEventListener("webglcontextrestored", () => {
      L = new qt(k("view"), Ue);
      L.reset(A);
      Q = !0;
      lt(A, !0);
      k("loading").hidden = !0;
    });
  }
}

Pn().catch(() => {
  k("loading").hidden = !1;
  k("loading").lastElementChild.textContent = z("bad");
});
