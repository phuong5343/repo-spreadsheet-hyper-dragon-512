import*as fs from"node:fs";
const{MAKEFUN_INPUT_DIR:B="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const[V1,D1,R1,N1,U1,M1,C1]="#VALUE! #DIV/0! #REF! #N/A #NUM! #NAME? #CIRC!".split(" ").map(e=>({e})),E=v=>v&&v.e;
let Q,H,C,V,DS,D,F,cy;
const CL=t=>{if(t[0]==='"')return[2,t.slice(1,-1).replace(/""/g,'"')];if(/^[0-9.]/.test(t))return[1,+t];const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(t);if(m)return[3,(m[1].charCodeAt(0)&31)-1,+m[2]];let u;return/[A-Za-z]/.test(t[0])?(u=t.toUpperCase())==="TRUE"?[1,true]:u==="FALSE"?[1,false]:[4,u]:[5,t]};
const TK=s=>[...s.matchAll(/"([^"]|"")*"|\$?[A-Za-z]+\$?\d*|\d*\.?\d+|<=|>=|<>|[<>=+*/^&(),:%-]/g)].map(m=>CL(m[0]));
const FN={SUM:"S",AVERAGE:"A",MIN:"I",MAX:"X",COUNT:"C"};
const pk=()=>Q[H]||[0],nx=()=>Q[H++];
const Y=v=>pk()[0]===5&&pk()[1]===v;
const BP={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function ex(p){let l="TH(M1)";const k=nx();
if(k[0]===5&&k[1]==="("){l="("+ex(0)+")";nx()}
else if(k[0]===5&&(k[1]==="-"||k[1]==="+")){const r=ex(6);l=k[1]==="-"?"A(\"*\",-1,"+r+")":"U("+r+")"}
else if(k[0]===1)l=""+k[1];
else if(k[0]===2)l=JSON.stringify(k[1]);
else if(k[0]===3){let f=k;if(Y(":")){nx();f=nx()}l="R("+k[1]+","+k[2]+","+f[1]+","+f[2]+")";for(let c=Math.min(k[1],f[1]);c<=Math.max(k[1],f[1]);c++)for(let r=Math.min(k[2],f[2]);r<=Math.max(k[2],f[2]);r++)DS.add(c+":"+r)}
else if(k[0]===4){if(Y("(")){nx();let th="";if(!Y(")")){th+="()=>"+ex(0);while(Y(",")){nx();th+=",()=>"+ex(0)}}nx();l=k[1] in FN?"AG(\""+FN[k[1]]+"\","+th+")":k[1]+"("+th+")"}
}
while(Y("%")){nx();l="A(\"/\","+l+",100)"}
for(;;){const t=pk(),b=BP[t[1]]||0;if(!b||b<=p)break;const o=nx()[1],r=ex(b);l=b<2?"K("+l+","+r+")"+(o==="="?"===0":o==="<>"?"!==0":o+"0"):"A(\""+o+"\","+l+","+r+")"}
return l}
const U=v=>v&&v.R?TH(V1):v;
const R=(a,b,c,d)=>a===c&&b===d?G(a,b):{R:1,a,b,c,d};
const G=(a,b)=>gv(a+":"+b);
const gv=k=>{let v=V.get(k);if(v!==undefined)return v;const c=C.get(k);if(!c||!c.f)return c?c.v:null;try{v=U(eval(c.w))}catch(e){v=e.e?e:M1}V.set(k,v);return v};
function N(v){v=PR(v);if(typeof v!=="string")return+v||0;let t=v.trim();const p=t.endsWith("%");t=p?t.slice(0,-1):t;if(!t||isNaN(+t)||/[^0-9.eE+-]/.test(t))TH(V1);return p?+t/100:+t}
const T=v=>{v=PR(v);return typeof v==="string"?v:v===null?"":typeof v==="boolean"?(v?"TRUE":"FALSE"):""+ +v.toPrecision(15)};
const J=v=>{v=PR(v);return typeof v==="string"?{TRUE:true,FALSE:false}[v.toUpperCase()]??TH(V1):v===null?false:!!v};
const bl=(v,o)=>v===null?(typeof o==="number"?0:typeof o==="string"?"":false):v;
const q=v=>typeof v==="number"?0:typeof v==="string"?1:2;
function K(a,b){a=U(a);b=U(b);if(E(a)||E(b))TH(E(a)?a:b);let x=bl(a,b),y=bl(b,x);const p=q(x)-q(y);if(p)return p;if(typeof x==="string")x=x.toLowerCase(),y=y.toLowerCase();return(x>y)-(x<y)}
const A=(o,x,y)=>{if(o==="&")return T(x)+T(y);x=N(x);y=N(y);const z=o==="+"?x+y:o==="-"?x-y:o==="*"?x*y:o==="/"?y===0?TH(D1):x/y:x===0&&y<=0?(y?TH(D1):TH(U1)):Math.pow(x,y);if(!isFinite(z))TH(U1);return z};
const TB=a=>{let t;try{t=a()}catch{TH(V1)}if(!t||!t.R)TH(V1);return[Math.min(t.a,t.c),Math.max(t.a,t.c),Math.min(t.b,t.d),Math.max(t.b,t.d)]};
const XC=v=>{const s=[],w=TB(()=>v);for(let r=w[2];r<=w[3];r++)for(let c=w[0];c<=w[1];c++)s.push(G(c,r));return s};
function LK(v,s,ty){let b=-1;for(let i=0;i<s.length;i++){const c=s[i];if(c===null||E(c)||typeof c!==typeof v)continue;const d=K(v,c);if(ty){if(d*ty<0)break;b=i}else if(d===0)return i}return b}
const TR=t=>Math.trunc(N(t()));
const VN=v=>{if(v===null)TH(N1);if(E(v))TH(v);return v};
const PR=v=>{v=U(v);if(E(v))TH(v);return v};
const TH=e=>{throw e};
const AR=(a,x,y)=>{if(a.length<x||a.length>y)throw V1};
const EP=Date.UTC(1899,11,30);
const AG=(m,...a)=>{AR(a,1,99);const cc=m==="C",ns=[];for(const t of a){let v;try{v=t()}catch(e){if(!cc)TH(e);continue}
if(v&&v.R){for(const c of XC(v)){if(E(c)){if(cc)continue;TH(c)}if(typeof c==="number")ns.push(cc?1:c)}}
else{if(v===null&&cc)continue;let n;try{n=N(v)}catch(e){if(cc)continue;TH(e)}ns.push(cc?1:n)}}
if(cc)return ns.length;let s=0;for(const x of ns)s+=x;if(!isFinite(s))TH(U1);
if(m==="S")return s;if(m==="A"){if(!ns.length)TH(D1);return s/ns.length}
return ns.length?m==="I"?Math.min(...ns):Math.max(...ns):0};
const CONCAT=(...a)=>{AR(a,1,99);let o="";for(const t of a){const v=t();for(const c of v&&v.R?XC(v):[v])o+=T(c)}return o};
const IF=(...a)=>{AR(a,2,3);const[c,t,e]=a;return J(c())?U(t()):e?U(e()):false};
const VLOOKUP=(...a)=>{AR(a,3,4);const v=VN(a[0]());const[c1,c2,r1,r2]=TB(a[1]);const ci=TR(a[2]);const ap=a.length>3?J(a[3]()):true;if(ci<1)TH(V1);if(ci>c2-c1+1)TH(R1);const ix=LK(v,XC(R(c1,r1,c1,r2)),ap?1:0);if(ix<0)TH(N1);return G(c1+ci-1,r1+ix)};
const INDEX=(...a)=>{AR(a,2,3);const[c1,c2,r1,r2]=TB(a[0]);let ri=TR(a[1]),ci=a.length>2?TR(a[2]):1;if(a.length===2&&r2===r1&&c2>c1){ci=ri;ri=1}if(ri<1||ci<1)TH(V1);if(ri>r2-r1+1||ci>c2-c1+1)TH(R1);return G(c1+ci-1,r1+ri-1)};
const MATCH=(...a)=>{AR(a,2,3);const v=VN(a[0]());const[c1,c2,r1,r2]=TB(a[1]);const ty=a.length>2?Math.sign(TR(a[2])):1;if(r2>r1&&c2>c1)TH(N1);const ix=LK(v,XC(R(c1,r1,c2,r2)),ty);if(ix<0)TH(N1);return ix+1};
const LR=(m,...a)=>{AR(a,1,2);const s=T(a[0]());const n=a.length>1?TR(a[1]):1;if(n<0)TH(V1);return m==="L"?s.slice(0,n):s.slice(s.length-n)};
const LEFT=(...a)=>LR("L",...a),RIGHT=(...a)=>LR("R",...a);
const LEN=(...a)=>{AR(a,1,1);return T(a[0]()).length};
const DATE=(...a)=>{AR(a,3,3);const[y,m,d]=a.map(TR);if(y<1900||y>9999)TH(U1);const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s<61||s>2958465?U1:s};
const YM=(m,a)=>{AR(a,1,1);const s=TR(a[0]);const t=new Date(EP+s*864e5);return s<61||s>2958465?U1:[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]["YMD".indexOf(m)]};
const YEAR=(...a)=>YM("Y",a),MONTH=(...a)=>YM("M",a),DAY=(...a)=>YM("D",a);
for(const id of fs.readdirSync(B)){const Wi=B+"/"+id;
C=new Map;F=[];
for(const m of fs.readFileSync(Wi+"/workbook.txt","utf8").matchAll(/^([A-Z])(\d+)\t(.*)$/gm)){const s=m[3];let f,v;
if(s[0]==="=")f=s.slice(1);else if(s[0]==="'")v=s.slice(1);else v={TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
const k=(m[1].charCodeAt(0)-65)+":"+m[2];C.set(k,{f,v,r:m[1]+m[2]});if(f!==undefined)F.push(k)}
D=new Map;
for(const k of F){DS=new Set;Q=TK(C.get(k).f);H=0;C.get(k).w=ex(0);D.set(k,DS)}
cy=new Set;for(const k of F){const s=new Set(D.get(k));for(const u of s)for(const w of D.get(u)||[])s.add(w);if(s.has(k))cy.add(k)}
V=new Map;for(const k of cy)V.set(k,C1);
const fm=v=>E(v)?v.e:v===null?0:v===true?"TRUE":v===false?"FALSE":JSON.stringify(v);
let o="";for(const k of F)o+=C.get(k).r+"\t"+fm(gv(k))+"\n";
fs.mkdirSync(O+"/"+id,{recursive:true});fs.writeFileSync(O+"/"+id+"/values.txt",o)}
