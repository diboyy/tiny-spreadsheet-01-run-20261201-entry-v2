import fs from"node:fs";
let I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output",_V=["#VALUE!"],_U=["#NUM!"],_D=["#DIV/0!"],_R=["#REF!"],_N=["#N/A"],_M=["#NAME?"],H=Array.isArray,F=x=>isFinite(x)?x:_U,tk,ti,Cs,Fs,ci,Rf,R3=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,
N=v=>{if(typeof v=="number")return v;if(v===null)return 0;if(H(v))throw v;if(typeof v=="boolean")return v?1:0;let m=R3.exec(v);if(!m)throw _V;return +m[1]/(m[4]?100:1)},
T=v=>{if(H(v))throw v;return typeof v=="string"?v:v===null?"":typeof v=="boolean"?v?"TRUE":"FALSE":v===0?"0":+v.toPrecision(15)+""},
B=v=>typeof v=="boolean"?v:v===null?false:typeof v=="number"?v!==0:(v=v.toUpperCase())=="TRUE"?true:v=="FALSE"?false:(()=>{throw _V})(),
K=v=>typeof v=="number"?0:typeof v=="string"?1:2,
Or=(a,b)=>{if(a===null)a=typeof b=="number"?0:typeof b=="string"?"":false;if(b===null)b=typeof a=="number"?0:typeof a=="string"?"":false;let d=K(a)-K(b);if(d)return d<0?-1:1;if(K(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
J=s=>[s.charCodeAt(0)-64,+s.slice(1)],op=v=>tk[ti]&&tk[ti][0]==4&&tk[ti][1]==v,
e=p=>{let t=tk[ti++],a;
if(t[0]<2)a=[0,t[1]];
else if(t[0]==2){let s=t[1].split(":"),u=J(s[0]);if(s[1]){let v=J(s[1]);a=[2,Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])]}else a=[1,u[0],u[1]];Rf.push(a)}
else if(t[0]==3){if(op("(")){ti++;let A=[];if(!op(")")){do{A.push(e(0))}while(op(",")&&ti++);}ti++;a=[4,t[1],A]}else a=t[1]=="TRUE"?[0,true]:t[1]=="FALSE"?[0,false]:[3,t[1]]}
else if(t[1]=="("){a=e(0);ti++}
else if(t[1]=="-"||t[1]=="+")a=[5,t[1],e(7)];
for(;;){let s=tk[ti];if(!s||s[0]!=4||s[1]==")"||s[1]==",")break;let o=s[1],i="^*/+-&".indexOf(o),b=o=="%"?6:i<0?1:5-(i+1>>1);if(b<p)break;if(o=="%"){ti++;a=[6,a];continue}ti++;a=[7,o,a,e(b+1)]}
return a},
P=s=>{tk=[];let g=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,a=0,m;for(;;){g.lastIndex=a;m=g.exec(s);if(!m)break;a=g.lastIndex;tk.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll("$","")]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}ti=0;return e(0)},
G=(c,r)=>{let x=Cs[r*32+c];if(!x||!x.f)return x?x.v:null;if(ci.has(x))throw ["#CIRC!"];if(x.v===void 0&&(x.v=ev(x.a))===null)x.v=0;return x.v},
L=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o},
Rc=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null,
Sm=a=>{let o=[];for(let n of a){let q=Rc(n);for(let v of q?L(q):[ev(n)]){let x=q?v:N(v);if(H(x))throw x;if(typeof x=="number")o.push(x)}}return o},
Lk=(v,l,t)=>{let f=-1;for(let k2 in l){let x=l[k2];if(x==null||H(x)||K(x)-K(v))continue;let o=Or(x,v);if(t==0){if(o==0)return +k2}else if(t==1?o<=0:o>=0)f=+k2;else break}return f},
ev=n=>{let k=n[0];
if(k==0)return n[1];
if(k==1)return G(n[1],n[2]);
if(k==2)throw _V;
if(k==3)throw _M;
if(k==5){let v=ev(n[2]);if(n[1]=="+")return v;let x=N(v);return x===0?0:-x}
if(k==6)return N(ev(n[1]))/100;
if(k==4){let f=Z[n[1]];if(!f)throw _M;return f(n[2])}
let a=ev(n[2]),o=n[1];
if(o=="&")return T(a)+T(ev(n[3]));
if("=<><><=>=".includes(o)){let b=ev(n[3]),p=Or(a,b);return o=="="?p==0:o=="<>"?p!=0:o=="<"?p<0:o==">"?p>0:o=="<="?p<=0:p>=0}
let x=N(a),y=N(ev(n[3]));
return o=="+"?F(x+y):o=="-"?F(x-y):o=="*"?F(x*y):o=="/"?y==0?_D:F(x/y):x==0&&y==0?_U:x==0&&y<0?_D:(y=x**y)!=y?_U:F(y)},
C=(a,l,h)=>a.length<l||a.length>h,n=a=>Math.trunc(N(ev(a))),
Sd=(a,l)=>{if(C(a,1,2))throw _V;let t=T(ev(a[0]));let x=a[1]?n(a[1]):1;if(x<0)throw _V;return l?t.slice(0,x):x==0?"":t.slice(-x)},
Pt=(a,k)=>{if(C(a,1,1))throw _V;let m=N(ev(a[0]));m=Math.floor(m);if(m<61||m>2958465)throw _U;let q=new Date((m-25569)*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k]},
Ag=(a,m)=>{let x=Sm(a);let s=0,mn=1/0,mx=-mn;for(let v of x){s+=v;if(v<mn)mn=v;if(v>mx)mx=v}return m==0?F(s):m==1?x.length?F(s/x.length):_D:m==2?x.length?mn:0:x.length?mx:0},
Z={__proto__:null,
SUM:a=>Ag(a,0),AVERAGE:a=>Ag(a,1),MIN:a=>Ag(a,2),MAX:a=>Ag(a,3),
COUNT:a=>{let n=0;for(let q of a){let q2=Rc(q);if(q2){for(let v of L(q2))if(typeof v=="number")n++}else{let v;try{v=ev(q)}catch(e){v=e}if(typeof v=="number")n++;else if(typeof v=="boolean"||typeof v=="string"&&R3.test(v))n++}}return n},
IF:a=>{if(C(a,2,3))throw _V;let c=B(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(C(a,3,4))throw _V;let v=ev(a[0]);if(v===null)throw _N;let q=Rc(a[1]);if(!q)throw _V;let c=n(a[2]);let p=a[3]?B(ev(a[3])):true;if(c<1)throw _V;if(c>q[2]-q[0]+1)throw _R;let k=Lk(v,L([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw _N;return G(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(C(a,2,3))throw _V;let q=Rc(a[0]);if(!q)throw _V;let r=n(a[1]);let c=1;if(a[2]){c=n(a[2])}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw _V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw _R;return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(C(a,2,3))throw _V;let v=ev(a[0]);if(v===null)throw _N;let q=Rc(a[1]);if(!q)throw _V;let t=1;if(a[2]){t=Math.sign(n(a[2]))}if(q[1]!=q[3]&&q[0]!=q[2])throw _N;let k=Lk(v,L(q),t);if(k<0)throw _N;return k+1},
CONCAT:a=>{let s="";for(let n of a){let q=Rc(n);for(let v of q?L(q):[ev(n)])s+=T(v)}return s},
LEFT:a=>Sd(a,1),RIGHT:a=>Sd(a,0),
LEN:a=>{if(C(a,1,1))throw _V;return T(ev(a[0])).length},
DATE:a=>{if(C(a,3,3))throw _V;let p=a.map(n),y=p[0];if(y<1900||y>9999)throw _U;let s=Date.UTC(y,p[1]-1,p[2])/864e5+25569;if(s<61||s>2958465||s!=s)throw _U;return s},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)},
fv=v=>H(v)?v[0]:v===null?"0":typeof v=="string"?JSON.stringify(v):typeof v=="number"?""+(v||0):v?"TRUE":"FALSE",
V=(c,r)=>{try{return G(c,r)}catch(e){return e}},
Dp=f=>{let o=[];for(let x of f.g){if(x[0]==1){let y=Cs[x[2]*32+x[1]];if(y&&y.f)o.push(y)}else for(let y of Fs)if(y.c>=x[1]&&y.c<=x[3]&&y.r>=x[2]&&y.r<=x[4])o.push(y)}return o},
cy=f=>{let s=new Set,q=[f];while(q.length){let u=q.pop();for(let w of Dp(u)){if(w===f)return 1;if(!s.has(w)){s.add(w);q.push(w)}}}return 0};
for(let id of fs.readdirSync(I).sort()){let t=fs.readFileSync(I+"/"+id+"/workbook.txt","utf8");Cs=[];Fs=[];for(let l of t.split("\n"))if(l){let b=l.indexOf("\t"),f=l.slice(0,b),c=f.charCodeAt(0)-64,y=+f.slice(1),s=l.slice(b+1),o={c,r:y,n:f,f:s[0]=="=",v:void 0,a:0,g:0};if(o.f){Rf=[];o.a=P(s.slice(1));o.g=Rf;Fs.push(o)}else o.v=s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;Cs[y*32+c]=o}ci=new Set();for(let f of Fs)if(cy(f))ci.add(f);fs.mkdirSync(O+"/"+id,{recursive:true});fs.writeFileSync(O+"/"+id+"/values.txt",Fs.map(o=>o.n+"\t"+fv(V(o.c,o.r))+"\n").join(""))}
