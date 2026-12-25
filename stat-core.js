/* 統計學工具箱：第 2 章起共用的程式（語言、讀檔、存檔、學習紀錄、畫圖）。各章先定義 CHD（英文對照），再載入本檔，最後定義 CHP 並呼叫 boot()。 */
const DICT=Object.assign({
"不是有效的 Excel 檔":"Not a valid Excel file",
"名目":"Nominal",
"順序":"Ordinal",
"區間":"Interval",
"比率":"Ratio",
"只用來辨認個案":"Only identifies the case",
"{0}（{1}）":"{0} ({1})",
"　":" - ",
"資料太少：第一列要是變數名稱，下面至少要有 3 個個案。":"Not enough data: the first row must be variable names, with at least 3 cases below.",
"未命名":"Unnamed",
"讀取中…":"Loading…",
"這是舊格式（.xls）。請用 Excel 另存成 .xlsx 再放進來。":"This is the old format (.xls). In Excel, save it as .xlsx and try again.",
"只能讀 .xlsx、.csv 和 .omv。":"Only .xlsx, .csv and .omv files can be read.",
"找不到有資料的工作表。":"No worksheet with data was found.",
"，並存進資料夾「{0}」":" and saved it to the folder “{0}”",
"，並存在這個瀏覽器裡":" and saved it in this browser",
"；沒有存進資料夾":" (not saved to the folder)",
"已載入「{0}」{1}。":"Loaded “{0}”{1}.",
"無法讀取這個檔案，可能已損壞或不是真正的 .xlsx、.omv 檔。":"This file cannot be read. It may be damaged or not a real .xlsx or .omv file.",
"編號":"No.",
"買過飲料":"Bought drink",
"性別":"Sex",
"杯子大小":"Cup size",
"滿意度":"Satisfaction",
"氣溫":"Temperature",
"杯數":"Cups",
"消費金額":"Amount spent",
"範例資料（飲料店顧客，假設的資料）":"Sample data (drink shop customers, made up)",
"是否買過這家店的飲料":"Has bought a drink from this shop",
"1＝非常不滿意，7＝非常滿意":"1 = very dissatisfied, 7 = very satisfied",
"購買當時的氣溫，攝氏":"Temperature at the time of purchase, Celsius",
"這次花了多少元":"NT dollars spent this time",
"否":"No",
"是":"Yes",
"女":"Female",
"男":"Male",
"小杯":"Small",
"中杯":"Medium",
"大杯":"Large",
"已載入範例資料。這是假設的資料。":"Sample data loaded. The data are made up.",
"｜":"｜",
"學習紀錄檔尾的資料區塊壞了":"the data block at the end of the learning record is damaged",
"## 第 {0} 章 {1}":"## Chapter {0} {1}",
"更新：{0}":"Updated: {0}",
"### 學習自評":"### Self-assessment",
"填寫時間：{0}":"Completed: {0}",
"| 項目 | 自評（1 到 5 分） |":"| Statement | Rating (1 to 5) |",
"沒有填":"not filled in",
"練習狀況：{0}":"Practice so far: {0}",
"還有哪裡不懂：{0}":"Still unclear: {0}",
"# 統計學學習紀錄":"# Statistics learning record",
"由統計學工具箱自動更新，各章一節。檔尾的資料區塊供工具箱帶回練習內容，請不要修改。":"Updated automatically by the Statistics Toolbox, one section per chapter. The data block at the end lets the toolbox restore your work. Please do not edit it.",
"每做一步，學習紀錄會自動存檔。":"Your learning record is saved automatically after every step.",
"學習紀錄還沒有存檔。請設定資料夾，或在離開前按「下載學習紀錄」。":"Your learning record has not been saved yet. Choose a folder, or click “Download learning record” before you leave.",
"進「{0}」":"to “{0}”",
"在這個瀏覽器裡":"in this browser",
"{0} 已自動存{1}：{2}":"{0} Saved automatically {1}: {2}",
"學習紀錄沒有存成功（{0}）。請按「下載學習紀錄」保留。":"The learning record could not be saved ({0}). Click “Download learning record” to keep it.",
"還沒有練習紀錄。先做一題再下載。":"There is no learning record yet. Answer a question first, then download.",
"已下載 {0}。":"Downloaded {0}.",
"讀不到學習紀錄（{0}）。":"The learning record could not be read ({0}).",
"資料夾：":"Folder: ",
"更換資料夾":"Change folder",
"資料夾「{0}」還沒有連線。":"The folder “{0}” is not connected yet.",
"連線資料夾":"Connect folder",
"選一個自己的資料夾，學習紀錄和放進來的檔案會自動存進去，下次自動帶入。":"Choose a folder of your own. Your learning record and the files you add are saved there and loaded next time.",
"選擇資料夾":"Choose folder",
"這個瀏覽器不能連電腦的資料夾，檔案和學習紀錄會存在瀏覽器裡。用電腦教室或別人的電腦時，離開前請先下載紀錄，再按「清除」。":"This browser cannot connect to a folder on your computer, so files and the learning record are kept in the browser. On a shared computer, download your record and then click “Clear” before you leave.",
"下載學習紀錄":"Download learning record",
"取消連結":"Disconnect",
"清除":"Clear",
"現在讀不到這個資料夾。請確認資料夾還在，再按「更換資料夾」。":"This folder cannot be read now. Check that it still exists, then click “Change folder”.",
"資料夾中的檔案":"Files in the folder",
"已存的檔案":"Saved files",
"載入":"Load",
"按上方「選擇資料夾」設定後，放進來的檔案會自動存進資料夾，下次直接帶入。不設定也可以直接選檔案。":"If you click “Choose folder” above, files you add are saved there and loaded next time. You can also choose a file without setting a folder.",
"資料夾還沒有連線。按上方「連線資料夾」，就會自動帶入裡面的檔案。":"The folder is not connected yet. Click “Connect folder” above to load the files in it.",
"資料夾中還沒有可以用的資料檔，請在下方放入檔案；放入的檔案會自動存進資料夾，下次直接帶入。":"There are no data files in this folder yet. Add a file below. It will be saved to the folder and loaded next time.",
"還沒有資料檔，請在下方放入檔案。":"There are no data files yet. Add a file below.",
"讀不到這個檔案，請重新選擇。":"This file cannot be read. Please choose it again.",
"已取消連結。資料夾裡的檔案都還在。":"Disconnected. The files in the folder are still there.",
"已清除存在這個瀏覽器裡的檔案和學習紀錄。":"The files and learning record in this browser have been cleared.",
"這裡不能開啟資料夾。請下載這個網頁，用電腦的 Chrome 或 Edge 開啟；現在仍可以直接選擇檔案。":"A folder cannot be opened here. Download this page and open it in Chrome or Edge on a computer. You can still choose a file directly.",
"做完練習後，想一想這一章學會了沒有。請照實填，才知道要複習哪裡。":"When you have finished the exercises, think about how well you have learned this chapter. Answer honestly, so you know what to review.",
"這一章學會了嗎？":"How well did you learn this chapter?",
"1 分是非常不同意，5 分是非常同意。":"1 means strongly disagree, and 5 means strongly agree.",
"還有哪裡不懂？（可以不填）":"What is still unclear? (optional)",
"你的練習狀況":"Your practice so far",
"已填 {0} 題，還有 {1} 題。":"{0} answered, {1} to go.",
"四題都填好了，已經加進學習紀錄。":"All four are answered and added to your learning record.",
"現在不能切換語言，請先下載學習紀錄。":"The language cannot be changed now. Please download your learning record first.",
"已載入「{0}」。":"Loaded “{0}”.",
"中文":"中文",
"人數":"Number of people",
"線條圖":"Line plot for counts",
"長條圖":"Bar chart",
"：":": ",
"直方圖":"Histogram",
"圓餅圖":"Pie chart",
"折線圖":"Frequency polygon",
"累積百分比（%）":"Cumulative percentage (%)",
"肩形圖":"Ogive",
"盒鬚圖":"Box plot"},CHD);
/* 語言：程式裡寫中文，用 _('…{0}…',值) 取得目前語言的文字；英文對照在 DICT。b() 給學習紀錄用，英文時中英對照。 */
const LANG=(()=>{let l=new URLSearchParams(location.search).get('lang');try{if(l==='en'||l==='zh')localStorage.setItem('stat-lang',l);else l=localStorage.getItem('stat-lang')}catch(e){}return l==='en'?'en':'zh'})(),EN=LANG==='en';
const fill=(s,a)=>{const o=s.replace(/\{(\d+)\}/g,(_m,i)=>a[i]);return EN?o.replace(/ {2,}/g,' '):o},_=(k,...a)=>fill(EN&&DICT[k]!=null?DICT[k]:String(k),a),YES='是';
class Bi{constructor(z,e){this.z=z;this.e=e}toString(){if(!EN||this.z===this.e||!/[\u4e00-\u9fff]/.test(this.z))return this.z;if(this.z[0]==='|'){const e=this.e.split('|');return this.z.split('|').map((c,i)=>c.trim()&&c.trim()!==e[i].trim()?`${c.trimEnd()} / ${e[i].trim()} `:c).join('|')}return this.z.trimEnd()+' / '+this.e.replace(/^(#+ |- )/,'').trim()}}
const b=(k,...a)=>new Bi(fill(String(k),a.map(x=>x instanceof Bi?x.z:x)),fill(DICT[k]??String(k),a.map(x=>x instanceof Bi?x.e:x))),one=x=>EN?x.e:x.z;
const tr=x=>typeof x==='string'?_(x):Array.isArray(x)?x.map(tr):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,k==='k'?v:tr(v)])):x;
if(EN){document.documentElement.lang='en';document.title=_(document.title);const w=document.createTreeWalker(document.body,4),L=[];while(w.nextNode())L.push(w.currentNode);for(const n of L){if(/SCRIPT|STYLE/.test(n.parentElement.tagName))continue;const t=n.data.trim();if(DICT[t])n.data=n.data.replace(t,()=>DICT[t])}document.querySelectorAll('[aria-label]').forEach(e=>e.setAttribute('aria-label',_(e.getAttribute('aria-label'))))}
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),fmt=n=>Number(n).toLocaleString('en-US');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const val=n=>{const e=$(`input[name="${n}"]:checked`);return e?e.value:null};
/* Excel 讀檔（.xlsx）：只讀儲存格的值，不執行公式 */
async function readXlsx(buf){
 const z=await JSZip.loadAsync(buf),P=new DOMParser(),X=async n=>{const f=z.file(n);return f?P.parseFromString(await f.async('string'),'application/xml'):null},T=(e,n)=>[...e.getElementsByTagNameNS('*',n)];
 const wb=await X('xl/workbook.xml'),rl=await X('xl/_rels/workbook.xml.rels');if(!wb||!rl)throw new Error(_('不是有效的 Excel 檔'));
 const rel={};T(rl,'Relationship').forEach(r=>rel[r.getAttribute('Id')]=r.getAttribute('Target').replace(/^\/?(xl\/)?/,'xl/'));
 const ss=await X('xl/sharedStrings.xml'),S=ss?T(ss,'si').map(s=>T(s,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join('')):[];
 const st=await X('xl/styles.xml'),dt=new Set();
 if(st){const cu={};T(st,'numFmt').forEach(n=>cu[n.getAttribute('numFmtId')]=n.getAttribute('formatCode'));const cx=T(st,'cellXfs')[0];if(cx)[...cx.children].forEach((x,i)=>{const id=+x.getAttribute('numFmtId'),c=(cu[id]||'').replace(/"[^"]*"|\[[^\]]*\]/g,'');if((id>=14&&id<=17)||id===22||/[yd]/i.test(c))dt.add(i)})}
 const out=[];
 for(const s of T(wb,'sheet')){const id=[...s.attributes].find(a=>a.localName==='id'&&a.namespaceURI),doc=id&&await X(rel[id.value]);if(!doc)continue;const R=[];
  T(doc,'row').forEach(r=>{const row=[];let k=-1;[...r.children].forEach(c=>{const ref=c.getAttribute('r');if(ref){k=0;for(const ch of ref.replace(/\d+/,''))k=k*26+ch.charCodeAt(0)-64;k--}else k++;
   const t=c.getAttribute('t'),v=T(c,'v')[0];let x=null;if(t==='inlineStr')x=T(c,'t').map(e=>e.textContent).join('');else if(v){const y=v.textContent;if(t==='s')x=S[+y];else if(t==='str')x=y;else if(t==='b')x=y==='1'?'TRUE':'FALSE';else if(t==='e')x=null;else{x=Number(y);if(dt.has(+c.getAttribute('s')))x=new Date(Math.round((x-25569)*864e5)).toISOString().slice(0,10)}}
   if(x!==null&&x!=='')row[k]=x});if(row.length)R.push(row)});out.push({name:s.getAttribute('name'),aoa:R})}
 return out}
function readCsv(buf){let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(e){t=new TextDecoder('big5').decode(buf)}t=t.replace(/^\uFEFF/,'');
 const h=t.split(/\r?\n/,1)[0],sep=[',','\t',';'].sort((a,b)=>h.split(b).length-h.split(a).length)[0],R=[];let r=[],c='',q=false;
 for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"'&&c==='')q=true;else if(ch===sep){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';R.push(r);r=[]}else c+=ch}
 if(c!==''||r.length){r.push(c);R.push(r)}return R}
/* 儲存：和行銷研究工具箱同樣的做法，但資料庫名稱分開 */
const ST=(()=>{let dbp,dir=null,ok=false;const HAS=typeof showDirectoryPicker==='function';
 const db=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open('stat-store',1);r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('files')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const tx=async(s,m,f)=>{const d=await db();return new Promise((res,rej)=>{const t=d.transaction(s,m),r=f(t.objectStore(s));t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})};
 const get=k=>tx('kv','readonly',s=>s.get(k)).catch(()=>null),set=(k,v)=>tx('kv','readwrite',s=>s.put(v,k)).catch(()=>{});
 return{HAS,get,set,get dir(){return dir},get ok(){return ok},get can(){return HAS?!!(dir&&ok):true},
  async init(){if(!HAS)return;dir=await get('folder')||null;if(dir)try{ok=await dir.queryPermission({mode:'readwrite'})==='granted'}catch(e){dir=null}},
  async ask(){try{ok=await dir.requestPermission({mode:'readwrite'})==='granted'}catch(e){ok=false}return ok},
  async pick(){dir=await showDirectoryPicker({id:'stat-toolbox',mode:'readwrite'});ok=true;await set('folder',dir)},
  async list(){if(dir&&ok){const o=[];for await(const[n,h]of dir.entries())if(h.kind==='file'&&/\.(xlsx|csv|omv)$/i.test(n)&&!/^[.~]/.test(n)){const f=await h.getFile();o.push({name:n,mtime:f.lastModified,get:()=>h.getFile()})}return o.sort((a,b)=>b.mtime-a.mtime)}
   if(dir)return[];try{const a=await tx('files','readonly',s=>s.getAll());return a.filter(f=>/\.(xlsx|csv|omv)$/i.test(f.name)).map(f=>({name:f.name,mtime:f.mtime,get:async()=>new File([f.blob],f.name)})).sort((a,b)=>b.mtime-a.mtime)}catch(e){return[]}},
  async read(n){if(dir&&ok){let h;try{h=await dir.getFileHandle(n)}catch(e){if(e.name==='NotFoundError')return null;throw e}return await(await h.getFile()).text()}const f=await tx('files','readonly',s=>s.get(n));return f?await f.blob.text():null},
  async write(n,b){if(dir&&!ok)await this.ask();if(dir&&ok){const w=await(await dir.getFileHandle(n,{create:true})).createWritable();await w.write(b);await w.close();return dir.name}if(dir)throw new Error('no permission');await tx('files','readwrite',s=>s.put({name:n,blob:b,mtime:Date.now()},n));return''},
  async clear(){await tx('files','readwrite',s=>s.clear());await tx('kv','readwrite',s=>s.clear());dir=null;ok=false}}})();
const DS={file:'',H:[],R:[],lab:{},code:{},sc:{},jm:{},key:null};
const isNum=v=>typeof v==='number'||(typeof v==='string'&&v.trim()!==''&&isFinite(Number(v))),blank=v=>v==null||String(v).trim()==='',r2=(x,d=2)=>Number(x.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d}),SN={n:_('名目'),o:_('順序'),i:_('區間'),r:_('比率'),id:_('只用來辨認個案')},JN={n:'Nominal',o:'Ordinal',i:'Continuous',r:'Continuous',id:'ID'};
const colV=j=>DS.R.map(r=>r[j]).filter(v=>!blank(v)),lb=(j,v)=>{const c=DS.code[DS.H[j]];return c&&c[v]!=null?_('{0}（{1}）',v,c[v]):String(v)},vn=j=>DS.H[j]+(DS.lab[DS.H[j]]&&DS.lab[DS.H[j]]!==DS.H[j]?_('　')+DS.lab[DS.H[j]]:'');
const say=(id,m,ok)=>{const e=$(id);e.className='fb '+(ok?'ok':'no');e.textContent=m};
function codebook(a){const i=a.findIndex(r=>r.some(x=>String(x).trim()==='變數名稱')&&r.some(x=>String(x).trim()==='變數標註'));if(i<0)return;const h=a[i].map(x=>x==null?'':x),n=h.findIndex(x=>String(x).trim()==='變數名稱'),l=h.findIndex(x=>String(x).trim()==='變數標註');
 a.slice(i+1).forEach(r=>{const k=blank(r[n])?'':String(r[n]).trim();if(!k)return;if(!blank(r[l]))DS.lab[k]=String(r[l]).trim();const c={};h.forEach((x,j)=>{if(j>l&&isNum(x)&&!blank(r[j]))c[Number(x)]=String(r[j]).trim()});if(Object.keys(c).length)DS.code[k]=c})}
function setData(name,aoa,extra={}){aoa=aoa.filter(r=>r.some(v=>!blank(v)));if(aoa.length<4)throw new Error(_('資料太少：第一列要是變數名稱，下面至少要有 3 個個案。'));
 const w=Math.max(...aoa.map(r=>r.length)),seen={},keep=[];const H=Array.from({length:w},(_,j)=>{let h=blank(aoa[0][j])?'':String(aoa[0][j]).trim();if(!h&&aoa.slice(1).every(r=>blank(r[j])))return null;h=h||_('未命名')+(j+1);seen[h]=(seen[h]||0)+1;return seen[h]>1?h+'_'+seen[h]:h});H.forEach((h,j)=>h!==null&&keep.push(j));
 Object.assign(DS,{file:name,H:keep.map(j=>H[j]),R:aoa.slice(1).map(r=>keep.map(j=>{const v=r[j];return blank(v)?null:isNum(v)?Number(v):String(v).trim()})),lab:{},code:{},sc:{},jm:extra.jm||{},key:extra.key||null});if(extra.lab)DS.lab=extra.lab;if(extra.code)DS.code=extra.code;(extra.books||[]).forEach(codebook)}
async function openFile(f,keep){const n=f.name;say('#lmsg',_('讀取中…'),1);try{
  if(/\.xls$/i.test(n))throw new Error(_('這是舊格式（.xls）。請用 Excel 另存成 .xlsx 再放進來。'));if(!/\.(xlsx|csv|omv)$/i.test(n))throw new Error(_('只能讀 .xlsx、.csv 和 .omv。'));
  const b=await f.arrayBuffer();
  if(/\.omv$/i.test(n)){const o=await OMV.read(b);setData(n,[o.headers,...o.rows],{jm:Object.fromEntries(o.headers.map((h,i)=>[h,o.measures[i]]))})}
  else if(/\.csv$/i.test(n))setData(n,readCsv(b));
  else{const s=await readXlsx(b);const m=s.find(x=>x.name==='資料')||s.find(x=>x.aoa.length>3);if(!m)throw new Error(_('找不到有資料的工作表。'));setData(n,m.aoa,{books:s.filter(x=>x!==m).map(x=>x.aoa)})}
  let w='';
  if(keep){try{const l=await ST.list();if(ST.HAS?ST.dir:true){const d=await ST.write(n,f);w=d?_('，並存進資料夾「{0}」',d):_('，並存在這個瀏覽器裡')}}catch(e){w=_('；沒有存進資料夾')}}
  say('#lmsg',_('已載入「{0}」{1}。',n,w),1);CHP.data(keep);fold()}catch(e){say('#lmsg',/zip|central/i.test(e.message)?_('無法讀取這個檔案，可能已損壞或不是真正的 .xlsx、.omv 檔。'):_(e.message))}}
function demo(quiet){const K=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[_(k),v]));let a=20261225;const rnd=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},nor=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(6.2831853*rnd());
 const H=[_('編號'),_('買過飲料'),_('性別'),_('杯子大小'),_('滿意度'),_('氣溫'),_('杯數'),_('消費金額')],R=[];for(let i=1;i<=120;i++){const s=1+(rnd()*3|0),c=1+(rnd()<.35)+(rnd()<.12),t=Math.round(27+4*nor());R.push([i,1,rnd()<.45?1:0,s,i===37?null:Math.max(1,Math.min(7,Math.round(4.8+1.3*nor()))),t,c,i===88?null:Math.max(25,c*(25+s*12)+Math.round(rnd()*6)*5)])}
 setData(_('範例資料（飲料店顧客，假設的資料）'),[H.map(x=>_(x)),...R],{lab:K({買過飲料:_('是否買過這家店的飲料'),滿意度:_('1＝非常不滿意，7＝非常滿意'),氣溫:_('購買當時的氣溫，攝氏'),消費金額:_('這次花了多少元')}),code:K({買過飲料:{0:_('否'),1:_('是')},性別:{0:_('女'),1:_('男')},杯子大小:{1:_('小杯'),2:_('中杯'),3:_('大杯')}}),key:K({編號:'id',買過飲料:'n',性別:'n',杯子大小:'o',滿意度:'i',氣溫:'i',杯數:'r',消費金額:'r'})});say('#lmsg',_('已載入範例資料。這是假設的資料。'),1);CHP.data(!quiet);fold()}
/* 每一章提供 CHP：{key,no,name,tab,blank,md,merge,has,data,redraw,SV,doing,stash,unstash} */
const RF='學習紀錄_統計學.md';let REC=null,rt=null,busy=Promise.resolve(),dirty=false;
const plain=h=>{const d=document.createElement('div');d.innerHTML=String(h).replace(/<span class="ov">x<\/span>/g,'x̄');return d.textContent},tm=t=>new Date(t).toLocaleString('zh-TW',{hour12:false}),cel=s=>String(s).replace(/\|/g,_('｜')).replace(/\s*\n\s*/g,' ');
const touch=()=>{dirty=true;clearTimeout(rt);if(ST.can)rt=setTimeout(()=>saveRec(),1500);else rstat()};
const has=()=>REC.sv||CHP.has();
const DRE=/\n*<!-- stat-data\n([\s\S]*?)\n-->\s*$/,uni=(a,b,k)=>{const m=new Map();for(const x of[...(a||[]),...(b||[])])m.set(k(x),x);return[...m.values()].sort((x,y)=>(x.t??x[0])-(y.t??y[0]))};
function mergeIn(o){if(!o)return;CHP.merge(o);if(o.sv&&(!REC.sv||o.sv.t>REC.sv.t))REC.sv=o.sv;CHP.redraw();self()}
function split(o){const m=DRE.exec(o||'');let d={};if(m)try{d=JSON.parse(m[1])}catch(e){throw new Error(_('學習紀錄檔尾的資料區塊壞了'))}return{body:m?o.slice(0,m.index):o||'',d}}
function section(){const L=[`<!-- stat-${CHP.key} -->`,b('## 第 {0} 章 {1}',CHP.no,b(CHP.name)),'',b('更新：{0}',tm(Date.now())),...CHP.md()];
 if(REC.sv){const v=REC.sv;L.push('',b('### 學習自評'),'',b('填寫時間：{0}',tm(v.t)),'',b('| 項目 | 自評（1 到 5 分） |'),'| --- | --- |',...CHP.SV.map((x,i)=>`| ${b(x)} | ${v.a[i]||b('沒有填')} |`),'',b('練習狀況：{0}',CHP.doing()),'',b('還有哪裡不懂：{0}',v.q?cel(v.q):b('沒有填')))}
 return[...L,`<!-- /stat-${CHP.key} -->`].join('\n')}
function compose(o){const{body,d}=split(o);mergeIn(d[CHP.key]);d[CHP.key]=REC;const S={},rest=body.replace(/<!-- stat-(ch\d+) -->[\s\S]*?<!-- \/stat-\1 -->/g,(m,k)=>{S[k]=m;return''}).trim();S[CHP.key]=section();
 const h=rest||[b('# 統計學學習紀錄'),b('由統計學工具箱自動更新，各章一節。檔尾的資料區塊供工具箱帶回練習內容，請不要修改。')].join('\n\n');
 return[h,...Object.keys(S).sort((x,y)=>x.slice(2)-y.slice(2)).map(k=>S[k])].join('\n\n')+'\n\n<!-- stat-data\n'+JSON.stringify(d).replace(/-->/g,'--\\u003e')+'\n-->\n'}
const rstat=(m,ok=1)=>{const e=$('#rmsg');if(!e)return;e.className=ok?'sub':'warn';e.textContent=m||(ST.can?_('每做一步，學習紀錄會自動存檔。'):has()?_('學習紀錄還沒有存檔。請設定資料夾，或在離開前按「下載學習紀錄」。'):'')};
function saveRec(){clearTimeout(rt);rt=null;return busy=busy.then(async()=>{if(!ST.can||!has()||!dirty)return;dirty=false;try{const w=await ST.write(RF,new Blob([compose(await ST.read(RF))],{type:'text/markdown'}));rstat(_('{0} 已自動存{1}：{2}',new Date().toLocaleTimeString('zh-TW',{hour12:false}),w?_('進「{0}」',w):_('在這個瀏覽器裡'),RF))}catch(e){dirty=true;rstat(_('學習紀錄沒有存成功（{0}）。請按「下載學習紀錄」保留。',_(e.message)),0)}})}
async function dlRec(){if(!has())return rstat(_('還沒有練習紀錄。先做一題再下載。'),0);let o=null;try{if(ST.can)o=await ST.read(RF);o=compose(o)}catch(e){o=compose('')}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([o],{type:'text/markdown'}));a.download=RF;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);rstat(_('已下載 {0}。',RF))}
async function restore(){if(!ST.can)return;try{const o=await ST.read(RF);if(o)mergeIn(split(o).d[CHP.key])}catch(e){rstat(_('讀不到學習紀錄（{0}）。',_(e.message)),0)}if(dirty)await saveRec()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&rt)saveRec()});addEventListener('pagehide',()=>{if(rt)saveRec()});
async function fold(){let L=[],bad=0;try{L=await ST.list()}catch(e){bad=1}const f=$('#fold'),h=$('#hint'),old=$('#rmsg')?.textContent;let t;
 if(ST.HAS)t=ST.dir?(ST.ok?`<span>${_('資料夾：')}<strong>${esc(ST.dir.name)}</strong></span><button data-a="pick">${_('更換資料夾')}</button>`:`<span>${_('資料夾「{0}」還沒有連線。',esc(ST.dir.name))}</span><button class="main" data-a="ask">${_('連線資料夾')}</button><button data-a="pick">${_('更換資料夾')}</button>`):`<span>${_('選一個自己的資料夾，學習紀錄和放進來的檔案會自動存進去，下次自動帶入。')}</span><button data-a="pick">${_('選擇資料夾')}</button>`;
 else t=`<span>${_('這個瀏覽器不能連電腦的資料夾，檔案和學習紀錄會存在瀏覽器裡。用電腦教室或別人的電腦時，離開前請先下載紀錄，再按「清除」。')}</span>`;
 t+=`<button data-a="dl">${_('下載學習紀錄')}</button>`;if(ST.dir||!ST.HAS)t+=`<button data-a="clear">${ST.dir?_('取消連結'):_('清除')}</button>`;
 f.innerHTML=`<div class="bar">${t}</div><p id="rmsg" aria-live="polite" style="margin:6px 0 0"></p>`;rstat(old&&ST.can&&/^\d/.test(old)?old:'');
 h.innerHTML=bad?`<p class="warn">${_('現在讀不到這個資料夾。請確認資料夾還在，再按「更換資料夾」。')}</p>`:L.length?`<div class="bar"><label>${ST.dir?_('資料夾中的檔案'):_('已存的檔案')} <select id="fl">${L.map((x,i)=>`<option value="${i}" ${x.name===DS.file?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label><button data-a="load">${_('載入')}</button></div>`
  :`<p class="sub">${ST.HAS&&!ST.dir?_('按上方「選擇資料夾」設定後，放進來的檔案會自動存進資料夾，下次直接帶入。不設定也可以直接選檔案。'):ST.dir&&!ST.ok?_('資料夾還沒有連線。按上方「連線資料夾」，就會自動帶入裡面的檔案。'):ST.dir?_('資料夾中還沒有可以用的資料檔，請在下方放入檔案；放入的檔案會自動存進資料夾，下次直接帶入。'):_('還沒有資料檔，請在下方放入檔案。')}</p>`;
 h.onclick=async e=>{if(e.target.closest('[data-a=load]'))try{await openFile(await L[+$('#fl').value].get())}catch(x){say('#lmsg',_('讀不到這個檔案，請重新選擇。'))}};
 f.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
  try{if(a==='pick'){await saveRec();const was=ST.can&&!dirty;await ST.pick();if(was)wipe();dirty=!!has();await link()}else if(a==='ask'){if(await ST.ask())await link()}else if(a==='dl')await dlRec();else if(a==='clear'){await saveRec();const d=ST.dir;await ST.clear();if(!dirty||!d)wipe();await fold();rstat(d?_('已取消連結。資料夾裡的檔案都還在。'):_('已清除存在這個瀏覽器裡的檔案和學習紀錄。'))}}
  catch(x){if(x.name!=='AbortError')rstat(_('這裡不能開啟資料夾。請下載這個網頁，用電腦的 Chrome 或 Edge 開啟；現在仍可以直接選擇檔案。'),0)}}}
const wipe=()=>{REC={...CHP.blank(),sv:null};dirty=false;CHP.redraw();self()};
async function link(){await restore();await fold();await auto()}
const auto=async()=>{let L=[];try{L=await ST.list()}catch(e){}if(L.length&&!DS.H.length)await openFile(await L[0].get())};
/* 學習自評 */
function self(){const v=REC.sv||{a:{},q:''},e=$('#v'+CHP.tab);if(e.contains(document.activeElement)&&/TEXT|INPUT/.test(document.activeElement.tagName)&&REC.sv)return;
 e.innerHTML=`<p>${_('做完練習後，想一想這一章學會了沒有。請照實填，才知道要複習哪裡。')}</p><div class="card"><h2>${_('這一章學會了嗎？')}</h2><p class="sub">${_('1 分是非常不同意，5 分是非常同意。')}</p>${CHP.SV.map((x,i)=>`<fieldset class="rate"><legend>${i+1}. ${_(x)}</legend><div class="five">${[1,2,3,4,5].map(n=>`<label class="opt"><input type="radio" name="sv${i}" value="${n}" ${+v.a[i]===n?'checked':''}><span>${n}</span></label>`).join('')}</div></fieldset>`).join('')}<p><label>${_('還有哪裡不懂？（可以不填）')}<textarea id="svq" rows="3">${esc(v.q)}</textarea></label></p><div class="fb" id="svm" aria-live="polite"></div></div><div class="card"><h2>${_('你的練習狀況')}</h2><p style="margin:0">${one(CHP.doing())}</p></div>`;
 const msg=()=>{const n=REC.sv?Object.keys(REC.sv.a).length:0,N=CHP.SV.length;if(n)say('#svm',n<N?_('已填 {0} 題，還有 {1} 題。',n,N-n):_('四題都填好了，已經加進學習紀錄。'),1)};
 e.oninput=()=>{const a={};CHP.SV.forEach((_x,i)=>{const z=val('sv'+i);if(z)a[i]=+z});REC.sv={t:Date.now(),a,q:$('#svq').value.trim()};touch();msg()};msg()}
/* 換語言：先存檔，重新載入後接回來 */
const curTab=()=>[...Array(CHP.tab)].findIndex((_x,i)=>!$('#v'+(i+1)).hidden)+1;
async function flip(){await saveRec();const s={k:CHP.key,rec:REC,dirty,x:CHP.stash()};if(DS.key)s.demo=1;else if(DS.H.length)s.ds={file:DS.file,H:DS.H,R:DS.R,lab:DS.lab,code:DS.code,jm:DS.jm};
 try{sessionStorage.setItem('stat-flip',JSON.stringify(s))}catch(e){delete s.ds;try{sessionStorage.setItem('stat-flip',JSON.stringify(s))}catch(x){if(dirty)return rstat(_('現在不能切換語言，請先下載學習紀錄。'),0)}}
 const u=new URL(location.href);u.searchParams.set('lang',EN?'zh':'en');u.hash='p'+curTab();history.replaceState(null,'',u);location.reload()}
function back(){let s=null;try{s=JSON.parse(sessionStorage.getItem('stat-flip'));sessionStorage.removeItem('stat-flip')}catch(e){}if(!s||s.k!==CHP.key)return;mergeIn(s.rec);dirty=s.dirty;if(s.demo)demo(1);else if(s.ds){Object.assign(DS,s.ds,{key:null});say('#lmsg',_('已載入「{0}」。',DS.file),1);CHP.data(0)}CHP.unstash(s.x)}
const tab=k=>{if(k===CHP.tab)self();for(let i=1;i<=CHP.tab;i++){$('#t'+i).setAttribute('aria-selected',i===k);$('#t'+i).tabIndex=i===k?0:-1;$('#v'+i).hidden=i!==k}};
/* 啟動 */
async function boot(){REC={...CHP.blank(),sv:null};for(let i=1;i<=CHP.tab;i++){$('#t'+i).onclick=()=>tab(i);$('#t'+i).onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.key)){const n=(i+(e.key==='ArrowRight'?0:CHP.tab-2))%CHP.tab+1;tab(n);$('#t'+n).focus()}}}
 $('#lang').textContent=EN?_('中文'):'English';$('#lang').lang=EN?'zh-Hant':'en';$('#lang').onclick=flip;
 $('#choose').onclick=()=>$('#file').click();$('#file').onchange=e=>{const f=e.target.files[0];if(f)openFile(f,1);e.target.value=''};$('#demo').onclick=()=>demo();
 const d=$('#drop');d.ondragover=e=>{e.preventDefault();d.classList.add('on')};d.ondragleave=()=>d.classList.remove('on');d.ondrop=e=>{e.preventDefault();d.classList.remove('on');const f=e.dataTransfer.files[0];if(f)openFile(f,1)};
 try{localStorage.setItem('stat-last',String(CHP.no))}catch(e){}CHP.redraw();const k=/^#p(\d)$/.exec(location.hash);if(k&&+k[1]<=CHP.tab){tab(+k[1]);scrollTo(0,0)}
 try{await ST.init()}catch(e){}back();await link();self()}
/* 統計圖（SVG）。文字用 15px，寬度不足時可左右捲動 */
const tx=(x,y,t,o='')=>`<text x="${x}" y="${y}" fill="var(--ink)" ${o}>${t}</text>`,MID='text-anchor="middle"',END='text-anchor="end"',HALO='paint-order="stroke" stroke="var(--card)" stroke-width="4"',cut=(s,n=16)=>{let w=0,o='';for(const c of String(s)){w+=/[\u2e80-\uffef]/.test(c)?2:1;if(w>n)return esc(o)+'…';o+=c}return esc(o)};
const sv=(w,h,g,l)=>`<svg viewBox="0 0 ${w} ${h}" style="min-width:${Math.round(w*.72)}px;max-width:${w}px" font-size="15" font-family="inherit" role="img" aria-label="${esc(l)}">${g}</svg>`;
const ticks=(lo,hi,n=5)=>{const r=(hi-lo)/n||1,p=10**Math.floor(Math.log10(r)),s=[1,2,2.5,5,10].map(k=>k*p).find(k=>k>=r-1e-9),o=[];for(let v=Math.ceil(lo/s-1e-9)*s;v<=hi+s*1e-6;v+=s)o.push(+v.toFixed(6));return o},n1=v=>r2(v,2);
/* 座標框：回傳 X(比例 0~1)、Y(數值) 與底圖 */
function frame({lo=0,hi,yl,xl,w=560,h=310}){const T=ticks(lo,hi),top=Math.max(hi,T[T.length-1]),L=58,B=h-56,Y=v=>B-(v-lo)/(top-lo)*(B-34),X=f=>L+f*(w-L-26);return{X,Y,B,w,h,g:T.map(t=>`<line x1="${L}" x2="${w-26}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/>`+tx(L-7,Y(t)+5,n1(t),END)).join('')+`<line x1="${L}" x2="${w-26}" y1="${B}" y2="${B}" stroke="var(--gl)" stroke-width="1.5"/>`+tx(10,18,yl)+tx((L+w-26)/2,h-8,xl,MID)}}
function bars({l,v,yl=_('人數'),xl='',lo=0,t=null,thin=0}){const F=frame({lo,hi:Math.max(...v)*(lo?1.005:1.06),yl,xl}),n=l.length,k=1/n;return sv(F.w,F.h,F.g+v.map((x,i)=>{const c=F.X((i+.5)*k),W=thin?5:Math.min(70,(F.w-80)*k*.62);return`<rect x="${c-W/2}" y="${F.Y(x)}" width="${W}" height="${Math.max(0,F.B-F.Y(x))}" fill="var(--s)"/>`+tx(c,F.Y(x)-6,t?t[i]:n1(x),MID)+tx(c,F.B+20,cut(l[i],Math.max(5,62/n)),MID)}).join(''),(thin?_('線條圖'):_('長條圖'))+(LANG==='en'?': ':_('：'))+l.map((a,i)=>a+' '+(t?t[i]:n1(v[i]))).join('; '))}
function hist({b,c,yl=_('人數'),xl='',one=0}){const F=frame({hi:Math.max(...c,1)*1.08,yl,xl}),n=c.length,sk=Math.ceil(b.length/11);return sv(F.w,F.h,F.g+c.map((x,i)=>`<rect x="${F.X(i/n)}" y="${F.Y(x)}" width="${F.X((i+1)/n)-F.X(i/n)}" height="${F.B-F.Y(x)}" fill="${one-1===i?'var(--p)':'var(--sbg)'}" stroke="var(--s)" stroke-width="1.5"/>`+(n<16?tx((F.X(i/n)+F.X((i+1)/n))/2,F.Y(x)-5,n1(x),MID):'')).join('')+b.map((x,i)=>i%sk?'':tx(F.X(i/n),F.B+20,n1(x),MID)).join(''),_('直方圖'))}
const GR=['var(--s)','var(--gl)','var(--p)','var(--g)','var(--sbg)','var(--line)'];
function pie({l,v}){const S=v.reduce((a,b)=>a+b,0);let a=-Math.PI/2;const C=185,R=118;return sv(560,310,v.map((x,i)=>{const e=a+x/S*2*Math.PI,m=(a+e)/2,p=q=>`${(280+R*Math.cos(q)).toFixed(2)} ${(152+R*Math.sin(q)).toFixed(2)}`,big=e-a>Math.PI?1:0,s=v.length===1||x===S?`<circle cx="280" cy="152" r="${R}" fill="${GR[i%6]}"/>`:`<path d="M280 152L${p(a)}A${R} ${R} 0 ${big} 1 ${p(e)}Z" fill="${GR[i%6]}" stroke="var(--card)" stroke-width="2"/>`;const lx=280+(R+14)*Math.cos(m),ly=152+(R+18)*Math.sin(m);a=e;return s+(x?tx(lx,ly+3,`${cut(l[i],14)} ${n1(x/S*100)}%`,Math.cos(m)<-.15?END:Math.cos(m)<.15?MID:''):'')}).join(''),_('圓餅圖'))}
/* s:[{n,v}] 各組共用橫軸 x；time 時每個點都標數值 */
/* 圖例放在橫軸名稱下面，一列放不下就換列 */
function legend(ns,w,h,mk){let x=58,y=h+14,g='';ns.forEach((n,i)=>{const t=cut(n,20),W=44+[...t].reduce((a,c)=>a+(/[\u2e80-\uffef]/.test(c)?15:8.5),0)+18;if(x+W>w&&x>58){x=58;y+=24}g+=mk(i,x,y)+tx(x+38,y+5,t);x+=W});return{g,h:y+14}}
function lines({x,s,yl,xl='',val=0,hi}){const F=frame({hi:hi||Math.max(...s.flatMap(q=>q.v))*1.08,yl,xl}),n=x.length,k=i=>F.X((i+.5)/n),sk=Math.ceil(n/10),Lg=s.length>1?legend(s.map(q=>q.n),F.w,F.h,(j,x,y)=>`<line x1="${x}" x2="${x+30}" y1="${y}" y2="${y}" stroke="${GR[[0,2,1][j]??1]}" stroke-width="3" ${j?`stroke-dasharray="${j*4+3} 4"`:''}/>`):null;return sv(F.w,Lg?Lg.h:F.h,F.g+s.map((q,j)=>`<polyline points="${q.v.map((y,i)=>k(i)+','+F.Y(y)).join(' ')}" fill="none" stroke="${GR[[0,2,1][j]??1]}" stroke-width="2.5" ${j?`stroke-dasharray="${j*4+3} 4"`:''}/>`+q.v.map((y,i)=>`<circle cx="${k(i)}" cy="${F.Y(y)}" r="4" fill="${GR[[0,2,1][j]??1]}"/>`+(val?tx(k(i),F.Y(y)-9,n1(y),MID+' '+HALO):'')).join('')).join('')+(Lg?Lg.g:'')+x.map((t,i)=>i%sk?'':tx(k(i),F.B+20,esc(t),MID)).join(''),_('折線圖'))}
function ogive({b,c,xl='',mark=null}){const F=frame({hi:100,yl:_('累積百分比（%）'),xl}),n=b.length-1,P=[0,...c],sk=Math.ceil(b.length/11);let g=`<polyline points="${P.map((y,i)=>F.X(i/n)+','+F.Y(y)).join(' ')}" fill="none" stroke="var(--s)" stroke-width="2.5"/>`+P.map((y,i)=>`<circle cx="${F.X(i/n)}" cy="${F.Y(y)}" r="4" fill="var(--s)"/>`+(i&&n<13?tx(F.X(i/n)-6,F.Y(y)-8,n1(y),END+' '+HALO):'')).join('');if(mark!==null){const i=P.findIndex(y=>y>=mark),f=(i-1+(mark-P[i-1])/((P[i]-P[i-1])||1))/n;g+=`<path d="M58 ${F.Y(mark)}H${F.X(f)}V${F.B}" fill="none" stroke="var(--p)" stroke-width="1.8" stroke-dasharray="5 4"/>`}return sv(F.w,F.h,F.g+g+b.map((x,i)=>i%sk?'':tx(F.X(i/n),F.B+20,n1(x),MID)).join(''),_('肩形圖'))}
const qt=(a,p)=>{const s=[...a].sort((x,y)=>x-y),k=(s.length-1)*p,i=Math.floor(k);return s[i]+(k-i)*((s[i+1]??s[i])-s[i])};
function five(a){const q1=qt(a,.25),me=qt(a,.5),q3=qt(a,.75),f=1.5*(q3-q1),i=a.filter(x=>x>=q1-f&&x<=q3+f);return{q1,me,q3,lo:Math.min(...i),hi:Math.max(...i),out:a.filter(x=>x<q1-f||x>q3+f)}}
function boxes({g,xl='',val=0}){const all=g.flatMap(q=>[q.f.lo,q.f.hi,...q.f.out]),a=Math.min(...all),z=Math.max(...all),T=ticks(a,z,6),st=T.length>1?T[1]-T[0]:1,lo=Math.min(a,T[0]-(T[0]>a?st:0)),hi=Math.max(z,T[T.length-1]+(T[T.length-1]<z?st:0)),w=560,H=74,L=112,X=v=>L+(v-lo)/((hi-lo)||1)*(w-L-24),h=g.length*H+70;return sv(w,h,ticks(lo,hi,6).map(t=>`<line x1="${X(t)}" x2="${X(t)}" y1="14" y2="${h-52}" stroke="var(--line)"/>`+tx(X(t),h-32,n1(t),MID)).join('')+g.map((q,i)=>{const y=i*H+56,f=q.f,k=(v,t,d)=>val?tx(X(v),y-26-(d||0),n1(v),MID+' font-size="14"'):'';return tx(L-14,y+5,cut(q.n,12),END)+`<path d="M${X(f.lo)} ${y}H${X(f.q1)}M${X(f.q3)} ${y}H${X(f.hi)}M${X(f.lo)} ${y-10}V${y+10}M${X(f.hi)} ${y-10}V${y+10}" stroke="var(--ink)" stroke-width="1.6"/><rect x="${X(f.q1)}" y="${y-20}" width="${Math.max(1,X(f.q3)-X(f.q1))}" height="40" fill="var(--sbg)" stroke="var(--s)" stroke-width="1.6"/><path d="M${X(f.me)} ${y-20}V${y+20}" stroke="var(--s)" stroke-width="4"/>`+f.out.map(v=>`<circle cx="${X(v)}" cy="${y}" r="4.5" fill="var(--p)"/>`).join('')+['lo','q1','me','q3','hi'].map(z=>k(f[z])).join('')}).join('')+tx((L+w-24)/2,h-8,xl,MID),_('盒鬚圖'))}
