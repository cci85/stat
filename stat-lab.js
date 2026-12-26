/* 第 4 章起共用；本檔的英文對照先併入 DICT */
Object.assign(DICT,{
"雙尾：不等於":"Two-tailed: not equal to",
"右尾：大於":"Right-tailed: greater than",
"左尾：小於":"Left-tailed: less than",
"數字的變數（例如金額、分數）":"a variable with numbers (such as amounts or scores)",
"分組的變數（例如性別、品牌）":"a grouping variable (such as gender or brand)",
"剛好分成兩組的變數（例如性別）":"a variable with exactly two groups (such as gender)",
"分成三組以上的變數":"a variable with three or more groups",
"只有幾個整數值的變數（例如杯數、分數）":"a variable with only a few whole-number values (such as cups or ratings)",
"數字或分組的變數":"a variable with numbers or groups",
"拒絕 H₀":"Reject H₀",
"不拒絕 H₀":"Do not reject H₀",
"顯著":"Significant",
"不顯著":"Not significant",
"機率密度圖":"Probability density chart",
"信賴區間圖":"Confidence interval chart",
"百分比長條圖":"Percentage bar chart",
"散佈圖":"Scatter plot",
"放入資料":"Load data",
"把檔案拖到這裡，或按「選擇檔案」。可以讀 Excel（.xlsx）、CSV 和 jamovi 檔（.omv）。第一列要是變數名稱。":"Drag a file here, or click “Choose file”. Excel (.xlsx), CSV and jamovi (.omv) files can be read. The first row must be variable names.",
"選擇檔案":"Choose file",
"載入範例資料":"Load sample data",
"選變數":"Choose variables",
"輸入數字":"Enter the numbers",
"先在第一頁放入資料。":"Load data on the first tab first.",
"圖":"Chart",
"結果":"Result",
"寫下你的解讀":"Write your reading",
"你的解讀":"Your reading",
"存下這段解讀":"Save this reading",
"← 統計學工具箱首頁":"← Statistics Toolbox home",
"統計學工具箱｜第 {0} 章 {1}":"Statistics toolbox | Chapter {0} {1}",
"學習自評":"Self-assessment",
"所有計算都在你的瀏覽器裡完成，不會上傳資料。":"All calculations are done in your browser. No data are uploaded.",
"練習":"Exercises",
"{0}：{1}":"{0}: {1}",
"這份資料沒有適合的變數。這裡需要：{0}。":"This data set has no suitable variable. It needs {0}.",
"怎麼讀":"How to read it",
"算出來的數字：{0}。":"Numbers you calculated: {0}.",
"先算出結果，再寫解讀。":"Get a result first, then write your reading.",
"再多寫一點：數字代表什麼？對店家有什麼用？":"Write a little more: what do the numbers mean? How can the shop use them?",
"已加進學習紀錄。":"Added to your learning record.",
"已存下的解讀":"Readings you have saved",
"推薦意願":"Recommend",
"加購點心":"Bought a snack",
"1＝非常不可能推薦，7＝非常可能推薦":"1 = very unlikely to recommend, 7 = very likely to recommend",
"這次有沒有加購點心":"Whether a snack was added this time",
"沒有":"None",
"有":"Yes",
"步驟 {0}　{1}":"Step {0}: {1}",
"檢查答案":"Check answer",
"看答案":"Show answer",
"完成":"Finished",
"重做一次":"Start again",
"請選一個。":"Choose one answer.",
"請填答案。":"Fill in the answer.",
"全部完成了。":"All finished.",
"請先選答案。":"Choose an answer first.",
"還有 {0} 題。":"{0} more to go.",
"無":"none",
"**{0}**（{1}）":"**{0}** ({1})",
"- 資料：{0}":"- Data: {0}",
"- 算出來的數字：{0}":"- Numbers calculated: {0}",
"- 自己寫的解讀：{0}":"- Own reading: {0}",
"執行過程：":"Steps taken:",
"- {0}　{1}":"- {0}　{1}",
"：沒有做完":": not finished",
"第 {0} 次作答（{1}）{2}":"Attempt {0} ({1}){2}",
"| 步驟 | 答錯過的答案 | 結果 | 最後的答案 |":"| Step | Wrong answers given | Result | Final answer |",
"看過答案（答錯 {0} 次）":"looked at the answer (wrong {0} time(s))",
"答錯 {0} 次":"wrong {0} time(s)",
"一次答對":"correct on the first try",
"還沒答對":"not answered correctly yet",
"| 題目 | 選錯過的答案 | 正確的答案 |":"| Question | Wrong answers chosen | Correct answer |",
"看過答案。":"Looked at the answers.",
"{0}。":"{0}.",
"寫了 {0} 段解讀":"{0} readings written",
"做完了":"finished",
"還沒做完":"not finished",
"；":";",
"放入資料「{0}」：{1} 個個案、{2} 個欄位":"Loaded “{0}”: {1} cases and {2} fields"});
/* 統計學工具箱：第 4 章起共用的版面、統計計算與圖。各章提供 NO、NAMEZ、SV、TZ、TB（和 SCZ），再呼叫 start()。 */
/* ===== 統計分配 ===== */
const lgam=z=>{const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.001208650973866179,-.000005395239384953];let y=z,t=z+5.5,s=1.000000000190015;t-=(z+.5)*Math.log(t);for(const q of c)s+=q/++y;return-t+Math.log(2.5066282746310005*s/z)};
const igam=(a,x)=>{if(x<=0)return 0;if(x<a+1){let s=1/a,d=s,n=a;for(let i=0;i<2000;i++){d*=x/++n;s+=d;if(Math.abs(d)<Math.abs(s)*1e-15)break}return s*Math.exp(-x+a*Math.log(x)-lgam(a))}let B=x+1-a,c=1e300,d=1/B,h=d;for(let i=1;i<2000;i++){const an=-i*(i-a);B+=2;d=an*d+B;if(Math.abs(d)<1e-300)d=1e-300;c=B+an/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;const e=d*c;h*=e;if(Math.abs(e-1)<1e-15)break}return 1-Math.exp(-x+a*Math.log(x)-lgam(a))*h};
const ibeta=(x,a,c)=>{if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(lgam(a+c)-lgam(a)-lgam(c)+a*Math.log(x)+c*Math.log(1-x)),cf=(x,a,c)=>{let C=1,D=1-(a+c)*x/(a+1);if(Math.abs(D)<1e-300)D=1e-300;D=1/D;let h=D;for(let m=1;m<1000;m++){const m2=2*m;let q=m*(c-m)*x/((a-1+m2)*(a+m2));D=1+q*D;if(Math.abs(D)<1e-300)D=1e-300;C=1+q/C;if(Math.abs(C)<1e-300)C=1e-300;D=1/D;h*=D*C;q=-(a+m)*(a+c+m)*x/((a+m2)*(a+1+m2));D=1+q*D;if(Math.abs(D)<1e-300)D=1e-300;C=1+q/C;if(Math.abs(C)<1e-300)C=1e-300;D=1/D;const e=D*C;h*=e;if(Math.abs(e-1)<1e-15)break}return h};return x<(a+1)/(a+c+2)?bt*cf(x,a,c)/a:1-bt*cf(1-x,c,a)/c};
const zsf=z=>z>0?(1-igam(.5,z*z/2))/2:1-zsf0(-z),zsf0=z=>(1-igam(.5,z*z/2))/2,zcdf=z=>1-zsf(z),zpdf=z=>Math.exp(-z*z/2)/2.5066282746310002;
const tsf=(t,v)=>t>=0?ibeta(v/(v+t*t),v/2,.5)/2:1-ibeta(v/(v+t*t),v/2,.5)/2,tpdf=(t,v)=>Math.exp(lgam((v+1)/2)-lgam(v/2)-(v+1)/2*Math.log(1+t*t/v))/Math.sqrt(v*Math.PI);
const csf=(x,v)=>1-igam(v/2,x/2),cpdf=(x,v)=>x<=0?0:Math.exp((v/2-1)*Math.log(x)-x/2-v/2*Math.log(2)-lgam(v/2)),fsf=(f,a,c)=>f<=0?1:ibeta(c/(c+a*f),c/2,a/2),fpdf=(x,a,c)=>x<=0?0:Math.exp(lgam((a+c)/2)-lgam(a/2)-lgam(c/2)+a/2*Math.log(a/c)+(a/2-1)*Math.log(x)-(a+c)/2*Math.log(1+a*x/c));
const inv=(sf,p,lo,hi)=>{for(let i=0;i<200;i++){const m=(lo+hi)/2;sf(m)>p?lo=m:hi=m}return(lo+hi)/2},zq=p=>inv(zsf,p,-40,40),tq=(p,v)=>inv(t=>tsf(t,v),p,-1e4,1e4),cq=(p,v)=>inv(x=>csf(x,v),p,0,1e5),fq=(p,a,c)=>inv(x=>fsf(x,a,c),p,0,1e5);
/* Tukey 成偶檢定的 p 值（studentized range） */
const Zt=(()=>{const N=1600,L=[];for(let i=0;i<=N;i++)L.push(zcdf(-8+i*.01));return z=>{if(z<=-8)return 0;if(z>=8)return 1;const u=(z+8)*100,i=Math.floor(u);return L[i]+(u-i)*(L[Math.min(N,i+1)]-L[i])}})();
const wr=(w,k)=>{if(w<=0)return 0;let s=0;const n=160,h=16/n;for(let i=0;i<=n;i++){const z=-8+i*h;s+=(i===0||i===n?1:i%2?4:2)*zpdf(z)*(Zt(z)-Zt(z-w))**(k-1)}return Math.min(1,k*s*h/3)};
const qsf=(q,k,v)=>{const n=120,sd=1/Math.sqrt(2*v),lo=Math.max(1e-6,1-9*sd),hi=1+9*sd*(v<10?2:1),h=(hi-lo)/n,c=v/2*Math.log(v)-lgam(v/2)-(v/2-1)*Math.log(2);let s=0;for(let i=0;i<=n;i++){const x=lo+i*h;s+=(i===0||i===n?1:i%2?4:2)*Math.exp(c+(v-1)*Math.log(x)-v*x*x/2)*wr(q*x,k)}return Math.max(0,1-s*h/3)};

/* ===== 小工具 ===== */
const N=(x,d=2)=>x==null||!isFinite(x)?'—':r2(x,d).replace(/^-/,'−'),F2=(x,d=2)=>x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/^-(?=0*\.?0*$)/,'').replace(/^-/,'−'),pf=p=>p<.001?'< 0.001':p>.999?'> 0.999':p.toFixed(3),pe=p=>p<.001||p>.999?`p ${pf(p)}`:`p = ${pf(p)}`,near=(a,c,e=.006)=>Math.abs(a-c)<=e,sum=a=>a.reduce((x,y)=>x+y,0),avg=a=>sum(a)/a.length,vr=(a,m=avg(a))=>sum(a.map(x=>(x-m)**2))/(a.length-1),R=(a,z)=>Array.from({length:z-a+1},(_x,i)=>a+i);
const num=k=>{const v=$(k).value.trim();return v===''?null:Number(v)},table=(h,r,c='')=>`<div class="scroll"><table class="nowrap ${c}"><tr>${h.map(x=>`<th scope="col">${x}</th>`).join('')}</tr>${r.map(q=>`<tr${q.hit?' class="hit"':''}>${(q.c||q).map((x,i)=>i?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</table></div>`,H3=x=>`<h3 style="margin:16px 0 6px">${x}</h3>`,al2=[['0.05','0.05'],['0.01','0.01'],['0.1','0.10']],tail3=[['2',_('雙尾：不等於')],['r',_('右尾：大於')],['l',_('左尾：小於')]];
const nm1=j=>{const h=DS.H[j],l=DS.lab[h];return l&&l.length<13&&!DS.key&&h.length<6&&!/[\u4e00-\u9fff]/.test(h)?l:h},full=j=>DS.H[j]+(DS.lab[DS.H[j]]&&DS.lab[DS.H[j]]!==DS.H[j]?' '+DS.lab[DS.H[j]]:''),optL=j=>DS.key||/[\u4e00-\u9fff]/.test(DS.H[j])?DS.H[j]:full(j).slice(0,38),lbl=(j,v)=>{const c=DS.code[DS.H[j]];return c&&c[v]!=null?String(c[v]):String(v)},E1=j=>esc(cut0(nm1(j))),cut0=s=>s.length>16?s.slice(0,15)+'…':s;
const uq=j=>[...new Set(colV(j))].sort((a,c)=>typeof a==='number'&&typeof c==='number'?a-c:String(a)>String(c)?1:-1),nums=j=>colV(j).length>2&&colV(j).every(x=>typeof x==='number'),idc=j=>{const a=colV(j);return a.length>9&&uq(j).length===a.length&&(a.every(Number.isInteger)||typeof a[0]==='string')&&(DS.key?DS.key[DS.H[j]]==='id':a.every((x,i)=>typeof x==='string'||!i||x===a[i-1]+1)||/id|編號|學號|序號|^no/i.test(DS.H[j]))};
/* 程度答案（例如 1 到 7 分）：本課程視為連續型變數 */
const isN=j=>{const u=uq(j),c=DS.code[DS.H[j]];return nums(j)&&u.length>2&&!idc(j)&&(u.length>4&&u.every(Number.isInteger)&&(!c||!Object.keys(c).length||Object.values(c).some(t=>/同意|滿意|喜歡|重要|可能|agree|satisf|like|important/i.test(t)))||!(c&&Object.keys(c).length>=u.length)&&(u.length>4||!u.every(Number.isInteger)||DS.key&&DS.key[DS.H[j]]==='r'))};
const FT={n:isN,q:j=>!isN(j)&&!idc(j)&&uq(j).length>1&&uq(j).length<13,q2:j=>!isN(j)&&uq(j).length===2,q3:j=>FT.q(j)&&uq(j).length>2,d:j=>nums(j)&&!idc(j)&&(isN(j)||!DS.code[DS.H[j]])&&uq(j).length>2&&uq(j).length<16&&uq(j).every(Number.isInteger),a:j=>isN(j)||FT.q(j)},FN={n:_('數字的變數（例如金額、分數）'),q:_('分組的變數（例如性別、品牌）'),q2:_('剛好分成兩組的變數（例如性別）'),q3:_('分成三組以上的變數'),d:_('只有幾個整數值的變數（例如杯數、分數）'),a:_('數字或分組的變數')};
const rows=js=>DS.R.filter(r=>js.every(j=>!blank(r[j]))),dec=(p,a)=>p<a?_('拒絕 H₀'):_('不拒絕 H₀'),sig=(p,a)=>p<a?_('顯著'):_('不顯著');
const byG=(y,g)=>uq(g).map(z=>({n:lbl(g,z),d:rows([y,g]).filter(r=>r[g]===z).map(r=>r[y])})).filter(q=>q.d.length);
const ciM=(a,c=.95)=>{const m=avg(a),s=Math.sqrt(vr(a)),se=s/Math.sqrt(a.length),t=tq((1-c)/2,a.length-1);return{n:a.length,m,s,se,t,e:t*se,lo:m-t*se,hi:m+t*se}};
/* 最小平方法 */
function ols(y,X){const n=y.length,Z=y.map((_x,i)=>[1,...X.map(c=>c[i])]),k=Z[0].length,A=R(0,k-1).map(i=>R(0,k-1).map(j=>sum(Z.map(r=>r[i]*r[j])))),I=A.map((r,i)=>[...r,...R(0,k-1).map(j=>+(i===j))]);
 for(let i=0;i<k;i++){let p=i;for(let r=i+1;r<k;r++)if(Math.abs(I[r][i])>Math.abs(I[p][i]))p=r;[I[i],I[p]]=[I[p],I[i]];if(Math.abs(I[i][i])<1e-9*Math.max(1,A[i][i]))return null;const d=I[i][i];I[i]=I[i].map(x=>x/d);for(let r=0;r<k;r++)if(r!==i){const f=I[r][i];I[r]=I[r].map((x,c)=>x-f*I[i][c])}}
 const V=I.map(r=>r.slice(k)),Q=R(0,k-1).map(i=>sum(Z.map((r,t)=>r[i]*y[t]))),B=V.map(r=>sum(r.map((x,j)=>x*Q[j]))),h=Z.map(r=>sum(r.map((x,j)=>x*B[j]))),e=y.map((x,i)=>x-h[i]),sse=sum(e.map(x=>x*x)),my=avg(y),sst=sum(y.map(x=>(x-my)**2)),df=n-k,mse=sse/df,se=V.map((r,i)=>Math.sqrt(r[i]*mse)),r2v=1-sse/sst,f=(sst-sse)/(k-1)/mse,sy=Math.sqrt(sst/(n-1));
 return{n,k,B,se,V,h,e,sse,sst,ssr:sst-sse,df,mse,r2:r2v,ar:1-mse/(sst/(n-1)),f,pf:fsf(f,k-1,df),t:B.map((x,i)=>x/se[i]),p:B.map((x,i)=>2*tsf(Math.abs(x/se[i]),df)),beta:B.map((x,i)=>i?x*Math.sqrt(vr(X[i-1]))/sy:null),vif:B.map((_x,i)=>i?V[i][i]*sum(X[i-1].map(z=>(z-avg(X[i-1]))**2)):null)}}
const lev=G=>{const D=G.map(a=>{const m=avg(a);return a.map(x=>Math.abs(x-m))});return aov(D)},aov=G=>{const al=G.flat(),m=avg(al),k=G.length,n=al.length,ssa=sum(G.map(a=>a.length*(avg(a)-m)**2)),sse=sum(G.map(a=>vr(a)*(a.length-1))),f=ssa/(k-1)/(sse/(n-k));return{k,n,m,ssa,sse,sst:ssa+sse,msa:ssa/(k-1),mse:sse/(n-k),f,p:fsf(f,k-1,n-k),eta:ssa/(ssa+sse)}};

/* ===== 圖 ===== */
const PG=['var(--s)','var(--sbg)','var(--gl)','var(--g)','var(--p)','var(--line)'],PT=['var(--card)','var(--ink)','var(--card)','var(--ink)','var(--card)','var(--ink)'];
function plane({x0,x1,y0=0,y1,xl,yl,w=560,h=320,L=62,yt=1,xt=null}){const B=h-54,X=v=>L+(v-x0)/((x1-x0)||1)*(w-L-22),Y=v=>B-(v-y0)/((y1-y0)||1)*(B-36);return{X,Y,B,w,h,L,g:(yt?ticks(y0,y1).filter(t=>t<=y1+1e-9).map(t=>`<line x1="${L}" x2="${w-22}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/>`+tx(L-7,Y(t)+5,+t.toFixed(4),END)).join(''):'')+`<line x1="${L}" x2="${w-22}" y1="${B}" y2="${B}" stroke="var(--gl)" stroke-width="1.5"/>`+(xt||ticks(x0,x1,6).filter(t=>t<=x1+1e-9).map(t=>[t,N(t)])).map(([v,t])=>`<line x1="${X(v)}" x2="${X(v)}" y1="${B}" y2="${B+5}" stroke="var(--gl)"/>`+tx(X(v),B+21,t,MID)).join('')+tx(10,18,yl||'')+tx((L+w-22)/2,h-8,xl||'',MID)}}
/* 密度曲線：sh=[[起,迄]] 塗深色，mk=[[位置,文字]] 畫箭頭 */
function dens({f,lo,hi,sh=[],mk=[],xl,xt,yl=''}){const xs=R(0,200).map(i=>lo+(hi-lo)*i/200),v=xs.map(f).filter(isFinite),P=plane({x0:lo,x1:hi,y1:Math.max(...v)*1.12,xl,yl,yt:0,L:24,h:270,xt}),pt=x=>`${P.X(x).toFixed(1)},${P.Y(Math.min(f(x),Math.max(...v))).toFixed(1)}`;
 return sv(P.w,P.h,P.g+sh.map(([a,z])=>{a=Math.max(a,lo);z=Math.min(z,hi);if(z<=a)return'';return`<polygon points="${P.X(a)},${P.B} ${R(0,80).map(i=>pt(a+(z-a)*i/80)).join(' ')} ${P.X(z)},${P.B}" fill="var(--s)" opacity=".8"/>`}).join('')+`<polyline points="${xs.map(pt).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2"/>`+mk.map(([x,t],i)=>{const c=Math.max(lo,Math.min(hi,x)),q=P.X(c);return`<line x1="${q}" x2="${q}" y1="${44+i*18}" y2="${P.B}" stroke="var(--p)" stroke-width="2.5" stroke-dasharray="6 4"/>`+tx(Math.max(60,Math.min(P.w-60,q)),38+i*18,t,MID+' font-weight="600" '+HALO)}).join(''),_('機率密度圖'))}
function ciPlot(L,{ref=null,xl='',pct=0}={}){const w=560,H=46,left=172,a=[...L.flatMap(q=>[q.lo,q.hi]),...(ref===null?[]:[ref])].filter(isFinite),sp=(Math.max(...a)-Math.min(...a))||1,lo=Math.min(...a)-sp*.08,hi=Math.max(...a)+sp*.08,h=L.length*H+66,X=v=>left+(v-lo)/(hi-lo)*(w-left-24);
 return sv(w,h,ticks(lo,hi,5).filter(t=>t<=hi).map(t=>`<line x1="${X(t)}" x2="${X(t)}" y1="10" y2="${h-50}" stroke="var(--line)"/>`+tx(X(t),h-31,N(t)+(pct?'%':''),MID)).join('')+(ref===null?'':`<line x1="${X(ref)}" x2="${X(ref)}" y1="6" y2="${h-50}" stroke="var(--p)" stroke-width="2" stroke-dasharray="6 4"/>`)+L.map((q,i)=>{const y=i*H+34;return tx(left-12,y+5,cut(q.n,16),END)+`<path d="M${X(q.lo)} ${y}H${X(q.hi)}M${X(q.lo)} ${y-7}V${y+7}M${X(q.hi)} ${y-7}V${y+7}" stroke="var(--${q.dim?'gl':'s'})" stroke-width="2.5"/><circle cx="${X(q.m)}" cy="${y}" r="5.5" fill="var(--${q.dim?'gl':'s'})"/>`+tx(X(q.m),y-11,N(q.m)+(pct?'%':''),MID+' font-size="14" '+HALO)}).join('')+tx((left+w)/2,h-8,xl,MID),_('信賴區間圖'))}
function stack(L,cs){const w=560,H=48,left=130,Lg=legend(cs.map(c=>cut0(c)),w,L.length*H+52,(i,x,y)=>`<rect x="${x+8}" y="${y-8}" width="20" height="16" fill="${PG[i%6]}" stroke="var(--s)"/>`),h=L.length*H+52,X=p=>left+p*(w-left-24);
 return sv(w,Lg.h,L.map((q,i)=>{const n=sum(q.v);let a=0;return tx(left-10,i*H+37,cut(q.n,13),END)+q.v.map((v,j)=>{const p=v/n,x=X(a);a+=p;return`<rect x="${x}" y="${i*H+14}" width="${Math.max(0,X(a)-x)}" height="36" fill="${PG[j%6]}" stroke="var(--s)" stroke-width="1"/>`+(p>.085?tx((x+X(a))/2,i*H+37,(p*100).toFixed(1)+'%',`${MID} style="fill:${PT[j%6]}"`):'')}).join('')}).join('')+ticks(0,100,5).map(t=>tx(X(t/100),h-24,t+'%',MID)).join('')+Lg.g,_('百分比長條圖'))}
const bins=a=>{const m=Math.min(...a),M=Math.max(...a),r=(M-m)/(Math.floor(Math.log2(a.length))+2)||1,p=10**Math.floor(Math.log10(r));let w=+([1,2,5,10].map(k=>k*p).find(k=>k>=r-1e-9)).toFixed(6);if(a.every(Number.isInteger))w=Math.max(1,w);const L=+(Math.floor(m/w+1e-9)*w).toFixed(6),K=Math.floor((M-L)/w+1e-9)+1,c=Array(K).fill(0);a.forEach(x=>c[Math.min(K-1,Math.floor((x-L)/w+1e-9))]++);return{L,w,K,c}};
/* 直方圖加常態曲線；數值是整數時，長條的中心對準整數 */
function histn(a,{xl,m=null,s=null,ref=null,yl=_('人數'),B=null}){const q=B||bins(a),sh=a.every(Number.isInteger)&&q.w===1?-.5:0,x0=q.L+sh,x1=x0+q.K*q.w,pad=m===null?0:(x1-x0)*.06,f=m===null?null:x=>a.length*q.w*zpdf((x-m)/s)/s,P=plane({x0:x0-pad,x1:x1+pad,y1:Math.max(...q.c,f?f(m):0)*1.12,xl,yl});
 return sv(P.w,P.h,P.g+q.c.map((c,i)=>`<rect x="${P.X(x0+i*q.w)}" y="${P.Y(c)}" width="${P.X(q.w)-P.X(0)}" height="${P.B-P.Y(c)}" fill="var(--sbg)" stroke="var(--s)" stroke-width="1.3"/>`).join('')+(f?`<polyline points="${R(0,150).map(i=>{const x=x0-pad+(x1-x0+2*pad)*i/150;return P.X(x).toFixed(1)+','+P.Y(f(x)).toFixed(1)}).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`:'')+(ref===null?'':`<line x1="${P.X(ref)}" x2="${P.X(ref)}" y1="30" y2="${P.B}" stroke="var(--p)" stroke-width="2.5" stroke-dasharray="6 4"/>`),_('直方圖'))}
function scat(x,y,{xl,yl,B=null,mk=null}){const g=new Map();x.forEach((v,i)=>{const k=v+'|'+y[i];g.set(k,(g.get(k)||0)+1)});const a=Math.min(...x),z=Math.max(...x),c=Math.min(...y),d=Math.max(...y),px=(z-a)*.06||1,py=(d-c)*.08||1,P=plane({x0:a-px,x1:z+px,y0:c-py,y1:d+py,xl,yl,h:350}),mx=Math.max(...g.values()),ln=B?[a-px*.5,z+px*.5].map(v=>[v,B[0]+B[1]*v]):null;
 return sv(P.w,P.h,`<clipPath id="cp"><rect x="${P.L}" y="30" width="${P.w-P.L-22}" height="${P.B-30}"/></clipPath>`+P.g+`<g clip-path="url(#cp)">`+[...g].map(([k,n])=>{const[u,v]=k.split('|').map(Number);return`<circle cx="${P.X(u)}" cy="${P.Y(v)}" r="${(mx>1?3+9*Math.sqrt(n/mx):4.5).toFixed(1)}" fill="var(--s)" opacity=".45" stroke="var(--s)"/>`}).join('')+(ln?`<line x1="${P.X(ln[0][0])}" y1="${P.Y(ln[0][1])}" x2="${P.X(ln[1][0])}" y2="${P.Y(ln[1][1])}" stroke="var(--p)" stroke-width="3"/>`:'')+(mk?`<circle cx="${P.X(mk[0])}" cy="${P.Y(mk[1])}" r="7" fill="var(--p)" stroke="var(--card)" stroke-width="2"/>`:'')+'</g>',_('散佈圖'))}

/* ===== 版面 ===== */
const st={},isL=i=>TB[i].k==='data'||TB[i].k==='calc',LI=()=>TB.map((_x,i)=>i).filter(isL);let ld=-1;
const load=`<div class="card"><h2>${_('放入資料')}</h2><div id="hint" class="fold"></div><div class="drop" id="drop"><p style="margin:0 0 8px">${_('把檔案拖到這裡，或按「選擇檔案」。可以讀 Excel（.xlsx）、CSV 和 jamovi 檔（.omv）。第一列要是變數名稱。')}</p><div class="bar" style="margin:0"><button class="main" id="choose">${_('選擇檔案')}</button><button id="demo">${_('載入範例資料')}</button><input type="file" id="file" accept=".xlsx,.csv,.omv" hidden></div></div><div class="fb" id="lmsg" aria-live="polite"></div></div>`;
const labH=(t,i)=>`<p>${t.i}</p>${i===ld?load:''}<div id="n${i}" class="card" hidden><p style="margin:0">${_('先在第一頁放入資料。')}</p></div><div id="w${i}"><div class="two"><div><div class="card"><h2>${t.k==='data'?_('選變數'):_('輸入數字')}</h2><div id="o${i}"></div><div id="m${i}" aria-live="polite"></div></div>${t.wd?'</div><div>':''}<div class="card draw"><h2>${_('圖')}</h2><div id="d${i}" class="scroll" tabindex="0" aria-label="${_('圖')}"></div></div></div>${t.wd?'</div>':''}<div class="card draw"><h2>${_('結果')}</h2><div id="a${i}"></div><div id="j${i}"></div></div>${t.wd?'':'</div>'}<div class="card"><h2>${_('寫下你的解讀')}</h2><p>${t.a}</p><p class="sub" id="s${i}"></p><label class="sub" for="x${i}">${_('你的解讀')}</label><textarea id="x${i}" rows="4"></textarea><div class="bar" style="margin:12px 0 0"><button class="main" id="b${i}">${_('存下這段解讀')}</button></div><div class="fb" id="e${i}" aria-live="polite"></div><div id="h${i}" style="margin-top:14px"></div></div></div>`;
const stepH=(t,i)=>`<p>${t.i}</p><div class="two"><div><div class="card"><p class="q" style="margin:0">${t.q}</p></div><div id="p${i}"></div></div><div class="card draw"><h2>${_('圖')}</h2><div id="g${i}" class="scroll" tabindex="0" aria-label="${_('圖')}"></div></div></div>`;
function mount(){const n=TB.length+1;$('#app').innerHTML=`<header><div class="top">${window.SOLO?'<span></span>':`<a href="../" class="sub">${_('← 統計學工具箱首頁')}</a>`}<button id="lang">English</button></div><h1>${_('統計學工具箱｜第 {0} 章 {1}',NO,_(NAMEZ))}</h1><p class="sub">${_('所有計算都在你的瀏覽器裡完成，不會上傳資料。')}</p><div class="card fold" id="fold"></div><nav role="tablist" aria-label="${_('練習')}">${[...TZ.map(x=>_(x)),_('學習自評')].map((t,i)=>`<button role="tab" id="t${i+1}" aria-controls="v${i+1}" aria-selected="${i===0}">${t}</button>`).join('')}</nav></header><main>${TB.map((t,i)=>`<section id="v${i+1}" role="tabpanel" aria-labelledby="t${i+1}" ${i?'hidden':''}>${isL(i)?labH(t,i):t.k==='steps'?stepH(t,i):`<p>${t.i}</p><div id="z${i}"></div>`}</section>`).join('')}<section id="v${n}" role="tabpanel" aria-labelledby="t${n}" hidden></section>${ld<0?'<div hidden><div id="hint"></div><div id="drop"></div><button id="choose"></button><button id="demo"></button><input type="file" id="file"><div id="lmsg"></div></div>':''}</main>`}

/* ===== 用資料或數字計算 ===== */
const L0=()=>({log:[],nt:[]}),rl=i=>REC.L[i]=REC.L[i]||L0();
function lg(i,s){const l=rl(i).log;if(l.length&&l[l.length-1][1]===s)return;l.push([Date.now(),s]);if(l.length>300)l.splice(0,l.length-300);touch()}
/* 停下來 1.2 秒，才把這次分析寫進執行過程 */
function later(i){const s=st[i];clearTimeout(s.t);if(!s.mv||!s.r)return;const x=_('{0}：{1}',s.r.h,s.r.s);s.t=setTimeout(()=>lg(i,(TB[i].k==='data'?DS.file+_('　'):'')+x),1200)}
const pickV=(i,c)=>{const v=st[i].v,ex=(c.x||[]).map(k=>v[k]);return DS.H.map((_h,j)=>j).filter(j=>FT[c.f](j)&&!ex.includes(j))};
function form(i){const s=st[i],v=s.v,fid=document.activeElement&&document.activeElement.id;let bad='',H=[],ids='';
 /* 選了變數才會出現的選項：重做到選項不再改變 */
 for(let g=0;g<4;g++){bad='';H=[];const O=TB[i].opts(v),k=O.map(c=>c.id).join();for(const c of O){const id=`c${i}_${c.id}`;
  if(c.y==='var'){const L=pickV(i,c);if(!L.length&&!c.opt){bad=c.f;break}if(!(c.opt&&v[c.id]==null)&&!L.includes(v[c.id]))v[c.id]=c.opt?null:c.d?c.d(L)??L[0]:L[0];H.push(`<p><label>${c.l}<br><select id="${id}" data-c="${c.id}" data-t="v">${c.opt?`<option value="">${c.opt}</option>`:''}${L.map(j=>`<option value="${j}" ${j===v[c.id]?'selected':''}>${esc(optL(j))}</option>`).join('')}</select></label></p>`)}
  else if(c.y==='multi'){const L=pickV(i,c);if(L.length<(c.mn||1)){bad=c.f;break}v[c.id]=(v[c.id]||c.d(L)).filter(j=>L.includes(j));H.push(`<fieldset><legend>${c.l}</legend><div class="mul">${L.slice(0,40).map(j=>`<label class="opt"><input type="checkbox" data-c="${c.id}" data-t="m" value="${j}" id="${id}_${j}" ${v[c.id].includes(j)?'checked':''}><span>${esc(optL(j))}</span></label>`).join('')}</div></fieldset>`)}
  else if(c.y==='sel'){const O=c.o;if(!O.some(o=>String(o[0])===String(v[c.id])))v[c.id]=String(c.d??O[0][0]);H.push(`<p><label>${c.l}<br><select id="${id}" data-c="${c.id}" data-t="s">${O.map(([k,t])=>`<option value="${esc(k)}" ${String(k)===String(v[c.id])?'selected':''}>${esc(t)}</option>`).join('')}</select></label></p>`)}
  else if(c.y==='btn')H.push(`<p><button type="button" id="${id}" data-c="${c.id}" data-t="b">${c.l}</button></p>`);
  else{if(v[c.id]===undefined)v[c.id]=String(typeof c.d==='function'?c.d(v):c.d);H.push(`<p><label>${c.l}<br><input type="${c.y==='txt'?'text':'number'}" step="any" id="${id}" data-c="${c.id}" data-t="i" value="${esc(v[c.id])}"></label></p>`)}}if(k===ids)break;ids=k}
 $('#o'+i).innerHTML=bad?`<p class="warn">${_('這份資料沒有適合的變數。這裡需要：{0}。',FN[bad])}</p>`:`<div class="form">${H.join('')}</div>`;s.bad=!!bad;
 $('#o'+i).oninput=e=>{const t=e.target,k=t.dataset.c;if(!k)return;s.mv=1;if(t.dataset.t==='i'){v[k]=t.value;return draw(i)}if(t.dataset.t==='v')v[k]=t.value===''?null:+t.value;else if(t.dataset.t==='m')v[k]=[...$('#o'+i).querySelectorAll(`[data-c="${k}"]:checked`)].map(x=>+x.value);else v[k]=t.value;const f=TB[i].ch;if(f)f(k,v);form(i)};
 $('#o'+i).onclick=e=>{const t=e.target.closest('[data-t=b]');if(t){s.mv=1;v[t.dataset.c]=(v[t.dataset.c]||0)+1;draw(i)}};
 if(fid&&fid.startsWith(`c${i}_`)&&$('#'+fid))$('#'+fid).focus();draw(i)}
function draw(i){const s=st[i];let r=null;if(!s.bad){r=TB[i].run(s.v);if(typeof r==='string')r={w:[r]}}r=r||{};$('#m'+i).innerHTML=(r.w||[]).map(x=>`<p class="warn">${x}</p>`).join('');$('#a'+i).innerHTML=r.a||'';$('#d'+i).innerHTML=r.d||'';$('#j'+i).innerHTML=r.j&&r.j.length?`<div class="read"><h3>${_('怎麼讀')}</h3><ul>${r.j.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:'';$('#s'+i).textContent=r.s?_('算出來的數字：{0}。',r.s):'';s.r=r.s?r:null;later(i)}
const v2=(s,k)=>{const x=String(s[k]??'').trim();return x===''?NaN:Number(x)};
function note(i){const e=$('#x'+i),x=e.value.trim(),s=st[i];if(!s.r)return say('#e'+i,_('先算出結果，再寫解讀。'));if(x.length<8)return say('#e'+i,_('再多寫一點：數字代表什麼？對店家有什麼用？'));rl(i).nt.push({t:Date.now(),f:TB[i].k==='data'?DS.file:'',h:s.r.h,s:s.r.s,x});e.value='';say('#e'+i,_('已加進學習紀錄。'),1);notes(i);touch()}
function notes(i){const L=REC.L[i]?.nt||[];$('#h'+i).innerHTML=L.length?`<h3>${_('已存下的解讀')}</h3>${L.map(x=>`<p><strong>${esc(x.h)}</strong><br>${esc(x.s)}<br>${esc(x.x)}</p>`).join('')}`:''}
function ready(){const ok=DS.H.length>0;TB.forEach((t,i)=>{if(t.k!=='data')return;$('#w'+i).hidden=!ok;$('#n'+i).hidden=ok||i===ld;if(ok)form(i)})}
/* 範例資料多加兩欄，讓後面各章有得分析 */
function more(){if(!DS.key||DS.H.length>8)return;let a=7;const rnd=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},K=[_('推薦意願'),_('加購點心')],s=4,g=2;DS.H.push(...K);DS.R.forEach(r=>{r.push(Math.max(1,Math.min(7,Math.round((r[s]??5)*.6+1.5+(rnd()+rnd()+rnd()-1.5)*1.6))),rnd()<(r[g]?.2:.5)?1:0)});DS.lab[K[0]]=_('1＝非常不可能推薦，7＝非常可能推薦');DS.lab[K[1]]=_('這次有沒有加購點心');DS.code[K[1]]={0:_('沒有'),1:_('有')};DS.key[K[0]]='i';DS.key[K[1]]='n'}

/* ===== 一步一步的練習 ===== */
/* 填數字：[標題, 說明, 答案, 誤差, 對了的說明, 提示函式]；選擇：[標題, 說明, 選項, 答案, 對了的說明, 各選項提示] */
const nst=(h,l,a,e,m,hint)=>({h,l,a,e,m,hint}),rst=(h,l,o,a,m,k)=>({h,l,o,a,m,k});
const W0=()=>({s:0,lg:[],at:null,tr:0}),WK={};
function rcs(i,p,r,m){const w=WK[i];if(!w.at){w.at={t:Date.now(),st:[]};(REC.S[i]=REC.S[i]||[]).push(w.at)}const s=w.at.st[w.s]=w.at.st[w.s]||{w:[]};if(r===0)s.w.push(p);else{s.a=m;if(r===2)s.sh=1;if(w.s===TB[i].S.length-1)w.at.d=1}touch()}
function steps(i,focus){const w=WK[i],S=TB[i].S,e=$('#p'+i),c=S[w.s];w.tr=0;e.innerHTML=w.lg.map((l,k)=>`<div class="card done"><h3>${_('步驟 {0}　{1}',k+1,S[k].h)}</h3><p style="margin:0">${l}</p></div>`).join('')+(c?`<form class="card"><h3 tabindex="-1">${_('步驟 {0}　{1}',w.s+1,c.h)}</h3>${c.o?`<fieldset><legend class="sub">${c.l}</legend>${c.o.map(([k,t])=>`<label class="opt"><input type="radio" name="r${i}" value="${k}"><span>${t}</span></label>`).join('')}</fieldset>`:`<label>${c.l}<br><input type="number" step="any" id="i${i}"></label>`}<div class="bar" style="margin:14px 0 0"><button class="main">${_('檢查答案')}</button><button type="button" class="zz" hidden>${_('看答案')}</button></div><div class="fb" aria-live="polite"></div></form>`:`<div class="card" tabindex="-1" id="f${i}"><h2>${_('完成')}</h2><p>${TB[i].end}</p><button id="r${i}">${_('重做一次')}</button></div>`);
 if(c){const f=e.querySelector('form'),fb=f.querySelector('.fb'),nx=m=>{w.lg.push(m);w.s++;steps(i,1)};f.onsubmit=v=>{v.preventDefault();fb.className='fb no';let a,ok,h,p;if(c.o){a=val('r'+i);if(!a)return fb.textContent=_('請選一個。');ok=a===c.a;h=c.k[a];p=c.o.find(o=>o[0]===a)[1]}else{a=num('#i'+i);if(a===null)return fb.textContent=_('請填答案。');ok=near(a,c.a,c.e);h=c.hint(a);p=String(a)}rcs(i,p,ok?1:0,c.m);if(ok)return nx(c.m);fb.innerHTML=h;if(++w.tr>1)f.querySelector('.zz').hidden=false};f.querySelector('.zz').onclick=()=>{rcs(i,'',2,c.m);nx(c.m)}}
 else $('#r'+i).onclick=()=>{WK[i]=W0();steps(i);scrollTo(0,0)};$('#g'+i).innerHTML=TB[i].g(w.s);if(focus)(c?e.querySelector('form h3'):$('#f'+i)).focus()}

/* ===== 選擇題（每章最多一組） ===== */
let QZ=[],SC=[],qi=-1;const setQ=()=>{QZ=typeof SCZ==='undefined'?[]:SCZ;SC=QZ.map(x=>({a:x.a,s:_(x.s),e:_(x.e),o:x.o.map(([k,t])=>[k,_(t)]),k:Object.fromEntries(Object.entries(x.k).map(([k,t])=>[k,_(t)]))}));qi=TB.findIndex(x=>x.k==='quiz')},bold=s=>s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>'),plainQ=s=>String(s).replace(/\*\*/g,'');
let qa=[],qt0=null,qn=0;
function start2(){qa=SC.map(()=>null);qt0=null;qn=0;quiz()}
function quiz(msg){const done=qa.every((z,i)=>z===SC[i].a),T=(x,k)=>x.o.find(o=>o[0]===k)[1];$('#z'+qi).innerHTML=`<form class="card" id="fq">${SC.map((x,i)=>`<fieldset class="jd"><legend>${i+1}. ${bold(x.s)}</legend>${qa[i]===x.a?`<p class="okl" style="margin:0"><strong>${T(x,x.a)}</strong><br>${x.e}</p>`:`<div class="five">${x.o.map(([k,t])=>`<label class="opt"><input type="radio" name="m${i}" value="${k}" ${qa[i]===k?'checked':''}><span>${t}</span></label>`).join('')}</div>${qa[i]?`<div class="fb no">${x.k[qa[i]]}</div>`:''}`}</fieldset>`).join('')}${done?'':`<div class="bar" style="margin:14px 0 0"><button class="main">${_('檢查答案')}</button>${qn>1?`<button type="button" id="qz">${_('看答案')}</button>`:''}</div>`}<div class="${done?'fb ok':'fb no'}" id="eq" aria-live="polite">${done?_('全部完成了。'):msg||''}</div>${done?`<button type="button" id="qr">${_('重做一次')}</button>`:''}</form>`;
 const rec=()=>{if(!qt0){qt0={t:Date.now(),w:SC.map(()=>[])};REC.Q.push(qt0)}};
 $('#fq').onsubmit=e=>{e.preventDefault();const z=SC.map((x,i)=>qa[i]===x.a?x.a:val('m'+i));if(!z.some((v,i)=>v&&qa[i]!==SC[i].a))return $('#eq').textContent=_('請先選答案。');rec();z.forEach((v,i)=>{if(v&&v!==SC[i].a&&!qt0.w[i].includes(v))qt0.w[i].push(v)});qa=z;qn++;qt0.d=qa.every((v,i)=>v===SC[i].a)?1:0;touch();const n=qa.filter((v,i)=>v!==SC[i].a).length;quiz(n?_('還有 {0} 題。',n):'');$('#eq').scrollIntoView({block:'nearest'})};
 if($('#qz'))$('#qz').onclick=()=>{rec();qt0.sh=1;qt0.d=1;qa=SC.map(x=>x.a);touch();quiz()};if($('#qr'))$('#qr').onclick=()=>{start2();scrollTo(0,0)}}

/* ===== 學習紀錄 ===== */
const sta=s=>String(s).replace(/\*/g,'\\*');
function md(){const L=[],ms=w=>w.length?w.map(x=>cel(plain(x))).join('<br>'):b('無');
 TB.forEach((t,i)=>{const T=`### ${b(TZ[i])}`;
  if(isL(i)){const p=REC.L[i];if(!p||!p.log.length&&!p.nt.length)return;L.push('',T);p.nt.forEach(x=>L.push('',b('**{0}**（{1}）',cel(x.h),tm(x.t)),'',...(x.f?[b('- 資料：{0}',cel(x.f))]:[]),b('- 算出來的數字：{0}',sta(cel(x.s))),b('- 自己寫的解讀：{0}',cel(x.x))));if(p.log.length)L.push('',b('執行過程：'),'',...p.log.map(([t,s])=>b('- {0}　{1}',tm(t),sta(cel(s)))))}
  else if(t.k==='steps'){if(!(REC.S[i]||[]).length)return;L.push('',T);REC.S[i].forEach((a,n)=>{L.push('',b('第 {0} 次作答（{1}）{2}',n+1,tm(a.t),a.d?'':b('：沒有做完')),'',b('| 步驟 | 答錯過的答案 | 結果 | 最後的答案 |'),'| --- | --- | --- | --- |');a.st.forEach((s,x)=>s&&t.S[x]&&L.push(`| ${x+1}. ${cel(plain(t.S[x].h))} | ${ms(s.w)} | ${s.sh?b('看過答案（答錯 {0} 次）',s.w.length):s.a?s.w.length?b('答錯 {0} 次',s.w.length):b('一次答對'):b('還沒答對')} | ${cel(plain(s.a||''))} |`))})}
  else if(REC.Q.length){L.push('',T);REC.Q.forEach((a,n)=>{L.push('',b('第 {0} 次作答（{1}）{2}',n+1,tm(a.t),a.d?'':b('：沒有做完')),'',b('| 題目 | 選錯過的答案 | 正確的答案 |'),'| --- | --- | --- |');QZ.forEach((x,k)=>{const T=z=>b(x.o.find(o=>o[0]===z)[1]);L.push(`| ${plainQ(b(x.s))} | ${ms(a.w[k].map(T))} | ${T(x.a)} |`)});if(a.sh)L.push('',b('看過答案。'))})}});
 return L}
function doing(){return b('{0}。',new Bi(...['z','e'].map(l=>TB.map((_t,i)=>{const w=isL(i)?b('寫了 {0} 段解讀',REC.L[i]?.nt.length||0):(TB[i].k==='steps'?REC.S[i]||[]:REC.Q).some(a=>a.d)?b('做完了'):b('還沒做完');return b(TZ[i])[l]+(l==='z'?b('：'):': ')+w[l]}).join(l==='z'?b('；'):'; '))))}
let CHP;const chp=()=>({key:'ch'+NO,no:NO,name:NAMEZ,tab:TB.length+1,SV,doing,md,blank:()=>({f:1,L:{},S:{},Q:[]}),has:()=>REC.Q.length||Object.values(REC.S).some(a=>a.length)||Object.values(REC.L).some(p=>p.log.length||p.nt.length),
 merge(o){REC.Q=uni(o.Q,REC.Q,x=>x.t);for(const k in o.S||{})REC.S[k]=uni(o.S[k],REC.S[k],x=>x.t);for(const k in o.L||{}){const a=o.L[k],c=REC.L[k]||L0();REC.L[k]={log:uni(a.log,c.log,x=>x[0]+x[1]),nt:uni(a.nt,c.nt,x=>x.t)}}},
 redraw(){LI().forEach(notes);if(!CHP.has()){Object.values(WK).forEach(w=>w.at=null);qt0=null}},
 data(isNew){more();LI().forEach(i=>{if(TB[i].k==='data')st[i]={v:{},mv:0}});ready();if(isNew&&ld>=0)lg(ld,_('放入資料「{0}」：{1} 個個案、{2} 個欄位',DS.file,DS.R.length,DS.H.length))},
 stash:()=>LI().map(i=>({i,x:$('#x'+i).value,v:st[i].v})),unstash(s){(Array.isArray(s)?s:[]).forEach(q=>{if(!st[q.i])return;$('#x'+q.i).value=q.x||'';st[q.i].v=q.v;if(TB[q.i].k==='calc'||DS.H.length)form(q.i)})}});
function start(){ld=TB.findIndex(x=>x.k==='data');setQ();CHP=chp();mount();TB.forEach((t,i)=>{if(isL(i)){st[i]={v:{},mv:0};$('#b'+i).onclick=()=>note(i);if(t.k==='calc')form(i)}else if(t.k==='steps'){WK[i]=W0();steps(i)}else start2()});ready();boot()}
