const $=id=>document.getElementById(id);
const paths={
 house:'<path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/>',
 paper:'<path d="M5 2h9l5 5v15H5ZM14 2v6h5M8 12h8M8 16h6"/>',
 award:'<circle cx="12" cy="9" r="6.5"/><path d="M8 14 6 22l6-3 6 3-2-8M9 9l2 2 4-4"/>',
 chain:'<path d="M10 13a5 5 0 0 0 7 .5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.5l-3 3a5 5 0 0 0 7 7l2-2"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
 book:'<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15"/>',
 person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 7 0 0 1 16 0v2"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20M4 6.5q8 3 16 0M4 17.5q8-3 16 0"/>',
 leaf:'<path d="M4 18C-2 6 13 7 21 2c1 17-8 22-17 16ZM2 22C6 15 12 13 16 9"/>',
 buildings:'<path d="M1 21h22M3 21V9h7m0 12V3l10 3v15M6 12v1m0 3v1m7-10v1m4 0v1m-4 2v1m4 0v1m-4 2v1m4 0v1"/>',
 chart:'<path d="M2 21h20M4 18v-5h3v5m3 0V9h3v9m3 0V4h3v14"/>',
 copy:'<rect x="8" y="8" width="13" height="14" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const fields=[['globe','Trade & Economic Geography',0],['leaf','Spatial Environmental Economics',1],['chart','Sustainable Finance & Green Business',4],['buildings','Real Estate Economics & Finance',2]];
$('interest').innerHTML=fields.map(([ic,name,n])=>'<a href="#research/topic/'+n+'">'+icon(ic)+name+'</a>').join('');
const grants=[
 ['2025–2028','Economic Uncertainty, Spatial Reconstruction of Industrial Chains, and Urban Economic Resilience: Theoretical Model and Policy Mechanism','经济不确定性、产业链空间重构与城市经济韧性：理论模型与政策机制'],
 ['2020–2023','Environmental Regulation, Firm Heterogeneity, and Spatial Reallocation of Polluting Industries: Mechanism Analysis and Policy Evaluation','环境规制、企业异质性与污染产业空间再配置：机制分析与政策评估'],
 ['2016–2018','Research on the Driving Mechanism of Enterprise Location Change Based on Enterprise Heterogeneity','基于企业异质性的企业区位变迁的动力机制研究']
];
$('projects').innerHTML=grants.map(([year,en,cn],i)=>`<article><div class="year">${year}</div><div><h3>${en}</h3><p lang="zh-CN">${cn}</p><span>National Natural Science Foundation of China · ${i===2?'Young Scientists Fund':'General Program'}</span></div></article>`).join('');
function paper(p,short=false){
 const {title,year,journal,authors,url,id}=p;
 const label=url?`<a target="_blank" rel="noopener" href="${url}">${title}</a>`:title;
 const meta=short?'':'<div class="authors">'+authors.replaceAll('*','<sup>*</sup>')+'</div>';
 const extras=id===31?'<a class="all" href="https://jian-wang.weebly.com/uploads/7/7/9/8/77988930/regional_studies.pdf">Book review in Regional Studies</a>':id===23?'<span>Best Paper Award, 2013</span>':'';
 return `<article class="paper"><div class="year">${year}</div><div class="entry"><h3>${label}</h3>${meta}<div class="journal">${journal}</div>${extras}</div>${short?'':'<button class="cite" type="button" data-id="'+id+'" title="Copy citation" aria-label="Copy citation for '+title+'">'+icon('copy')+'<span>Cite</span></button>'}</article>`;
}
$('selected').innerHTML=[2,1,4,9].map(id=>paper(papers.find(p=>p.id===id),true)).join('');
const types=['All','Articles','Working papers','Book'];
$('types').innerHTML=types.map(n=>'<button type="button">'+n+'</button>').join('');
areas.forEach(a=>$('topic').add(new Option(a,a)));
let type='All';
function render(){
 const topic=$('topic').value,q=$('query').value.trim().toLowerCase().split(/\s+/);
 const list=papers.filter(p=>{
 const source=[p.year,p.authors,p.journal,p.title,p.type,...p.areas].join(' ').toLowerCase();
 return (type==='All'||p.type===type)&&(!topic||p.areas.includes(topic))&&q.every(w=>source.includes(w));
 }).sort((a,b)=>b.year-a.year);
 $('types').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===type)));
 $('count').textContent=list.length+(list.length===1?' result':' results');
 $('results').innerHTML=list.length?list.map(p=>paper(p)).join(''):'<p>No research matches your search.</p><button class="btn" id="clear">Clear filters</button>';
 if(!list.length)$('clear').onclick=()=>reset();
}
function reset(topic=''){type='All';$('query').value='';$('topic').value=topic;render()}
$('types').onclick=e=>{if(e.target.matches('button')){type=e.target.textContent;render()}};
$('query').oninput=render;
$('topic').onchange=render;
$('results').onclick=async e=>{
 const b=e.target.closest('.cite');if(!b)return;
 const p=papers.find(p=>p.id===Number(b.dataset.id));
 const ref=[p.authors.replaceAll('*',''), '('+p.year+').', p.title+(/[.?!]$/.test(p.title)?'':'.'),p.journal+'.',p.url].join(' ').trim();
 try{await navigator.clipboard.writeText(ref);b.innerHTML='<span role="status">Copied</span>';setTimeout(()=>{b.innerHTML=icon('copy')+'<span>Cite</span>'},1900)}
 catch{window.prompt('Copy citation',ref)}
};
function menu(open){$('nav').classList.toggle('open',open);$('toggle').setAttribute('aria-expanded',String(open))}
$('toggle').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('toggle').focus()}});
const sections=[...document.querySelectorAll('main>section')];
function navigate(){
 const [slug,kind,n]=location.hash.slice(1).split('/');
 if(slug==='content'){$('content').focus();return}
 const page=sections.find(s=>s.id===slug)||$('home');
 sections.forEach(s=>s.hidden=s!==page);
 document.querySelectorAll('nav a').forEach(a=>{
 if(a.hash==='#'+page.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 if(page.id==='research')reset(kind==='topic'&&areas[n]||'');
 document.title=(page.id==='home'?'':page.querySelector('h1').textContent+' | ')+'Aaron Jian Wang 汪健 | Shanghai University';
 menu(false);window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a&&a.hash===location.hash){e.preventDefault();navigate()}
 if(!e.target.closest('header'))menu(false);
});
window.addEventListener('hashchange',navigate);
navigate();
