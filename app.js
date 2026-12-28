const SITE_BASE="/p015-workbench";
const $=s=>document.querySelector(s);
const drawings={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
 book:'<path d="M12 5v16M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2Z"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8Z M2 12l10 5 10-5M2 16l10 5 10-5"/>',
 chart:'<path d="M4 3v17h17M8 15v-4m5 4V6m5 9V9"/>',
 pen:'<path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14ZM3 21h18"/>',
 folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
 star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 refresh:'<path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
 expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>'
};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${drawings[n]||drawings.book}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
function stored(key, fallback){try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{toast('当前浏览器无法保存个人记录。')}}
let data, current=null, lastSection='home', favorites=stored('p015-favorites',[]), recent=stored('p015-recent',[]);
const group=id=>data.groups.find(g=>g.id===id);
const resource=id=>data.resources.find(r=>r.id===id);
const date=s=>s?new Date(s).toLocaleDateString('zh-CN',{month:'2-digit',day:'2-digit'}):'—';
function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').hidden=true,2600)}
function navigate(hash){if(location.hash==='#'+hash)render();else location.hash=hash}
function bindOpen(scope=$('#content')){scope.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>navigate('read/'+b.dataset.open));scope.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>navigate('group/'+b.dataset.group));scope.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>toggleStar(b.dataset.star))}
function starButton(r){return `<button class="icon-button card-star ${favorites.includes(r.id)?'starred':''}" data-star="${esc(r.id)}" aria-label="${favorites.includes(r.id)?'取消收藏':'收藏'} ${esc(r.title)}" aria-pressed="${favorites.includes(r.id)}">${icon('star')}</button>`}
function resourceCard(r){const g=group(r.groups[0]);return `<article class="resource-card ${g?.color||'slate'}"><span class="resource-label">${esc(r.label)}</span>${starButton(r)}<h2>${esc(r.title)}</h2><p>${esc(r.description)}</p><div class="card-footer"><button class="open-resource" data-open="${esc(r.id)}" ${r.available?'':'disabled'}>${r.available?'打开阅读':'文件暂不可用'}</button><span class="format">${esc(r.format)}</span></div></article>`}
function quick(r){return `<button class="quick-card" data-open="${esc(r.id)}"><span class="quick-label">${esc(r.label)}</span><strong>${esc(r.title)}</strong><p>${esc(group(r.groups[0])?.name||'项目材料')}</p></button>`}
function nav(){
 $('#navigation').innerHTML=`<button class="nav-item" data-nav="home">${icon('home')}项目总览</button>`+data.groups.filter(g=>g.id!=='project').map(g=>`<button class="nav-item" data-nav="group/${g.id}">${icon(g.icon)}${esc(g.name)}</button>`).join('');
 $('#navigation').querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{closeMobile();$('#search').value='';navigate(b.dataset.nav)});
 $('#project-nav').onclick=()=>{closeMobile();$('#search').value='';navigate('group/project')};
 $('#favorites-nav').onclick=()=>{closeMobile();$('#search').value='';navigate('favorites')};
}
function setActive(route){
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
 const active=[...document.querySelectorAll('[data-nav]')].find(e=>e.dataset.nav===route||route.startsWith(e.dataset.nav+'/'));
 if(active)active.classList.add('active');
 if(route==='group/project')$('#project-nav').classList.add('active');
 if(route==='favorites')$('#favorites-nav').classList.add('active');
}
function intro(title,description,kicker='P015 · RESEARCH WORKSPACE'){return `<div class="intro"><div><span class="eyebrow">${esc(kicker)}</span><h1>${esc(title)}</h1><p>${esc(description)}</p></div><div class="intro-aside">项目资产 · 本地阅读<b>渐冻症单细胞研究</b></div></div>`}
function dailyBrief(){
 const b=data.daily;if(!b)return '';
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Shanghai'});
 const items=(xs,kind)=>xs.length?`<div class="brief-kind">${kind}</div>`+xs.map(x=>{
  const body=`<span><strong>${esc(x.title)}</strong><span class="brief-text">${esc(x.text)}</span></span>`;
  return resource(x.resource)?.available?`<a class="brief-row" href="#read/${encodeURIComponent(x.resource)}${x.anchor?'/'+encodeURIComponent(x.anchor):''}">${body}<span class="brief-go">原文 ›</span></a>`:`<div class="brief-row">${body}</div>`
 }).join(''):'';
 return `<section class="brief" aria-label="项目纪要"><div class="brief-head"><h2>${today===b.date?'今日纪要':'最近纪要'}</h2><time>${esc(b.date)} · ${esc(b.updated.slice(11,16))}</time></div>
 ${b.decisions.length?items(b.decisions,'需要你决定'):'<div class="brief-clear">本期没有需要你决定的事项</div>'}
 ${items(b.reads,'值得阅读'+(b.focus?'　'+esc(b.focus):''))}
 ${b.done.length?`<details><summary>已自动处理（${b.done.length}）</summary>${b.done.map(x=>'<p>'+esc(x)+'</p>').join('')}</details>`:''}</section>`;
}
function home(){
 const topics=data.groups.filter(g=>g.id!=='project').map(g=>{
  const all=data.resources.filter(r=>r.groups.includes(g.id));
  const rs=g.home?g.home.map(resource).filter(Boolean).concat(all.filter(r=>!g.home.includes(r.id))):all;
  return `<section class="topic-card ${g.color}"><div class="topic-heading"><span class="topic-icon">${icon(g.icon)}</span><div class="topic-title"><h2>${esc(g.name)}</h2><p>${esc(g.subtitle)}</p></div><button class="topic-enter" data-group="${g.id}">全部 ${rs.length}</button></div><div class="topic-links">${rs.slice(0,3).map(r=>`<button class="topic-link" data-open="${r.id}"><span class="link-name">${esc(r.title)}</span><small>${esc(r.label)}</small></button>`).join('')}</div></section>`;
 }).join('');
 const history=recent.map(resource).filter(Boolean).slice(0,3);
 const pinned=favorites.map(resource).filter(Boolean).slice(0,3);
 $('#content').innerHTML=intro('项目工作台','知识、材料、分析与写作，在同一个阅读空间。')+dailyBrief()+`<div class="topic-grid">${topics}</div><div class="section-heading"><h2>${history.length?'继续阅读':'常用入口'}</h2><span>${history.length?'最近打开的内容':'从这里开始'}</span></div><div class="quick-grid">${(history.length?history:['als-wiki','digital-assets','overleaf'].map(resource)).map(quick).join('')}</div>`+(pinned.length?`<div class="section-heading"><h2>我的收藏</h2><span>保存在当前浏览器</span></div><div class="quick-grid">${pinned.map(quick).join('')}</div>`:'');
 $('#crumb').textContent='项目总览';
}
function collection(route){
 let title,desc,rs,g;
 if(route==='favorites'){title='我的收藏';desc='把经常使用的内容放在手边。';rs=favorites.map(resource).filter(Boolean)}
 else{g=group(route.split('/')[1]);if(!g){navigate('home');return}title=g.name;desc=g.subtitle;rs=data.resources.filter(r=>r.groups.includes(g.id))}
 $('#crumb').textContent=title;
 if(g?.subgroups?.length){
  const selected=route.split('/')[2]||'';
  if(selected&&!g.subgroups.some(s=>s.id===selected)){navigate('group/'+g.id);return}
  const buckets=g.subgroups.map(s=>({...s,resources:rs.filter(r=>r.subgroups?.[g.id]===s.id)}));
  const other=rs.filter(r=>!g.subgroups.some(s=>s.id===r.subgroups?.[g.id]));
  const tabs=[{id:'',name:'全部',count:rs.length},...buckets.map(s=>({id:s.id,name:s.name,count:s.resources.length}))];
  const navigation=`<nav class="subgroup-nav" aria-label="${esc(g.name)}子板块">${tabs.map(s=>`<a class="subgroup-tab ${s.id===selected?'selected':''}" href="#group/${esc(g.id)}${s.id?'/'+esc(s.id):''}" ${s.id===selected?'aria-current="page"':''}>${esc(s.name)}<span>${s.count}</span></a>`).join('')}</nav>`;
  const sections=(selected?buckets.filter(s=>s.id===selected):buckets).map(s=>`<section class="subgroup-section" aria-labelledby="section-${esc(s.id)}"><div class="subgroup-heading"><div><h2 id="section-${esc(s.id)}">${esc(s.name)}</h2>${s.description?`<p>${esc(s.description)}</p>`:''}</div><span>${s.resources.length} 项</span></div>${s.resources.length?`<div class="resource-grid">${s.resources.map(resourceCard).join('')}</div>`:'<div class="section-empty">尚无已收录内容。</div>'}</section>`).join('');
  $('#content').innerHTML=intro(title,desc)+navigation+sections+(!selected&&other.length?`<section class="subgroup-section"><div class="subgroup-heading"><h2>其他内容</h2></div><div class="resource-grid">${other.map(resourceCard).join('')}</div></section>`:'');
  return;
 }
 $('#content').innerHTML=intro(title,desc)+ (rs.length?`<div class="resource-grid">${rs.map(resourceCard).join('')}</div>`:'<div class="section-empty">还没有收藏。在内容卡片或阅读工具栏点击星标即可添加。</div>');
}
function search(query){
 const terms=query.toLowerCase().split(/\s+/).filter(Boolean);
 const rs=data.resources.filter(r=>terms.every(t=>(r.title+' '+r.description+' '+r.task+' '+r.label+' '+r.groups.map(g=>group(g)?.name).join(' ')+' '+r.groups.map(g=>group(g)?.subgroups?.find(s=>s.id===r.subgroups?.[g])?.name||'').join(' ')).toLowerCase().includes(t)));
 $('#crumb').textContent='查找内容';
 $('#content').innerHTML=intro('查找内容','搜索标题、用途、板块和来源编号。')+`<p class="search-summary">“${esc(query)}” · ${rs.length} 项内容</p>`+(rs.length?`<div class="resource-grid">${rs.map(resourceCard).join('')}</div>`:'<div class="empty"><h2>没有找到匹配内容</h2><p>可以换一个主题词，或在「更新与收录」中查找其他材料。</p></div>');
}
function openReader(id,anchor=''){
 const r=resource(id);
 if(!r){toast('此入口未找到，目录已保留。');navigate('home');return}
 if(!r.available){toast('原文件暂不可用，请查看来源。');return}
 $('#content').hidden=true;$('#reader').hidden=false;
 $('#crumb').textContent=group(r.groups[0])?.name||'阅读';
 $('#reader-name').textContent=r.title;$('#reader-type').textContent=r.format;
 $('#raw').href=r.rawUrl;$('#raw').download=['DOCX','CSV','TSV'].includes(r.format)?r.path.split('/').pop():'';
 $('#source-panel').innerHTML=`<b>${esc(r.task)} · ${esc(r.sourceName)}</b><p>${esc(r.path)}</p>${r.sourceNote?`<p>${esc(r.sourceNote)}</p>`:''}<p>文件更新时间：${r.updated?esc(new Date(r.updated).toLocaleString('zh-CN')):'未知'}</p>`;
 if(current!==id){$('#source-panel').hidden=true;$('#frame-loading').hidden=false;$('#frame').src=anchor?r.url.split('#')[0]+'#'+encodeURIComponent(anchor):r.url;current=id;recent=[id,...recent.filter(x=>x!==id)].slice(0,12);save('p015-recent',recent)}
 updateReaderStar();setActive('group/'+r.groups[0]);
}
function render(){
 if(!data)return;
 const route=location.hash.slice(1)||'home';
 if(route.startsWith('read/')){openReader(...route.slice(5).split('/').map(decodeURIComponent));return}
 lastSection=route;
 document.body.classList.remove('focus-mode');
 $('#reader').hidden=true;$('#content').hidden=false;
 if(current){$('#frame').src='about:blank';current=null}
 setActive(route);
 if($('#search').value.trim())search($('#search').value.trim());else if(route==='home')home();else collection(route);
 bindOpen();
}
function toggleStar(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];save('p015-favorites',favorites);if(current)updateReaderStar();else render()}
function updateReaderStar(){const yes=favorites.includes(current);$('#reader-star').classList.toggle('starred',yes);$('#reader-star').setAttribute('aria-label',yes?'取消收藏':'收藏');$('#reader-star').setAttribute('aria-pressed',String(yes))}
async function load(){
 const response=await fetch(SITE_BASE+'/catalog.json?v=936c5368d3279773');if(!response.ok)throw Error('目录读取失败');
 data=await response.json();nav();render();
}
function candidates(){
 const q=$('#candidate-search').value.trim().toLowerCase();
 const found=data.candidates.filter(c=>(c.title+' '+c.task).toLowerCase().includes(q));
 $('#candidates').innerHTML=found.length?found.map(c=>`<article class="candidate"><strong>${esc(c.title)}</strong><p>${esc(c.task)} · ${esc(c.format)}${c.notes?' · '+esc(c.notes):''}</p><div class="candidate-controls"><select aria-label="${esc(c.title)} 的收录板块">${data.groups.map(g=>`<option value="${g.id}">${esc(g.name)}</option>`).join('')}</select><button data-add="${esc(c.id)}">收录</button><a class="text-button" href="${esc(c.url)}" target="_blank" rel="noopener">查看材料</a></div></article>`).join(''):'<div class="empty">没有匹配的待收录材料。</div>';
 $('#candidates').querySelectorAll('[data-add]').forEach(b=>b.onclick=async()=>{
  b.disabled=true;
  try{const response=await fetch('/api/collection',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:b.dataset.add,group:b.parentElement.querySelector('select').value})});if(!response.ok)throw Error((await response.json()).error);await load();candidates();toast('已收录到所选板块。')}catch(e){toast(e.message);b.disabled=false}
 });
 $('#refresh-time').textContent='读取时间：'+new Date(data.refreshed).toLocaleString('zh-CN')+' · '+data.candidates.length+' 项待选择材料';
}
$('#update').onclick=()=>toast('网页版为阅读快照；本地更新后需重新发布。');
function closeDrawer(){$('#overlay').hidden=true;$('#update').focus()}
$('#close-drawer').onclick=closeDrawer;
$('#overlay').onclick=e=>{if(e.target===$('#overlay'))closeDrawer()};
$('#candidate-search').oninput=candidates;
$('#search').oninput=()=>{if(location.hash.startsWith('#read/')){navigate(lastSection)}else render()};
$('#back').onclick=()=>{$('#search').value='';navigate(lastSection)};
$('#reader-star').onclick=()=>toggleStar(current);
$('#source').onclick=()=>{$('#source-panel').hidden=!$('#source-panel').hidden};
$('#focus').onclick=()=>{document.body.classList.toggle('focus-mode');$('#focus').setAttribute('aria-label',document.body.classList.contains('focus-mode')?'退出专注阅读':'专注阅读')};
function reserveImageSpace(doc){const Observer=doc.defaultView.IntersectionObserver;const observer=Observer?new Observer(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.loading='eager';observer.unobserve(entry.target)}}),{rootMargin:'500px 0px'}):null;doc.querySelectorAll('img[loading="lazy"]').forEach(im=>{try{if(!im.hasAttribute('width')||!im.hasAttribute('height')){const prefix='data:image/png;base64,';if(im.src.startsWith(prefix)){const bytes=Uint8Array.from(atob(im.src.slice(prefix.length,prefix.length+32)),c=>c.charCodeAt(0));const view=new DataView(bytes.buffer);if(view.getUint32(0)===0x89504e47){const width=view.getUint32(16),height=view.getUint32(20);if(width>0&&height>0&&width<=100000&&height<=100000){im.width=width;im.height=height}}}}}catch{}if(observer)observer.observe(im);else im.loading='eager'})}
$('#frame').onload=()=>{try{if(!current)return;const r=resource(current);const expected=new URL(r.url,location.origin);const actual=new URL($('#frame').contentWindow.location.href);const sourcePath=expected.searchParams.get('path');const doc=$('#frame').contentDocument;if(actual.pathname===expected.pathname&&(!sourcePath||actual.searchParams.get('path')===sourcePath)&&doc.readyState==='complete'){if(r.reserveImageSpace)reserveImageSpace(doc);if(r.readingStyle){let style=doc.getElementById('workbench-reading-style');if(!style){style=doc.createElement('style');style.id='workbench-reading-style';doc.head.appendChild(style)}style.textContent=r.readingStyle}$('#frame-loading').hidden=true}}catch{$('#frame-loading').hidden=true}};
$('#mobile-menu').onclick=()=>$('#sidebar').classList.toggle('open');
function closeMobile(){$('#sidebar').classList.remove('open')}
document.addEventListener('click',e=>{if(!e.target.closest('.sidebar')&&!e.target.closest('#mobile-menu'))closeMobile()});
window.addEventListener('hashchange',render);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!$('#overlay').hidden)closeDrawer();else if(document.body.classList.contains('focus-mode'))document.body.classList.remove('focus-mode');else if(current)navigate(lastSection);closeMobile()}
 if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();$('#search').focus()}
 if(e.key==='Tab'&&!$('#overlay').hidden){const all=$('#overlay').querySelectorAll('button:not(:disabled),input,select,a[href]');const first=all[0],last=all[all.length-1];if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault()}}
});
// Edge docks overlay the reading space; opening them never moves the document.
const edgeMode=matchMedia('(min-width:801px) and (hover:hover) and (pointer:fine)');
const topDock=[$('.topbar'),$('.reader-toolbar'),$('#source-panel')];
let leftTimer,topTimer,keyboardNavigation=false;
function showLeft(){clearTimeout(leftTimer);if(edgeMode.matches)document.body.classList.add('left-open')}
function showTop(){clearTimeout(topTimer);if(edgeMode.matches)document.body.classList.add('top-open')}
function hideLeft(){clearTimeout(leftTimer);leftTimer=setTimeout(()=>{if(!$('#sidebar').matches(':hover')&&!(keyboardNavigation&&$('#sidebar').contains(document.activeElement)))document.body.classList.remove('left-open')},160)}
function hideTop(){clearTimeout(topTimer);topTimer=setTimeout(()=>{if(!topDock.some(e=>!e.hidden&&e.matches(':hover'))&&document.activeElement!==$('#search')&&!(keyboardNavigation&&topDock.some(e=>e.contains(document.activeElement))))document.body.classList.remove('top-open')},160)}
[$('#edge-left'),$('#sidebar')].forEach(e=>{e.addEventListener('pointerenter',showLeft);e.addEventListener('pointerleave',hideLeft)});
[$('#edge-top'),...topDock].forEach(e=>{e.addEventListener('pointerenter',showTop);e.addEventListener('pointerleave',hideTop)});
$('#edge-left').onclick=showLeft;$('#edge-top').onclick=showTop;
document.addEventListener('keydown',e=>{if(e.key==='Tab')keyboardNavigation=true;if(e.key==='Escape'){document.body.classList.remove('left-open','top-open');if(document.activeElement===$('#search'))$('#search').blur()}});
document.addEventListener('pointerdown',()=>{keyboardNavigation=false});
document.addEventListener('focusin',e=>{if($('#sidebar').contains(e.target)||e.target===$('#edge-left'))showLeft();if(topDock.some(x=>x.contains(e.target))||e.target===$('#edge-top'))showTop()});
document.addEventListener('focusout',()=>{hideLeft();hideTop()});
edgeMode.addEventListener('change',()=>document.body.classList.remove('left-open','top-open'));
load().catch(e=>{$('#content').innerHTML=`<div class="empty"><h2>项目目录未能读取</h2><p>${esc(e.message)}</p><button onclick="location.reload()">重新读取</button></div>`});
