/* Executes the actual demo script with a minimal DOM adapter, not a browser.
   It checks form event handlers and state. No screenshots or browser claims. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function instance(build){
  const nodes=new Map(), menus=[];
  function node(id){if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',dataset:{}});return nodes.get(id)}
  const app=node('app');
  Object.defineProperty(app,'innerHTML',{set(h){this.markup=h;menus.length=0;for(const m of h.matchAll(/<(input|select|form|button|div)\b[^>]*\bid="([^"]+)"[^>]*>/g)){const n=node(m[2]);n.value=(m[0].match(/\bvalue="([^"]*)"/)||[])[1]||'';if(m[1]==='select')n.value=m[2]==='filter'?'All':'Checking';n.onclick=null;n.onsubmit=null;n.onchange=null}for(const m of h.matchAll(/data-nav="([^"]+)"/g))menus.push({dataset:{nav:m[1]}})},get(){return this.markup}});
  const document={querySelector:q=>node(q.slice(1)),getElementById:node,querySelectorAll:q=>q==='[data-nav]'?menus:[]};
  const ctx=vm.createContext({document,location:{search:'?build='+build},URLSearchParams,Intl});
  vm.runInContext(code,ctx);
  const get=()=>JSON.parse(vm.runInContext('JSON.stringify({s,message,error})',ctx));
  const submit=(id,fields)=>{for(const [k,v] of Object.entries(fields))node(k).value=String(v);assert.equal(typeof node(id).onsubmit,'function');node(id).onsubmit({preventDefault(){}})};
  const nav=t=>{const m=menus.find(x=>x.dataset.nav===t);assert.ok(m);m.onclick()};
  const login=(username='qa.demo',password='Demo123!')=>submit('login',{username,password});
  const xfer=(amount,from='Checking',to='Savings')=>{nav('Transfer');submit('transfer',{amount,from,to})};
  const bill=(fields={})=>{nav('Bill Pay');submit('bill',{from:'Checking',payee:'Demo Utilities',number:'12345',confirm:'12345',amount:'10',...fields})};
  const profile=(name,phone)=>{nav('Profile');submit('profile',{name,phone})};
  const filter=t=>{nav('History');node('filter').value=t;node('filter').onchange();return node('results').innerHTML};
  return {get,login,xfer,bill,profile,filter,nav,node,app};
}
const cases=[];
function tc(id,req,title,data,steps,expected,risk,fn){cases.push({id,req,title,data,steps,expected,risk,fn})}
const st=a=>a.get().s, msg=a=>a.get().message;
const check=(a,c,s,n)=>{assert.deepEqual(st(a).accounts.map(x=>x.cents),[c,s]);assert.equal(st(a).tx.length,n)};
const reject=(a,message)=>{assert.equal(msg(a),message);assert.equal(a.get().error,true);check(a,100000,50000,0)};
const invalid='Enter a positive amount with up to two decimal places.';
tc('AUTH-01','R01','Valid login','qa.demo / Demo123!','Enter valid credentials and submit','Welcome; overview is displayed','High',a=>{a.login();assert.equal(st(a).logged,true);assert.equal(st(a).screen,'Overview')});
for(const [id,title,u,p] of [['02','Wrong password','qa.demo','wrong'],['03','Unknown user','unknown','Demo123!'],['04','Blank username','','Demo123!'],['05','Blank password','qa.demo','']])tc('AUTH-'+id,'R01',title,JSON.stringify([u,p]),'Enter specified credentials; submit','Invalid credentials; user remains signed out','High',a=>{a.login(u,p);assert.equal(st(a).logged,false);assert.equal(msg(a),'Invalid username or password.')});
tc('ACC-01','R02','Opening balances','Fresh demo','Sign in; Overview','Checking $1,000; Savings $500','High',a=>{a.login();check(a,100000,50000,0);assert.match(a.app.innerHTML,/\$1,000\.00/)});
tc('ACC-02','R02','Empty history','Fresh demo','Sign in and open History','No matching transactions','Medium',a=>{a.login();a.nav('History');assert.match(a.app.innerHTML,/No matching transactions/);check(a,100000,50000,0)});
for(const [id,title,amt,from,to,c,s] of [['01','Normal transfer','10','Checking','Savings',99000,51000],['02','Minimum cent','0.01','Checking','Savings',99999,50001],['03','Full balance','1000','Checking','Savings',0,150000],['04','Reverse transfer','25','Savings','Checking',102500,47500]])tc('XFER-'+id,'R03',title,amt+' '+from+' → '+to,'Sign in; select accounts; enter amount; submit; inspect balances/history','Success; Checking '+(c/100)+' and Savings '+(s/100)+'; one transfer','High',a=>{a.login();a.xfer(amt,from,to);assert.equal(msg(a),'Transfer completed.');check(a,c,s,1);assert.equal(st(a).tx[0].type,'Transfer')});
for(const [id,title,amt,m,from,to] of [['05','Zero','0',invalid],['06','Negative','-10',invalid],['07','Blank','',invalid],['08','Non-numeric','abc',invalid],['09','Three decimals','1.001',invalid],['10','Above balance','1000.01','Insufficient funds.'],['11','Same account','5','Choose different accounts.','Checking','Checking']])tc('XFER-'+id,'R04',title,amt||'(blank)','Sign in; submit specified transfer; review balances/history',m+' Balances unchanged; no transaction','High',a=>{a.login();a.xfer(amt,from,to);reject(a,m)});
tc('BILL-01','R05','Valid bill payment','Demo Utilities; 12345/12345; $10','Sign in; enter bill details; submit; inspect balance/history','Payment accepted; Checking $990; one bill record','High',a=>{a.login();a.bill();assert.equal(msg(a),'Bill payment completed.');check(a,99000,50000,1);assert.equal(st(a).tx[0].type,'Bill payment')});
for(const [id,title,fields,m] of [['02','Mismatched confirmation',{confirm:'54321'},'Account numbers do not match.'],['03','Missing payee',{payee:''},'Enter valid payee details.'],['04','Non-numeric account',{number:'ABCD',confirm:'ABCD'},'Enter valid payee details.'],['05','Zero amount',{amount:'0'},invalid],['06','Negative amount',{amount:'-5'},invalid],['07','Insufficient funds',{amount:'1000.01'},'Insufficient funds.'],['08','Blank amount',{amount:''},invalid]])tc('BILL-'+id,'R06',title,JSON.stringify(fields),'Sign in; enter otherwise valid bill details with specified input; submit; inspect balance/history',m+' No payment posted','High',a=>{a.login();a.bill(fields);reject(a,m)});
for(const [id,f,n] of [['01','All',2],['02','Transfer',1],['03','Bill payment',1]])tc('HIST-'+id,'R07','Filter '+f,'One transfer and one bill','Complete both transactions; History; select '+f,n+' matching transaction(s)','Medium',a=>{a.login();a.xfer('10');a.bill();const h=a.filter(f);assert.equal((h.match(/<tbody>[\s\S]*?<\/tbody>/)[0].match(/<tr>/g)||[]).length,n);if(f!=='All')assert.match(h,new RegExp(f))});
tc('HIST-04','R07','Empty filter','One transfer only','Transfer 10; History; filter Bill payment','No matching records','Medium',a=>{a.login();a.xfer('10');assert.match(a.filter('Bill payment'),/No matching transactions/)});
tc('PROF-01','R08','Valid profile update','Alex Test; 5551234','Sign in; Profile; update name and phone; Save; revisit','Both fields persist in session','Medium',a=>{a.login();a.profile('Alex Test','5551234');assert.equal(msg(a),'Profile saved.');a.nav('Overview');a.nav('Profile');assert.equal(st(a).name,'Alex Test');assert.equal(st(a).phone,'5551234')});
for(const [id,title,name,phone] of [['02','Blank name','','5550100'],['03','Invalid phone','Demo Customer','abc']])tc('PROF-'+id,'R08',title,JSON.stringify([name,phone]),'Sign in; Profile; submit specified details','Validation; original profile remains','Medium',a=>{a.login();a.profile(name,phone);assert.equal(msg(a),'Enter a name and a valid phone number.');assert.equal(st(a).name,'Demo Customer');assert.equal(st(a).phone,'5550100')});
tc('SESS-01','R09','Logout','Authenticated user','Click logout','Sign-in screen; account controls hidden','High',a=>{a.login();a.node('logout').onclick();assert.equal(st(a).logged,false);assert.match(a.app.innerHTML,/<h1>Sign in<\/h1>/)});
tc('SESS-02','R09','Reset demo','A completed transfer','Reset; sign in again','Initial balances; no transaction','Medium',a=>{a.login();a.xfer('10');a.node('reset').onclick();a.login();check(a,100000,50000,0)});
const results=[];
for(const build of [1,2])for(const c of cases){const a=instance(build);let result='Pass',detail='All assertions matched';try{c.fn(a)}catch(e){result='Fail';detail=e.message.replace(/\s+/g,' ')}const o=a.get();results.push({build,id:c.id,result,detail,observed:{message:o.message,balances:o.s.accounts.map(x=>({id:x.id,cents:x.cents})),transactions:o.s.tx,loggedIn:o.s.logged,screen:o.s.screen}})}
const report={method:'Node.js VM with minimal DOM adapter executing the original script and invoking form handlers. Not a full browser run.',date:new Date().toISOString(),node:process.version,cases:cases.map(({fn,...c})=>c),results};
fs.writeFileSync(path.join(__dirname,'execution.json'),JSON.stringify(report,null,2));
console.table([1,2].map(build=>({build,planned:cases.length,passed:results.filter(x=>x.build===build&&x.result==='Pass').length,failed:results.filter(x=>x.build===build&&x.result==='Fail').length})));
for(const x of results.filter(x=>x.result==='Fail'))console.log(x.build,x.id,x.detail,x.observed);
