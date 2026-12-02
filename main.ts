import fs from'node:fs';
const[V,Dv,Rf,Nm,Na,Nu,Ci]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const E=v=>v?.constructor===Object,F=x=>isFinite(x)?x:Nu,J=v=>typeof v=='number',L=v=>typeof v=='string',B=v=>typeof v=='boolean',H='length',K=s=>s.charCodeAt(0)-64,Y=(s,a,b)=>s.slice(a,b);
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const CMP={'=':o=>o==0,'<>':o=>o!=0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
function T(s){const o=[];R.lastIndex=0;while(R.lastIndex<s[H]){const m=R.exec(s);if(!m)break;let k=1;while(k<6&&!m[k])k++;o.push([k,m[k]])}return o}
function P(s,u,e){const t=T(s);let i=0;const q=v=>t[i]?.[0]==5&&t[i][1]==v,x=v=>{if(!q(v))throw 0;i++},b=(n,o)=>()=>{let a=n();while(t[i]?.[0]==5&&o.includes(t[i][1])){const p=t[i++][1];a=['b',p,a,n()]}return a},g=()=>{if(q('-')){i++;return['n',g()]}if(q('+')){i++;return g()}const v=t[i++];if(!v)throw 0;if(v[0]<3)return['l',v[0]==1?+v[1]:Y(v[1],1,-1).replace(/""/g,'"')];if(v[0]==3){const p=v[1].replaceAll('$','').split(':'),A=p[0],B=p[1]||p[0],a=K(A),b=K(B),c=+Y(A,1),d=+Y(B,1);if(p[H]<2){const n=['f',a,c,a,c];u.push(n);return n}const n=['g',a<b?a:b,c<d?c:d,a>b?a:b,c>d?c:d];e.push(n);return n}if(v[0]==4){const w=v[1].toUpperCase();if(q('(')){i++;const A=[];if(!q(')'))do A.push(C());while(q(',')&&++i);x(')');return['c',w,A]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['m',w]}if(v[1]=='('){const y=C();x(')');return y}throw 0},w=()=>{let a=g();while(q('%'))i++,a=['p',a];return a},h=b(w,'^'),j=b(h,'*/'),k=b(j,'+-'),y=b(k,'&'),C=b(y,'<=>=<>'),z=C();if(i<t[H])throw 0;return z}
function S(t){
const A={},G=[];
for(const l of t.split('\n')){if(!l)continue;const b=l.indexOf('\t'),c=K(l[0]),r=+Y(l,1,b),o=Y(l,b+1),f=o[0]=='=';const z={k:Y(l,0,b),c,r,f,s:[],g:[]};if(f)z.a=P(Y(o,1),z.s,z.g);else z.v=o[0]=="'"?Y(o,1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o;A[r<<5|c]=z;if(f)G.push(z)}
for(const x of G){const u=new Set();for(const q of x.s){const y=A[q[2]<<5|q[1]];if(y&&y.f)u.add(y)}for(const q of x.g)for(const y of G)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])u.add(y);x.d=u}
for(const x of G){const s=[x],w=[x];let c=0;while(w[H]&&!c){const y=w.pop();for(const z of y.d)if(z==x)c=1;else if(!s.includes(z))s.push(z),w.push(z)}if(c)x.o=1}
function cv(c,r){const x=A[r<<5|c];if(!x)return null;if(!x.f||x.v!==undefined)return x.v;if(x.o)return Ci;if(x.u)return Ci;x.u=1;const v=e(x.a);x.u=0;return x.v=v===null?0:v===undefined?V:v}
function tn(v){if(J(v))return v;if(v===null)return 0;if(E(v))return v;if(B(v))return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m==null?V:m[2]=='%'?+m[1]/100:+m[1]}
function tt(v){if(L(v))return v;if(v===null)return '';if(E(v))return v;if(B(v))return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)}
function tb(v){if(B(v))return v;if(E(v))return v;if(v===null)return false;if(J(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V}
function rk(v){return J(v)?0:L(v)?1:2}
const D=v=>[0,'',false][rk(v)];
function od(a,b){if(a===null)a=D(b);if(b===null)b=D(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const c=a.toLowerCase(),d=b.toLowerCase();return c<d?-1:c>d?1:0}return a<b?-1:a>b?1:0}
function isR(x){return'fg'.includes(x[0])}
function cl(x){const o=[];for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++)o.push(cv(c,r));return o}
function nm(a){const o=[];for(const x of a){if(isR(x)){for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++){const y=A[r<<5|c];if(y&&y.f&&y.u)return Ci}for(const v of cl(x)){if(E(v))return v;if(J(v))o.push(v)}}else{const v=tn(e(x));if(E(v))return v;o.push(v)}}return o}
function lk(v,l,t){let f=-1;for(let k=0;k<l[H];k++){const x=l[k];if(x===null||E(x)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(o*t<=0)f=k;else break}return f}
function wh(v){return E(v)?v:Math.trunc(v)}
const N=n=>wh(tn(e(n)));
function sm(a){const x=nm(a);if(E(x))return x;let s=0;for(const v of x)s+=v;return[s,x[H]]}
function mm(a,g){const x=nm(a);if(E(x))return x;let m=x[H]?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m}
function sd(a,l){if(a[H]<1||a[H]>2)return V;const t=tt(e(a[0]));if(E(t))return t;const n=a[H]==2?N(a[1]):1;if(E(n))return n;if(n<0)return V;return l?Y(t,0,n):Y(t,-n||t[H])}
function dt(a){if(a[H]!=1)return V;let n=tn(e(a[0]));if(E(n))return n;n=Math.floor(n);return n<61||n>2958465?Nu:new Date(n*864e5-2209161600000)}
const U={
SUM(a){const x=sm(a);return E(x)?x:F(x[0])},
AVERAGE(a){const x=sm(a);if(E(x))return x;return x[1]?F(x[0]/x[1]):Dv},
MIN(a){return mm(a,0)},
MAX(a){return mm(a,1)},
COUNT(a){let n=0;for(const x of a){if(isR(x)){for(const v of cl(x))if(J(v))n++;continue}const v=e(x);if(J(v)||B(v)||L(v)&&!E(tn(v)))n++}return n},
IF(a){if(a[H]<2||a[H]>3)return V;const c=tb(e(a[0]));if(E(c))return c;return c?e(a[1]):a[H]==3?e(a[2]):false},
VLOOKUP(a){if(a[H]<3||a[H]>4)return V;const v=e(a[0]);if(E(v))return v;if(v===null)return Na;const q=a[1];if(!isR(q))return V;const c=N(a[2]);if(E(c))return c;const p=a[H]==4?tb(e(a[3])):true;if(E(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return Rf;const k=lk(v,cl(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?Na:cv(q[1]+c-1,q[2]+k)},
INDEX(a){if(a[H]<2||a[H]>3)return V;const q=a[0];if(!isR(q))return V;let r=N(a[1]);if(E(r))return r;let c=1;if(a[H]==3){c=N(a[2]);if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Rf;return cv(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(a[H]<2||a[H]>3)return V;const v=e(a[0]);if(E(v))return v;if(v===null)return Na;const q=a[1];if(!isR(q))return V;let t=1;if(a[H]==3){t=N(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return Na;const k=lk(v,cl(q),t);return k<0?Na:k+1},
CONCAT(a){let s='';for(const x of a){if(isR(x)){for(const v of cl(x)){const t=tt(v);if(E(t))return t;s+=t}}else{const t=tt(e(x));if(E(t))return t;s+=t}}return s},
LEFT(a){return sd(a,true)},
RIGHT(a){return sd(a,false)},
LEN(a){if(a[H]!=1)return V;const t=tt(e(a[0]));return E(t)?t:t[H]},
DATE(a){if(a[H]!=3)return V;const p=a.map(N);for(const v of p)if(E(v))return v;if(p[0]<1900||p[0]>9999)return Nu;const s=(Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5;return s<61||s>2958465?Nu:s},
YEAR(a){const t=dt(a);return E(t)?t:t.getUTCFullYear()},
MONTH(a){const t=dt(a);return E(t)?t:t.getUTCMonth()+1},
DAY(a){const t=dt(a);return E(t)?t:t.getUTCDate()}};
function e(n){switch(n[0]){case 'l':return n[1];case 'f':return cv(n[1],n[2]);case 'g':return V;case 'm':return Nm;case 'n':{const x=tn(e(n[1]));return E(x)?x:x==0?0:-x}case 'p':{const x=tn(e(n[1]));return E(x)?x:x/100}case 'c':{const f=U[n[1]];return!f?Nm:f(n[2])}case 'b':{const op=n[1],a=e(n[2]),b=e(n[3]);if(op=='&'){const s=tt(a),t=tt(b);return E(s)?s:E(t)?t:s+t}const c=CMP[op];if(c)return E(a)?a:E(b)?b:c(od(a,b));const x=tn(a),y=tn(b);if(E(x))return x;if(E(y))return y;if(op=='/')return y==0?Dv:F(x/y);if(op=='^'){if(x==0&&y==0)return Nu;if(x==0&&y<0)return Dv;return F(x**y)}return F(op=='+'?x+y:op=='-'?x-y:x*y)}}}
return G.map(x=>{const v=cv(x.c,x.r);return x.k+'\t'+(E(v)?v.e:B(v)?v?'TRUE':'FALSE':L(v)?JSON.stringify(v):''+(v??0))+'\n'}).join('');
}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',S(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
