import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const V={e:'#VALUE!'},I={e:'#DIV/0!'},Q={e:'#REF!'},W={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const e=v=>v!==null&&typeof v==='object';
const NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const u=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NRE.exec(v));
const x=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const b=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:(s=>s==='TRUE'?true:s==='FALSE'?false:V)(v.toUpperCase());
const k=v=>v===null?3:typeof v==='number'?0:typeof v==='string'?1:2;
const B=t=>typeof t==='number'?0:typeof t==='string'?'':false;
const d=(a,b)=>{a=a??B(b);b=b??B(a);const p=k(a),q=k(b);return p!==q?p<q?-1:1:p===1?((s,t)=>s<t?-1:s>t?1:0)(a.toLowerCase(),b.toLowerCase()):a<b?-1:a>b?1:0;};
const f=x=>isFinite(x)?x:U;
const g=v=>(n=>e(n)?n:n===0?0:-n)(u(v));
const p=v=>(n=>e(n)?n:n/100)(u(v));
const y=(o,a,b)=>{if(o==='&')return(s=>e(s)?s:(t=>e(t)?t:s+t)(x(b)))(x(a));if('+-*/^'.includes(o)){const n=u(a);if(e(n))return n;const s=u(b);if(e(s))return s;if(o==='/')return s===0?I:f(n/s);if(o==='^'){if(n===0)return s===0?U:s<0?I:0;const w=Math.pow(n,s);return w!==w?U:f(w);}return f({'+':n+s,'-':n-s,'*':n*s}[o]);}if(e(a))return a;if(e(b))return b;const n=d(a,b);return{'=':n===0,'<>':n!==0,'<':n<0,'>':n>0,'<=':n<=0,'>=':n>=0}[o];};
let T,Y,Z;
const tk=s=>s.match(/\d+(?:\.\d+)?|"[^"]*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),]/g)||[];
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const RA={SUM:9,AVERAGE:9,MIN:9,MAX:9,COUNT:9,CONCAT:9,VLOOKUP:1,INDEX:0,MATCH:1};
function ex(p){let a;const t=T[Y];if(t==='-'||t==='+'){Y++;a=ex(7);a=[t==='-'?'H.g('+a[0]+')':a[0],null];}else{a=pr();while(T[Y]==='%'){Y++;a=['H.p('+a[0]+')',null];}}for(;;){const u=T[Y],q=PR[u];if(!(q>=p))break;Y++;const b=ex(q+1);a=['H.y("'+u+'",'+a[0]+','+b[0]+')',null];}return a;}
function pr(){const t=T[Y++];
const c=t.charCodeAt(0);
if(t[0]==='"'||c>47&&c<58)return[t,null];
if(t==='('){const n=ex(1);T[Y++];return n;}
if(c===36||c>64&&c<91&&(t[1]==='$'||t[1]>='0'&&t[1]<='9')){const x=t.replaceAll('$','').split(':'),a=x[0],b=x[1]||a,c1=a.charCodeAt(0)-64,r1=+a.slice(1),c2=b.charCodeAt(0)-64,r2=+b.slice(1),g=[Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)];Z.push(g);return[x[1]?'H.err("#VALUE!")':'get('+c1+','+r1+')',g];}
const w=t.toUpperCase();if(T[Y]==='('){Y++;const as=[],m=RA[w];while(T[Y]!==')'){as.push(ex(1));if(T[Y]!==',')break;Y++;}T[Y++];return['H.h("'+w+'",['+as.map((a,k)=>((m===9||m===k)&&a[1]?'H.r('+a[1]+',get)':a[0])).join(',')+'])',null];}if(w==='TRUE'||w==='FALSE')return[w.toLowerCase(),null];return['H.err("#NAME?")',null];}
const r=(a,b,c,d,g)=>{const o=[];for(let n=b;n<=d;n++)for(let s=a;s<=c;s++)o.push(g(s,n));o.w=c-a+1;o.h=d-b+1;return o;};
const l=(v,L,t,s=1)=>{let f=-1;for(let j=0;j<L.length;j+=s){const x=L[j];if(e(x)||k(x)!==k(v))continue;const o=d(x,v);if(t===0&&o===0)return j;if(t!==0){if(t===1?o<=0:o>=0)f=j;else break;}}return f;};
const a=(q,k)=>{const x=[];for(const n of q)for(const v of Array.isArray(n)?n:[u(n)]){if(e(v))return v;if(typeof v==='number')x.push(v);}const s=x.reduce((a,b)=>a+b,0);return k===0?f(s):k===1?x.length?f(s/x.length):I:k===2?(x.length?Math.min(...x):0):x.length?Math.max(...x):0;};
const o=q=>{let n=0;for(const c of q)for(const v of[].concat(c))n+=Array.isArray(c)?typeof v==='number':typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!e(u(v));return n;};
const t=q=>{let s='';for(const c of q)for(const v of[].concat(c)){const n=x(v);if(e(n))return n;s+=n;}return s;};
const v=(q,l)=>(n=>e(n)?n:(s=>e(s)?s:s<0?V:l?n.slice(0,s):s===0?'':n.slice(-s))(q.length>1?w(q,1):1))(x(q[0]));
const w=(q,i)=>(n=>e(n)?n:Math.trunc(n))(u(q[i]));
const z=q=>q.length<3||q.length>4?V:(v=>e(v)?v:v===null?A:(c=>!Array.isArray(c)?V:(n=>e(n)?n:(p=>e(p)?p:n<1?V:n>c.w?Q:(k=>k<0?A:c[k+n-1])(l(v,c,p?1:0,c.w)))(q.length>3?b(q[3]):true))(w(q,2)))(q[1]))(q[0]);
const c=q=>{if(q.length<2||q.length>3)return V;const n=q[0];if(!Array.isArray(n))return V;let r=w(q,1);if(e(r))return r;let s=q.length>2?w(q,2):1;if(e(s))return s;if(q.length<3&&n.h===1&&n.w>1)s=r,r=1;if(r<1||s<1)return V;if(r>n.h||s>n.w)return Q;return n[(r-1)*n.w+s-1];};
const n=q=>q.length<2||q.length>3?V:(v=>e(v)?v:v===null?A:(c=>!Array.isArray(c)?V:(t=>e(t)?t:c.h>1&&c.w>1?A:(k=>k<0?A:k+1)(l(v,c,Math.sign(t))))(q.length>2?w(q,2):1))(q[1]))(q[0]);
const s=q=>{if(q.length!==3)return V;const p=q.map((_,i)=>w(q,i)),x=p.find(e);if(x)return x;if(p[0]<1900||p[0]>9999)return U;const n=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return n>=61&&n<=2958465?n:U;};
const q=(a,k)=>(n=>e(n)?n:(m=>m<61||m>2958465?U:(d=>[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k])(new Date((m-25569)*864e5)))(n|0))(u(a[0]));
const F={SUM:q=>a(q,0),AVERAGE:q=>a(q,1),MIN:q=>a(q,2),MAX:q=>a(q,3),COUNT:o,CONCAT:t,LEFT:q=>v(q,1),RIGHT:q=>v(q,0),LEN:q=>q.length!==1?V:(n=>e(n)?n:n.length)(x(q[0])),VLOOKUP:z,INDEX:c,MATCH:n,DATE:s,YEAR:A=>q(A,0),MONTH:A=>q(A,1),DAY:A=>q(A,2),IF:q=>q.length<2||q.length>3?V:(n=>e(n)?n:n?q[1]:q.length>2?q[2]:false)(b(q[0]))};
const h=(w,a)=>(f=>f?f(a):W)(F[w]);
const H={err:c=>c[1]<'V'?W:V,g,p,y,r,h};
const co=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s!==''&&+s==s?+s:s;
const fm=v=>e(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?'"'+v+'"':v===null?'0':''+v;
function rn(t){const at=new Map(),fs=[];for(const l of t.trim().split('\n')){const p=l.split('\t'),o=[p[0],p[0].charCodeAt(0)-64,+p[0].slice(1),p[1],p[1][0]==='='];if(o[4]){T=tk(o[3].slice(1));Y=0;Z=[];const cd=ex(1);o[5]=cd[0];o[6]=Z;fs.push(o);}else o[7]=co(o[3]);at.set(o[2]*32+o[1],o);}
const get=(c,r)=>{const o=at.get(r*32+c);if(!o)return null;if(o[4]&&!o[8]){o[8]=1;const v=eval(o[5]);o[7]=v;}return o[7];};
const cy=f=>{const s=new Set([f]),q=[f];while(q.length){const x=q.pop();for(const y of x[6])for(const o of fs)if(o[1]>=y[0]&&o[1]<=y[2]&&o[2]>=y[1]&&o[2]<=y[3]){if(o===f)return 1;if(!s.has(o))s.add(o),q.push(o);}}return 0;};
for(const f of fs)if(cy(f))f[7]=C,f[8]=1;
return fs.map(x=>`${x[0]}\t${fm(get(x[1],x[2]))}\n`).join('');}
const{MAKEFUN_INPUT_DIR:J='/input',MAKEFUN_OUTPUT_DIR:K='/output'}=process.env;
for(const id of readdirSync(J)){const o=rn(readFileSync(J+'/'+id+'/workbook.txt','utf8'));mkdirSync(K+'/'+id,{recursive:true});writeFileSync(K+'/'+id+'/values.txt',o);}
