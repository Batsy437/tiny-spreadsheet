const fs=require('fs');
const E=s=>({e:s}),I=v=>v&&v.e,ty=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const DV='#DIV/0!',VL='#VALUE!',RF='#REF!',NA='#N/A',NM='#NUM!',NE='#NAME?',CI='#CIRC!';
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const C=z=>{let t=new Date(z*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
function tk(s){let r=/\s|(\d+(\.\d+)?)|"((?:[^"]|"")*)"|(\$?\w+\$?\d*)|(<>|<=|>=|.)/gi;return[...s.matchAll(r)].map(m=>m[1]?['n',+m[1]]:m[3]!==undefined?['s',m[3].replace(/""/g,'"')]:m[4]?['w',m[4].toUpperCase()]:m[5]?['o',m[5]]:0).filter(x=>x)}
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function rf(w){let m=/^\$?([A-Z])\$?(\d{1,3})$/.exec(w);if(!m)return null;let r=+m[2];return r?[m[1].charCodeAt(0)-65,r-1]:null}
function ps(s){let T=tk(s),p=0;const k=()=>T[p],nx=()=>T[p++];
function ex(p){let t=nx()||['e',NE],l;if(t[0]=='o'&&t[1]=='('){l=ex(1);nx()}else if(t[0]=='o'&&(t[1]=='-'||t[1]=='+')){l=ex(6);if(t[1]=='-')l=['u',l]}else if(t[0]=='n'||t[0]=='s')l=[t[0],t[1]];
else if(t[0]=='w'){let w=t[1];if(w=='TRUE'||w=='FALSE')l=['b',w=='TRUE'?1:0];else{let q=rf(w);if(q){let n=['r',q[0],q[1]];if(k()&&k()[1]==':'){nx();let u=nx(),q2=u&&u[0]=='w'&&rf(u[1]);if(q2)n=['g',Math.min(n[1],q2[0]),Math.min(n[2],q2[1]),Math.max(n[1],q2[0]),Math.max(n[2],q2[1])]}for(let z of rc(n))CU.add(z[0]+','+z[1]);l=n}else if(k()&&k()[1]=='('){nx();let a=[];for(;;){if(k()&&k()[1]==')')break;a.push(ex(1));if(k()&&k()[1]==',')nx()}nx();l=['c',w,a]}else l=['e',NE]}}else l=['e',NE];
while(k()&&k()[1]=='%'){nx();l=['%',l]}for(;;){let q=PR[(k()||[])[1]];if(q===undefined||q<p)break;let o=nx()[1];l=['o',o,l,ex(q+1)]}return l}
return ex(1)}
let S=new Map(),Y=new Set(),CU=new Set();const U={};
function tn(v){if(typeof v=='number')return v;if(typeof v!='string')return v==null?0:v?1:0;let m=/^ *([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%?) *$/.exec(v);if(!m)return E(VL);let n=+m[1];return m[2]?n/100:n}
function tt(v){return v==null?'':typeof v=='number'?''+(+v.toPrecision(15)):typeof v=='string'?v:v?'TRUE':'FALSE'}
function tb(v){if(typeof v!='string')return!!v;let s=v.toLowerCase();return s=='true'?true:s=='false'?false:E(VL)}
function cp(a,b){a=a==null?[0,'',false][ty(b)]:a;b=b==null?[0,'',false][ty(a)]:b;let x=ty(a),y=ty(b);if(x!=y)return x<y?-1:1;if(x<2){let c=x?a.toLowerCase():a,d=x?b.toLowerCase():b;return c<d?-1:c>d?1:0}return(a?1:0)-(b?1:0)}
function cv(c,r){let k=c+','+r,cl=S.get(k);if(!cl?.f)return cl?cl.v:null;if(Y.has(k))return E(CI);return cl.v!==U?cl.v:cl.v=ev(cl.f)}
function ev(n){let t=n[0];if(t=='n'||t=='s'||t=='b')return t=='b'?!!n[1]:n[1];if(t=='e'||t=='g')return E(t=='e'?n[1]:VL);if(t=='r')return cv(n[1],n[2]);if(t=='%'||t=='u'){let v=hx(n[1],tn);if(I(v))return v;return t=='%'?v/100:-v||0}if(t=='c')return fn(n[1],n[2]);
let o=n[1],a=ev(n[2]),b=ev(n[3]);if(I(a))return a;if(I(b))return b;if(o=='&')return tt(a)+tt(b);if(o[0]=='='||o[0]=='<'||o[0]=='>'){let c=cp(a,b);return o=='='?c==0:o=='<>'?c!=0:o[0]=='<'?(o[1]?c<=0:c<0):(o[1]?c>=0:c>0)}
a=tn(a);if(I(a))return a;b=tn(b);if(I(b))return b;if(o=='/'&&b==0)return E(DV);if(o=='^'&&a==0){if(b==0)return E(NM);if(b<0)return E(DV)}
let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:a**b;return isFinite(r)?r:E(NM)}
function rc(n){if(n[0]=='r')return[[n[1],n[2]]];if(n[0]=='g'){let a=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)a.push([c,r]);return a}return null}
function bd(q){return q[0]=='r'?[q[1],q[2],1,1]:[q[1],q[2],q[3]-q[1]+1,q[4]-q[2]+1]}
function hx(x,f){let v=ev(x);if(I(v))return v;return f(v)}
function gi(x){let v=hx(x,tn);return I(v)?v:Math.trunc(v)}
function lk(v,cs,t){let bi=-1;for(let i=0;i<cs.length;i++){let x=cs[i];if(x==null||I(x)||ty(x)!=ty(v))continue;let c=cp(x,v);if(!t){if(!c)return i}else{if(t==1?c>0:c<0)break;bi=i}}return bi}
function agg(a,md){let s=0,c=0,mn=1/0,mx=-1/0;const ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v};for(let x of a){let R=rc(x),vs=R?R.map(q=>cv(q[0],q[1])):[ev(x)];for(let v of vs){if(I(v)){if(md==4)continue;return v}if(R){if(typeof v=='number')ad(v);continue}if(md==4){c+=v!=null&&(typeof v!='string'||!I(tn(v)));continue}v=tn(v);if(I(v))return v;ad(v)}}
return md==4?c:md==2?c?mn:0:md==3?c?mx:0:!isFinite(s)?E(NM):md==1?!c?E(DV):s/c:s}
const AR={SUM:[1,0,0],AVERAGE:[1,0,1],MIN:[1,0,2],MAX:[1,0,3],COUNT:[1,0,4],CONCAT:[1,0],IF:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3]};
function fn(nm,a){let A=AR[nm];if(!A)return E(NE);if(a.length<A[0]||A[1]&&a.length>A[1])return E(VL);if(A.length>2)return agg(a,A[2]);
if(nm=='IF'){let c=hx(a[0],tb);if(I(c))return c;return c?ev(a[1]):a.length>2?ev(a[2]):false}if(nm=='CONCAT'){let o='';for(let x of a){let R=rc(x),vs=R?R.map(q=>cv(q[0],q[1])):[ev(x)];for(let v of vs){if(I(v))return v;o+=tt(v)}}return o}if(nm=='LEFT'||nm=='RIGHT'){let t=ev(a[0]);if(I(t))return t;t=tt(t);let n=1;if(a.length>1){n=gi(a[1]);if(I(n))return n}if(n<0)return E(VL);return nm=='LEFT'?t.slice(0,n):n?t.slice(-n):''}
if(nm=='LEN'){let t=ev(a[0]);if(I(t))return t;return tt(t).length}if(nm=='DATE'){let y=gi(a[0]),m=gi(a[1]),d=gi(a[2]);if(I(y))return y;if(I(m))return m;if(I(d))return d;if(y<1900||y>9999)return E(NM);let s=D(y,m,d);return s>=61&&s<=2958465?s:E(NM)}if(['YEAR','MONTH','DAY'].includes(nm)){let s=gi(a[0]);if(I(s))return s;if(!(s>=61&&s<=2958465))return E(NM);return C(s-25569)['YMD'.indexOf(nm[0])]}
if(nm=='VLOOKUP'){let v=ev(a[0]);if(I(v))return v;if(v==null)return E(NA);let q=a[1];if(q[0]!='r'&&q[0]!='g')return E(VL);let[c0,r0,w,h]=bd(q);let col=gi(a[2]);if(I(col))return col;let ap=a.length>3?hx(a[3],tb):1;if(I(ap))return ap;if(col<1)return E(VL);if(col>w)return E(RF);let ix=lk(v,Array.from({length:h},(_,i)=>cv(c0,r0+i)),ap?1:0);if(ix<0)return E(NA);return cv(c0+col-1,r0+ix)}if(nm=='INDEX'){let q=a[0];if(q[0]!='r'&&q[0]!='g')return E(VL);let[c0,r0,w,h]=bd(q);let row=gi(a[1]);if(I(row))return row;let col=1;if(a.length>2){col=gi(a[2]);if(I(col))return col}else if(h==1&&w>1){col=row;row=1}if(row<1||col<1)return E(VL);if(row>h||col>w)return E(RF);return cv(c0+col-1,r0+row-1)}if(nm=='MATCH'){let v=ev(a[0]);if(I(v))return v;if(v==null)return E(NA);let R=rc(a[1]);if(!R)return E(VL);let t=1;if(a.length>2){t=gi(a[2]);if(I(t))return t;t=Math.sign(t)}let[,,w,h]=bd(a[1]);if(h>1&&w>1)return E(NA);let ix=lk(v,R.map(z=>cv(z[0],z[1])),t);return ix<0?E(NA):ix+1}}
function run(inD,outD){for(let id of fs.readdirSync(inD)){try{let raw=fs.readFileSync(inD+'/'+id+'/workbook.txt')+'';S=new Map();Y=new Set();for(let ln of raw.split('\n')){if(!ln)continue;let[ref,ct]=ln.split('\t'),c=ref.charCodeAt(0)-65,r=+ref.slice(1)-1,k=c+','+r;if(ct[0]=='='){CU=new Set();S.set(k,{f:ps(ct.slice(1)),s:CU,v:U,ref,c,r})}else S.set(k,{v:ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)})}
function cy(k,t,s){for(let y of S.get(k).s){if(y==t)return 1;if(S.get(y)?.f&&!s.has(y)){s.add(y);if(cy(y,t,s))return 1}}return 0}for(let k of S.keys())if(S.get(k)?.f&&cy(k,k,new Set([k])))Y.add(k);
let o='';for(let cl of S.values())if(cl.f){let v=cv(cl.c,cl.r);o+=cl.ref+'\t'+(v==null?'0':v.e||(typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'))+'\n'}let q=outD+'/'+id;fs.mkdirSync(q,{recursive:true});fs.writeFileSync(q+'/values.txt',o)}catch{}}}
run(process.argv[2]||'/input',process.argv[3]||'/output');
