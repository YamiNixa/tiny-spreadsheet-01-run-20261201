import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=v=>v?.e!==undefined,F=Math.floor;
const D0={e:'#DIV/0!'},VA={e:'#VALUE!'},RF={e:'#REF!'},NA={e:'#N/A'},NU={e:'#NUM!'},NM={e:'#NAME?'};
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){s=s.trimEnd();const t=[];let a=0;while(a<s.length){T.lastIndex=a;const m=T.exec(s);if(!m)throw 0;a=T.lastIndex;
let k=1;while(m[k]===undefined)k++;const v=m[k];t.push([k,k==1?+v:k==2?v.slice(1,-1).replaceAll('""','"'):k==3?v.replaceAll('$',''):k==4?v.toUpperCase():v]);}
let i=0;const is=v=>t[i]?.[0]==5&&t[i][1]==v,ex=v=>{if(!is(v))throw 0;i++;};
const q=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]<3)return['l',x[1]];
if(x[0]==3){const[p,r]=x[1].split(':');if(r===undefined)return['c',...cc(p)];const a=cc(p),b=cc(r);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(x[0]==4){if(is('(')){i++;const a=[];if(!is(')')){a.push(z());while(is(',')){i++;a.push(z());}}ex(')');return['f',x[1],a];}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['w',x[1]];}
if(x[0]==5&&x[1]=='('){const a=z();ex(')');return a;}
throw 0;};
const u=()=>{let a=is('-')||is('+')?['u',t[i++][1],u()]:q();while(is('%')){i++;a=['p',0,a];}return a;};
const op=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']];
const lv=k=>{let a=k?lv(k-1):u();while(t[i]?.[0]==5&&op[k].includes(t[i][1])){const p=t[i++][1];a=['b',p,a,k?lv(k-1):u()];}return a;};
const z=()=>lv(4);
const w=z();if(i<t.length)throw 0;return w;}
function S(txt){
const M=[],od=[];for(const l of txt.split('\n')){if(!l)continue;const[w,s]=l.split('\t'),[c,r]=cc(w),m=s[0]=='=',x={c,r,t:w,a:m?parse(s.slice(1)):null};
if(!m)x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x;if(m)od.push(x);}
const rf=n=>n[0]=='c'||n[0]=='g'?[n]:n[0]=='b'?[...rf(n[2]),...rf(n[3])]:n[0]=='u'||n[0]=='p'?rf(n[2]):n[0]=='f'?n[2].flatMap(rf):[];
for(const x of od){x.d=[];for(const n of rf(x.a))if(n[0]=='c'){const g=M[n[2]*32+n[1]];if(g?.a)x.d.push(g);}else for(const g of od)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])x.d.push(g);}
const ci=new Set();for(const x of od){const s=new Set([x]),q=[x];let c=0;while(q.length&&!c){const v=q.pop();for(const w of v.d){if(w==x)c=1;else if(!s.has(w)){s.add(w);q.push(w);}}}if(c)ci.add(x);}
const V=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return{e:'#CIRC!'};if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:VA)(NR.exec(v));
const T2=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:VA)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z2=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const od2=(a,b)=>{if(a===null)a=z2(b);if(b===null)b=z2(a);const r=rk(a)-rk(b);if(r)return r<0?-1:1;if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const rc=n=>n[0]=='g'?n:n[0]=='c'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const ag=(a,g)=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of co(q)){if(e(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(x));if(e(v))return v;o.push(v);}}return g(o);};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!=rk(v))continue;const o=od2(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return k;f=k;}else if(t!=0)break;}return f;};
const wn=a=>{const v=N(ev(a));return e(v)?v:Math.trunc(v);};
const sd=(a,l)=>{const t=T2(ev(a[0]));if(e(t))return t;const n=a.length==2?wn(a[1]):1;if(e(n))return n;if(n<0)return VA;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{let n=N(ev(a[0]));if(e(n))return n;n=F(n);if(n<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const H={
SUM:a=>ag(a,x=>x.reduce((s,v)=>s+v,0)),
AVERAGE:a=>ag(a,x=>x.length?x.reduce((s,v)=>s+v,0)/x.length:D0),
MIN:a=>ag(a,x=>x.length?x.reduce((m,v)=>v<m?v:m,x[0]):0),
MAX:a=>ag(a,x=>x.length?x.reduce((m,v)=>v>m?v:m,x[0]):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v=='number')n++;continue;}const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(N(v))?1:0;}return n;},
IF:a=>{const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{const q=rc(a[1]);if(!q)return VA;const p=a.length<4||B(ev(a[3]));if(e(p))return p;return H.INDEX([a[1],['f','MATCH',[a[0],['g',q[1],q[2],q[1],q[4]],['l',p?1:0]]],a[2]]);},
INDEX:a=>{const q=rc(a[0]);if(!q)return VA;let r=wn(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(e(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return VA;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return V(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VA;let t=a.length==3?wn(a[2]):1;if(e(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(v,co(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=T2(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=T2(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{const p=[];for(const x of a){const v=wn(x);if(e(v))return v;p.push(v);}const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=F(Date.UTC(y,m-1,1)/864e5+d-1)+25569;return s>=61&&s<=2958465?s:NU;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
function ev(n){switch(n[0]){
case'l':return n[1];
case'c':return V(n[1],n[2]);
case'g':return VA;
case'w':return NM;
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x||0;}
case'p':{const x=N(ev(n[2]));return e(x)?x:x/100;}
case'f':try{const h=H[n[1]];return h?h(n[2]):NM;}catch{return VA;}
case'b':return bo(n[1],ev(n[2]),ev(n[3]));}}
function bo(o,a,b){if(o=='&'){const s=T2(a);if(e(s))return s;const t=T2(b);return e(t)?t:s+t;}
if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(e(a))return a;if(e(b))return b;const d=od2(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0;}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o=='+')return x+y;if(o=='-')return x-y;if(o=='*')return x*y;
if(o=='/')return y==0?D0:x/y;
if(x==0&&y==0)return NU;if(x==0&&y<0)return D0;const p=x**y;return p==p&&isFinite(p)?p:NU;}
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':v===null?'0':''+v;
return od.map(x=>x.t+'\t'+fm(V(x.c,x.r))+'\n').join('');
}
for(const d of f.readdirSync(I).sort()){const o=O+'/'+d;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',S(f.readFileSync(I+'/'+d+'/workbook.txt','utf8')));}
