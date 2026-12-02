import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output',E=v=>v&&v.e,FI=x=>isFinite(x)?x:ER[5],ER='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,LV=['= <> < > <= >='.split(' '),['&'],['+','-'],['*','/'],['^'],[]];
const P=s=>{const ts=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))ts.push(m);let i=0;const op=v=>ts[i]?.[5]===v,ex=d=>{let a=d===5?pc():ex(d+1);while(LV[d].includes(ts[i]?.[5]))a=[5,ts[i++][5],a,ex(d+1)];return a},prim=()=>{const t=ts[i++];if(t[1])return[0,+t[1]];if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);return q?[2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:[1,...p]}if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'?[0,!0]:w==='FALSE'?[0,!1]:[3,w];for(i++;!op(')');op(',')&&i++)a.push(ex(0));i++;return[4,w,a]}const e=ex(0);i++;return e},pc=()=>{let a;if(op('-')){i++;a=[6,pc()]}else if(op('+')){i++;a=pc()}else a=prim();for(;op('%');i++)a=[7,a];return a};return ex(0)};
function WB(t){
const C=new Map();
for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,f};if(s[0]==='=')x.a=P(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x)}
const L=[...C.values()].filter(x=>x.a),w=(n,s)=>{const k=n[0];if(k===1){const g=C.get(n[2]*32+n[1]);if(g&&g.a)s.add(g)}else if(k===2){for(const g of L)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g)}else if(k>3)for(const a of k===5?[n[2],n[3]]:k===4?n[2]:[n[1]])w(a,s)};
const Y=new Set();
for(const f of L){const s=new Set([f]),q=[f];while(q.length){const x=q.pop(),d=new Set();w(x.a,d);for(const y of d){if(y===f){Y.add(f);q.length=0;break}if(!s.has(y))s.add(y),q.push(y)}}}
const V=(c,r)=>{const x=C.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(Y.has(x))return ER[6];if(x.v===undefined)x.v=e(x.a)??0;return x.v};
const N=v=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:ER[1])(NT.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:E(v)?v:v===null?!1:typeof v=='number'?v!==0:/^TRUE$/i.test(v)?!0:/^FALSE$/i.test(v)?!1:ER[1];
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2,O=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':!1;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':!1;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},Q=n=>n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null,S=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o},U=a=>{const o=[];for(const n of a){let v;const q=Q(n);if(q){for(const v of S(q)){if(E(v))return v;typeof v=='number'&&o.push(v)}}else if(E(v=N(e(n))))return v;else o.push(v)}return o},K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||R(x)!==R(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(o>0===(t<0))f=k;else break}return f},G=n=>(v=>E(v)?v:Math.trunc(v))(N(e(n))),Z=(a,l)=>{if(a.length-1>>1)return ER[1];const t=T(e(a[0]));if(E(t))return t;const n=a.length===2?G(a[1]):1;if(E(n))return n;if(n<0)return ER[1];return l?t.slice(0,n):n?t.slice(-n):''},J=(a,k)=>{if(a.length-1)return ER[1];let n=N(e(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return ER[5];const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},A2=f=>a=>(x=>E(x)?x:f(x))(U(a)),F={__proto__:null,
SUM:A2(x=>FI(x.reduce((s,y)=>s+y,0))),AVERAGE:A2(x=>x.length?FI(x.reduce((s,y)=>s+y,0)/x.length):ER[0]),MIN:A2(x=>x.length?Math.min(...x):0),MAX:A2(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of S(q))typeof v=='number'&&n++}else{const v=e(x);n+=typeof v=='number'?1:typeof v=='boolean'||typeof v=='string'&&!E(N(v))?1:0}}return n},IF:a=>{if(a.length-2>>1)return ER[1];const c=B(e(a[0]));if(E(c))return c;return c?e(a[1]):a.length===3?e(a[2]):!1},
VLOOKUP:a=>{if(a.length-3>>1)return ER[1];const v=e(a[0]);if(E(v))return v;if(v===null)return ER[4];const q=Q(a[1]);if(!q)return ER[1];const c=G(a[2]);if(E(c))return c;const ap=a.length===4?B(e(a[3])):!0;if(E(ap))return ap;if(c<1||c>q[2]-q[0]+1)return c<1?ER[1]:ER[2];const k=K(v,S([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return ER[4];return V(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length-2>>1)return ER[1];const q=Q(a[0]);if(!q)return ER[1];let r=G(a[1]),c=1;if(E(r))return r;if(a.length===3){c=G(a[2]);if(E(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?ER[1]:ER[2];return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length-2>>1)return ER[1];const v=e(a[0]);if(E(v))return v;if(v===null)return ER[4];const q=Q(a[1]);if(!q)return ER[1];let t=a.length===3?G(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return ER[4];const k=K(v,S(q),t);return k<0?ER[4]:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?S(q):[e(n)]){const t=T(v);if(E(t))return t;s+=t}}return s},LEFT:a=>Z(a,1),RIGHT:a=>Z(a,0),LEN:a=>{if(a.length-1)return ER[1];const t=T(e(a[0]));return E(t)?t:t.length},DATE:a=>{if(a.length-3)return ER[1];const p=a.map(G),e1=p.find(E);if(e1)return e1;const[y,m,d]=p;if(y<1900||y>9999)return ER[5];const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:ER[5]},
YEAR:a=>J(a,0),MONTH:a=>J(a,1),DAY:a=>J(a,2)};
function e(n){
const k=n[0];
if(k===0)return n[1];
if(k===1)return V(n[1],n[2]);
if(k===2)return ER[1];
if(k===3)return ER[3];
if(k===6){const x=N(e(n[1]));return E(x)?x:-x||0}
if(k===7){const x=N(e(n[1]));return E(x)?x:x/100}
if(k===4){const f=F[n[1]];return f?f(n[2]):ER[3]}
const o=n[1],a=e(n[2]),b=e(n[3]);
if(o==='&'){const s=T(a),t=T(b);return E(s)?s:E(t)?t:s+t}
if(LV[0].includes(o)){if(E(a)||E(b))return E(a)?a:b;const c=O(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const x=N(a),z=N(b);if(E(x))return x;if(E(z))return z;
if(o==='/')return z===0?ER[0]:FI(x/z);
if(o==='^'){if(x===0&&z===0)return ER[5];if(x===0&&z<0)return ER[0];const p=x**z;return isNaN(p)?ER[5]:FI(p)}
return FI(o==='+'?x+z:o==='-'?x-z:x*z)}
const FM=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return L.map(x=>x.f+'\t'+FM(V(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',WB(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
