const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const base=pathToFileURL(path.join(__dirname,'index.html')).href;
const cases=[];
const tc=(id,module,title,data,steps,expected,risk,run)=>cases.push({id,module,title,data,steps,expected,risk,run});
const click=(p,name,scope='')=>p.locator(scope||'body').getByRole('button',{name,exact:true}).click();
const fill=(p,id,v)=>p.locator('#'+id).fill(v);
const status=async(p,v)=>assert.equal(await p.getByRole('status').innerText(),v);
const nav=(p,name)=>click(p,name,'nav');
const login=async(p,u='qa.demo',pw='Demo123!')=>{await fill(p,'username',u);await fill(p,'password',pw);await click(p,'Sign in')};
const go=async(p,screen)=>{await login(p);await nav(p,screen)};
const balances=async(p,a,b)=>{await nav(p,'Overview');assert.equal(await p.locator('#balance-Checking').innerText(),a);assert.equal(await p.locator('#balance-Savings').innerText(),b)};
const noTx=async p=>{await nav(p,'History');assert.equal(await p.locator('tbody tr').count(),0)};
const transfer=async(p,amount,from='Checking',to='Savings')=>{await nav(p,'Transfer');await p.locator('#from').selectOption(from);await p.locator('#to').selectOption(to);await fill(p,'amount',amount);await click(p,'Transfer','#transfer')};
const bill=async(p,{amount='10',payee='Demo Utilities',number='12345',confirm='12345',from='Checking'}={})=>{await nav(p,'Bill Pay');await p.locator('#from').selectOption(from);for(const [id,v] of Object.entries({amount,payee,number,confirm}))await fill(p,id,v);await click(p,'Pay bill')};
const rejectTransfer=async(p,amount,msg,from='Checking',to='Savings')=>{await login(p);await transfer(p,amount,from,to);await status(p,msg);await balances(p,'$1,000.00','$500.00');await noTx(p)};
const rejectBill=async(p,opts,msg)=>{await login(p);await bill(p,opts);await status(p,msg);await balances(p,'$1,000.00','$500.00');await noTx(p)};
const invalid='Enter a positive amount with up to two decimal places.';
tc('AUTH-01','Login','Valid login','Demo credentials','Enter correct credentials; Sign in','Welcome and overview displayed','High',async p=>{await login(p);assert.match(await p.locator('h1').innerText(),/Welcome, Demo Customer/);await balances(p,'$1,000.00','$500.00')});
for(const [id,title,u,pw] of [['02','Wrong password','qa.demo','wrong'],['03','Unknown user','unknown','Demo123!'],['04','Blank username','','Demo123!'],['05','Blank password','qa.demo','']])tc('AUTH-'+id,'Login',title,'Username '+(u||'(blank)')+'; password '+(pw||'(blank)'),'Submit login','Invalid credentials message; sign-in remains','High',async p=>{await login(p,u,pw);await status(p,'Invalid username or password.');assert.equal(await p.locator('h1').innerText(),'Sign in')});
tc('ACC-01','Accounts','Opening balances','Fresh session','Sign in; view overview','Checking $1,000 and Savings $500','High',async p=>{await login(p);await balances(p,'$1,000.00','$500.00')});
tc('ACC-02','Accounts','Empty history','Fresh session','Sign in; open History','No records displayed','Medium',async p=>{await login(p);await noTx(p)});
for(const [id,title,amt,from,to,a,b] of [
['01','Normal transfer','10','Checking','Savings','$990.00','$510.00'],
['02','Minimum cents','0.01','Checking','Savings','$999.99','$500.01'],
['03','Full balance','1000','Checking','Savings','$0.00','$1,500.00'],
['04','Reverse direction','25','Savings','Checking','$1,025.00','$475.00']])tc('XFER-'+id,'Transfer',title,amt+' '+from+' to '+to,'Sign in; Transfer; enter accounts and amount; submit; inspect balances/history','Success; Checking '+a+' and Savings '+b+'; one record','High',async p=>{await login(p);await transfer(p,amt,from,to);await status(p,'Transfer completed.');await balances(p,a,b);await nav(p,'History');assert.equal(await p.locator('tbody tr').count(),1);assert.match(await p.locator('tbody').innerText(),/Transfer/)});
for(const [id,title,amt,msg,from,to] of [
['05','Zero','0',invalid],['06','Negative','-10',invalid],['07','Blank','',invalid],['08','Non-numeric','abc',invalid],['09','Three decimal places','1.001',invalid],['10','Just above balance','1000.01','Insufficient funds.'],['11','Same account','5','Choose different accounts.','Checking','Checking']])tc('XFER-'+id,'Transfer',title,amt||'(blank)','Sign in; submit specified transfer; check balances and history',msg+' No balance change; no transaction','High',p=>rejectTransfer(p,amt,msg,from,to));
tc('BILL-01','Bill Pay','Valid bill','10; matching 12345','Sign in; Bill Pay; enter payee and amount; submit; inspect overview and history','Payment completed; Checking $990; one bill record','High',async p=>{await login(p);await bill(p);await status(p,'Bill payment completed.');await balances(p,'$990.00','$500.00');await nav(p,'History');assert.match(await p.locator('tbody').innerText(),/Bill payment.*Demo Utilities/s)});
for(const [id,title,opts,msg] of [
['02','Mismatch account numbers',{confirm:'54321'},'Account numbers do not match.'],
['03','Missing payee',{payee:''},'Enter valid payee details.'],
['04','Non-numeric account',{number:'ABCD',confirm:'ABCD'},'Enter valid payee details.'],
['05','Zero amount',{amount:'0'},invalid],
['06','Negative amount',{amount:'-5'},invalid],
['07','Insufficient funds',{amount:'1000.01'},'Insufficient funds.'],
['08','Blank amount',{amount:''},invalid]
])tc('BILL-'+id,'Bill Pay',title,JSON.stringify(opts),'Sign in; enter valid bill details except specified input; submit; inspect balances/history',msg+' No balance change; no transaction','High',p=>rejectBill(p,opts,msg));
for(const [id,filter,expected] of [['01','All',2],['02','Transfer',1],['03','Bill payment',1]])tc('HIST-'+id,'History','Filter '+filter,'One valid transfer and one bill','Sign in; make transfer and bill; open History; select '+filter,expected+' matching transaction(s)','Medium',async p=>{await login(p);await transfer(p,'10');await bill(p);await nav(p,'History');await p.locator('#filter').selectOption(filter);assert.equal(await p.locator('tbody tr').count(),expected);if(filter!=='All')assert.match(await p.locator('tbody').innerText(),new RegExp(filter))});
tc('HIST-04','History','Empty filter','One transfer only','Transfer 10; History; filter Bill payment','No matching transactions','Medium',async p=>{await login(p);await transfer(p,'10');await nav(p,'History');await p.locator('#filter').selectOption('Bill payment');assert.equal(await p.locator('tbody tr').count(),0)});
tc('PROF-01','Profile','Valid update','Name Alex Test; phone 5551234','Sign in; Profile; update fields; Save; revisit','Profile saved; values persist in session','Medium',async p=>{await go(p,'Profile');await fill(p,'name','Alex Test');await fill(p,'phone','5551234');await click(p,'Save profile');await status(p,'Profile saved.');await nav(p,'Overview');await nav(p,'Profile');assert.equal(await p.locator('#name').inputValue(),'Alex Test');assert.equal(await p.locator('#phone').inputValue(),'5551234')});
tc('PROF-02','Profile','Blank name','Empty name','Sign in; Profile; clear name; Save','Validation; original name remains','Medium',async p=>{await go(p,'Profile');await fill(p,'name','');await click(p,'Save profile');await status(p,'Enter a name and a valid phone number.');assert.equal(await p.locator('#name').inputValue(),'Demo Customer')});
tc('PROF-03','Profile','Invalid phone','abc','Sign in; Profile; enter letters in phone; Save','Validation; original phone remains','Medium',async p=>{await go(p,'Profile');await fill(p,'phone','abc');await click(p,'Save profile');await status(p,'Enter a name and a valid phone number.');assert.equal(await p.locator('#phone').inputValue(),'5550100')});
tc('SESS-01','Session','Logout','Logged-in demo user','Sign in; Logout','Sign-in shown; no account navigation','High',async p=>{await login(p);await click(p,'Logout');assert.equal(await p.locator('h1').innerText(),'Sign in');assert.equal(await p.locator('nav').count(),0)});
tc('SESS-02','Session','Reset demo','Completed transfer','Sign in; transfer 10; Reset demo; sign in','Opening balances and empty history restored','Medium',async p=>{await login(p);await transfer(p,'10');await click(p,'Reset demo');await login(p);await balances(p,'$1,000.00','$500.00');await noTx(p)});
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 const results=[];
 for(const build of [1,2])for(const c of cases){
  const p=await browser.newPage({viewport:{width:1100,height:800},deviceScaleFactor:1});await p.goto(base+'?build='+build);
  let actual='All checks matched expected result.',result='Pass';
  try{await c.run(p)}catch(e){actual=String(e.message).replace(/\s+/g,' ').slice(0,350);result='Fail'}
  if(['XFER-06','BILL-02'].includes(c.id))await p.screenshot({path:path.join(__dirname,c.id+'-build'+build+'.png'),fullPage:true});
  results.push({build,id:c.id,result,actual});await p.close();
 }
 fs.writeFileSync(path.join(__dirname,'browser-execution.json'),JSON.stringify({environment:{browser:'Chromium '+browser.version(),execution:'Playwright-driven browser checks, fresh isolated page per case',date:new Date().toISOString()},cases:cases.map(({run,...c})=>c),results},null,2));
 await browser.close();console.log(results.reduce((s,r)=>(s[r.build+' '+r.result]=(s[r.build+' '+r.result]||0)+1,s),{}));
})().catch(e=>{console.error(e);process.exitCode=1});
