{
/* =====================================================================
   CONFIG — edit everything about you here. Markup reads from this.
   ===================================================================== */
const CONFIG={
  links:{
    email:'pratikstack.contact@gmail.com',
    github:'https://github.com/Pratikchandrathakur',
    linkedin:'https://www.linkedin.com/in/pratikchandrathakur/',
    cv:'assets/cv.pdf'
  },
  roles:['SECURITY LEAD.','SOC ANALYST.','DETECTION ENG.','APPSEC ENGINEER.'],
  domains:[
    {name:'Offensive Security',icon:'crosshair',desc:'Web and API penetration testing, recon and exploitation against my own and clients\' apps, mapped to the OWASP Top 10.',
     tools:[['Burp Suite Pro','burpsuite.svg'],['Nmap','nmap.png'],['Metasploit','metasploit.svg'],['OWASP ZAP','owasp.svg'],['sqlmap','sqlmap.svg'],['ffuf','ffuf.svg']],used:['kavach','sajilo-imon'],lvl:5},
    {name:'SOC & Monitoring',icon:'activity',desc:'Log analysis, alert triage and incident investigation across endpoints and network telemetry.',
     tools:[['Wazuh','wazuh.svg'],['Splunk','splunk.svg'],['Wireshark','wireshark.svg'],['Sysmon','sysmon.svg'],['Elastic','elastic.svg'],['Suricata','suricata.svg']],used:['prahari','auditbot'],lvl:4},
    {name:'AppSec & DevSecOps',icon:'shield',desc:'Security built into the pipeline: SAST, dependency audits, mobile scanning and release gates.',
     tools:[['Semgrep','semgrep.svg'],['npm audit','npm.svg'],['MobSF','mobsf.svg'],['GitHub Actions','githubactions.svg'],['Docker','docker.svg'],['ESLint security','eslint.svg']],used:['kavach','auditbot'],lvl:5},
    {name:'Forensics & Threat Hunting',icon:'search',desc:'Windows artefact analysis, process triage and memory forensics, practised hands-on rather than on slides.',
     tools:[['Sysinternals','sysinternals.svg'],['Volatility','volatility.svg'],['Autopsy','autopsy.svg'],['KAPE','kape.svg'],['YARA','yara.svg'],['PowerShell','powershell.svg']],used:['prahari'],lvl:4},
    {name:'Web & App Development',icon:'code',desc:'Full-stack products that start secure: static sites to Next.js and Supabase apps, PWAs and store apps.',
     tools:[['Next.js','nextjs.svg'],['React','react.svg'],['Supabase','supabase.svg'],['Tailwind CSS','tailwindcss.svg'],['Python','python.svg'],['PHP','php.svg']],used:['sajilo-imon','auditbot'],lvl:4},
    {name:'AI & Automation',icon:'cpu',desc:'Agentic workflows, local models and AI-assisted triage that take repetitive work off analysts.',
     tools:[['Claude','claude.svg'],['Local LLMs','ollama.svg'],['Python agents','python.svg'],['n8n','n8n.svg'],['Antigravity','antigravity.svg'],['MCP','modelcontextprotocol.svg']],used:['opspilot','kavach'],lvl:3}
  ],
  experience:[
    {when:'Nov 2025 — Present',sub:'CyberAlert Nepal',role:'Security Solution Lead',org:'CyberAlert Nepal · Lalitpur',pts:['Author SOC SOPs covering threat modelling, detection hypothesis generation, rule validation and audit reporting','Quality-review security assessment reports and prioritise evidence-based remediation registers','Deliver security awareness briefings reaching 300+ participants on phishing defence and access control']},
    {when:'2026 — Present',sub:'Co-founder',role:'Co-founder & Security Lead',org:'Syneo Labs',pts:['Software agency: build, intelligence, growth and protect pillars','Every client app passes an OWASP release gate before go-live','Shipping PWAs and store apps for Nepali businesses']},
    {when:'May 2025 — Oct 2025',sub:'SOC & VAPT',role:'Cyber Security Analyst',org:'CyberAlert Nepal · Lalitpur',pts:['Monitored endpoint, firewall, Active Directory and application logs in Wazuh; tuned custom rules mapped to MITRE ATT&CK','Ran scoped vulnerability assessments across web apps, servers and AD (~70% verified closure rate)']},
    {when:'Mar 2024 — Feb 2025',sub:'Cloud & AD Labs',role:'Teacher Assistant (Cloud & Security)',org:'ISMT College · Kathmandu',pts:['Guided 40+ computing students through secure AWS/Azure deployments (IAM, network segmentation, SSH keys)','Built isolated Active Directory labs with least-privilege Group Policy for hands-on teaching']}
  ],
  filters:[['all','All'],['offense','Offense & AppSec'],['defense','Defense & Forensics'],['ai','AI & Automation'],['product','Client products']],
  projects:[
    {id:'kavach',name:'Kavach',cat:['offense'],kind:'gauge',kicker:'01 — App security scanner & release gate',badge:'In development',
     desc:'A reusable security gate that checks web, PWA, Android and iOS builds against the OWASP Top 10 before go-live. Runs offline in Docker, triages findings with AI and drives Burp Suite Pro for assisted pentesting.',
     caps:['SAST with Semgrep & ESLint security rules','Dependency & mobile scanning (npm audit, MobSF)','AI-assisted triage and patch suggestions'],tags:['Docker','Semgrep','MobSF','Burp Suite Pro','Python'],cta:['Private repository',null]},
    {id:'auditbot',name:'AuditBot',cat:['offense','defense'],kind:'term',kicker:'02 — Python security audit CLI',badge:'Live on PyPI',
     desc:'An open-source Python security tool published to PyPI as "auditbot", with tag-driven releases through a GitHub Actions publish workflow.',
     caps:['pip install auditbot','Automated v* tag releases','CI publish pipeline'],tags:['Python','PyPI','GitHub Actions'],cta:['View on PyPI','https://pypi.org/project/auditbot/']},
    {id:'prahari',name:'Prahari',cat:['defense'],kind:'tree',kicker:'03 — Portable Windows threat hunting',badge:'Personal lab',
     desc:'A portable Windows app that flags suspicious processes and activity, helps triage, and walks through deep investigation step by step. Doubles as hands-on forensic training on real machines.',
     caps:['Suspicious process & activity detection','Guided step-by-step investigation','Real-system forensic training mode'],tags:['Windows','PowerShell','Sysinternals','Forensics'],cta:['Private repository',null]},
    {id:'sajilo-imon',name:'Sajilo Imon',cat:['product'],kind:'seats',kicker:'04 — Seat-map booking platform',badge:'Client · Syneo Labs',
     desc:'A seat-map booking platform for a Kathmandu transport and tour operator, shipped as a PWA plus Android and iOS store apps, hardened through the Kavach release gate.',
     caps:['Live seat-map booking','PWA + Android + iOS from one codebase','Security-gated releases'],tags:['PWA','Supabase','Android','iOS'],cta:['Case study soon',null]},
    {id:'opspilot',name:'OpsPilot',cat:['ai'],kind:'nodes',kicker:'05 — Agentic AI operations system',badge:'Hackathon build',
     desc:'An agentic AI system built for a hackathon that plans and runs operational tasks through tool-using agents.',
     caps:['Multi-step agent planning','Tool-using automations','Human-in-the-loop review'],tags:['Python','LLM agents','Automation'],cta:['Private repository',null]}
  ],
  journey:[
    {y:'BSc',t:'BSc (Hons), University of Sunderland',d:'Graduated with first class honours.'},
    {y:'2024',t:'ISMT College · Cloud & Security TA',d:'Taught AWS/Azure hardening and built isolated Active Directory labs for 40+ students.'},
    {y:'2025',t:'Joined CyberAlert Nepal',d:'Started as Cyber Security Analyst in SOC & VAPT, then stepped up to Security Solution Lead.'},
    {y:'2026',t:'Co-founded Syneo Labs & AuditBot on PyPI',d:'Started Syneo Labs with security as a core pillar and shipped AuditBot to PyPI.'},
    {y:'Next',t:'Remote security roles & Kavach v1',d:'Taking the release-gate tool from our own projects to engineering teams.'}
  ]
};

/* ---------- icons ---------- */
const P={arrowR:'<path d="M5 12h14M12 5l7 7-7 7"/>',arrowD:'<path d="M12 5v14M5 12l7 7 7-7"/>',arrowUR:'<path d="M7 17 17 7M7 7h10v10"/>',chevL:'<path d="m15 18-6-6 6-6"/>',chevR:'<path d="m9 18 6-6-6-6"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
github:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
whatsapp:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9 10c0 3 2 5 5 5l1-1.5-2-1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1-2Z"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',copy:'<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
crosshair:'<circle cx="12" cy="12" r="10"/><path d="M22 12h-4M6 12H2M12 6V2M12 22v-4"/>',activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',user:'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',stack:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/>'};
const I=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
const icons=root=>root.querySelectorAll('i[data-i]').forEach(e=>{e.outerHTML=I(e.dataset.i)});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ---------- image slots: hide missing files, show fallbacks ---------- */
const slot=img=>{const ok=()=>{img.parentElement&&img.parentElement.classList.add('has-img');if(img.closest('#real'))img.closest('.frame').classList.add('has-img')};const bad=()=>img.remove();if(img.complete){img.naturalWidth?ok():bad()}else{img.addEventListener('load',ok);img.addEventListener('error',bad)}};
const slots=root=>root.querySelectorAll('img[data-slot]').forEach(slot);

/* ---------- procedural fallback art ---------- */
const rnd=s=>()=>(s=(s*9301+49297)%233280)/233280;
function fbProj(kind,seed){const r=rnd(seed*97+13);let s='';const G='#39ff6e';
 s+=`<rect width="640" height="400" fill="#06090a"/>`;for(let x=0;x<640;x+=32)s+=`<path d="M${x} 0V400" stroke="#0f1a13"/>`;for(let y=0;y<400;y+=32)s+=`<path d="M0 ${y}H640" stroke="#0f1a13"/>`;
 s+=`<rect x="70" y="50" width="500" height="300" rx="14" fill="#0a1110" stroke="#1d3a26"/><rect x="70" y="50" width="500" height="30" rx="14" fill="#0e1915"/><circle cx="92" cy="65" r="4" fill="#ff5f57"/><circle cx="106" cy="65" r="4" fill="#febc2e"/><circle cx="120" cy="65" r="4" fill="${G}"/>`;
 if(kind==='gauge'){s+=`<circle cx="190" cy="210" r="70" fill="none" stroke="#14261b" stroke-width="14"/><circle cx="190" cy="210" r="70" fill="none" stroke="${G}" stroke-width="14" stroke-dasharray="360 440" transform="rotate(-90 190 210)" stroke-linecap="round" style="filter:drop-shadow(0 0 8px ${G})"/><path d="M190 180l26 10v20c0 18-12 28-26 33-14-5-26-15-26-33v-20z" fill="none" stroke="${G}" stroke-width="3"/>`;for(let i=0;i<7;i++){const y=110+i*32,c=['#ff4d4d','#ffb020',G][i%3];s+=`<rect x="300" y="${y}" width="240" height="22" rx="6" fill="#0f1a16"/><circle cx="314" cy="${y+11}" r="5" fill="${c}"/><rect x="328" y="${y+8}" width="${60+r()*120}" height="6" rx="3" fill="#2b4a36"/>`}}
 if(kind==='term'){for(let i=0;i<11;i++){const y=100+i*21,c=i===4?'#ff4d4d':i===7?'#ffb020':(i%3?'#2b4a36':G);s+=`<rect x="96" y="${y}" width="${80+r()*360}" height="8" rx="4" fill="${c}" opacity="${c===G?.9:.8}"/>`}s+=`<rect x="96" y="336" width="10" height="4" fill="${G}"/>`}
 if(kind==='tree'){const n=[[160,120],[120,200],[200,200],[100,280],[150,280],[230,280],[260,200]];[[0,1],[0,2],[1,3],[1,4],[2,5],[0,6]].forEach(([a,b])=>s+=`<path d="M${n[a][0]} ${n[a][1]}L${n[b][0]} ${n[b][1]}" stroke="${b===5?'#ff4d4d':'#2e5a3c'}" stroke-width="2"/>`);n.forEach((p,i)=>s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${i?9:12}" fill="#0a1110" stroke="${i===5?'#ff4d4d':G}" stroke-width="3"/>`);s+=`<circle cx="440" cy="200" r="90" fill="none" stroke="#1d3a26"/><circle cx="440" cy="200" r="55" fill="none" stroke="#1d3a26"/><path d="M440 200L520 160A90 90 0 0 0 470 115Z" fill="${G}" opacity=".25"/><circle cx="480" cy="170" r="5" fill="#ff4d4d"/>`}
 if(kind==='seats'){s+=`<path d="M110 110C200 90 300 140 420 100" stroke="${G}" stroke-width="3" fill="none" stroke-dasharray="6 6"/><circle cx="110" cy="110" r="7" fill="${G}"/><circle cx="420" cy="100" r="7" fill="${G}"/>`;for(let row=0;row<5;row++)for(let c=0;c<9;c++){if(c===4)continue;const x=110+c*48,y=150+row*38,v=r();s+=`<rect x="${x}" y="${y}" width="34" height="28" rx="7" fill="${v<.25?G:v<.55?'#24302a':'#0f1a16'}" stroke="#1d3a26"/>`}}
 if(kind==='nodes'){const cx=320,cy=215;for(let i=0;i<8;i++){const a=i/8*Math.PI*2,x=cx+Math.cos(a)*190,y=cy+Math.sin(a)*100;s+=`<path d="M${cx} ${cy}Q${(cx+x)/2} ${cy-40} ${x} ${y}" stroke="#2e5a3c" stroke-width="2" fill="none"/><rect x="${x-26}" y="${y-14}" width="52" height="28" rx="8" fill="#0f1a16" stroke="${G}" stroke-width="1.5"/>`}s+=`<circle cx="${cx}" cy="${cy}" r="34" fill="#0b2014" stroke="${G}" stroke-width="3" style="filter:drop-shadow(0 0 14px ${G})"/><circle cx="${cx}" cy="${cy}" r="12" fill="${G}"/>`}
 return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`}
function fbArt(icon,label,w=300,h=360){return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="rg${icon}" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#0f3a1d"/><stop offset="1" stop-color="#050607"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#rg${icon})"/>${Array.from({length:Math.ceil(w/30)},(_,i)=>`<path d="M${i*30} 0V${h}" stroke="#0f2216"/>`).join('')}${Array.from({length:Math.ceil(h/30)},(_,i)=>`<path d="M0 ${i*30}H${w}" stroke="#0f2216"/>`).join('')}<g transform="translate(${w/2-48} ${h*.42-48}) scale(4)" fill="none" stroke="#39ff6e" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 3px #39ff6e)">${P[icon]}</g><text x="${w/2}" y="${h*.42+90}" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" letter-spacing="1.5" fill="#4b5a4f">${label}</text></svg>`}

/* ---------- links ---------- */
const L=CONFIG.links;
$$('[data-link]').forEach(a=>{const k=a.dataset.link;const href=k==='email'?'mailto:'+L.email:k==='phone'?'tel:'+L.phone.replace(/\s/g,''):L[k];a.href=href;if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener'}});
$('#mailTxt').textContent=L.email;

/* ---------- about fallback ---------- */
$('#aboutPh').insertAdjacentHTML('afterbegin',fbArt('user','assets/about/workspace.webp',700,500));

/* ---------- skills ---------- */
const D=CONFIG.domains,PJ=CONFIG.projects;
const nTools=D.reduce((a,d)=>a+d.tools.length,0);
$('#skChips').innerHTML=[['stack',String(D.length).padStart(2,'0'),'Domains'],['shield',nTools+'+','Skills'],['code',String(PJ.length).padStart(2,'0'),'Projects']].map(([i,b,s])=>`<div class="schip">${I(i)}<div><b>${b}</b><span>${s}</span></div></div>`).join('');
$('#tabs').innerHTML=D.map((d,i)=>`<button class="tab" role="tab" id="tab${i}" aria-selected="false" data-i="${i}"><span>${I(d.icon)}${esc(d.name)}</span></button>`).join('');
const mt=D.flatMap(d=>d.tools).map(([n,ic])=>`<span class="mitem"><span class="mg"><img src="assets/icons/${ic}" alt="" loading="lazy"></span>${esc(n)}</span>`).join('');
$('#mtrack').innerHTML=mt+mt;
let dom=0;
function setDomain(i,focus){dom=(i+D.length)%D.length;const d=D[dom];
 $$('.tab').forEach((t,k)=>{t.classList.toggle('on',k===dom);t.setAttribute('aria-selected',k===dom)});
 const t=$('#tab'+dom),tb=$('#tabs');tb.scrollTo({left:t.offsetLeft-tb.offsetLeft-tb.clientWidth/2+t.offsetWidth/2,behavior:RM?'auto':'smooth'});if(focus)t.focus({preventScroll:true});
 $('#mod').setAttribute('aria-labelledby','tab'+dom);
 const mb=$('#mbody');mb.classList.add('swap');
 setTimeout(()=>{
  $('#modPh').innerHTML=fbArt(d.icon,`assets/skills/domain-0${dom+1}.webp`)+`<img data-slot src="assets/skills/domain-0${dom+1}.webp" alt=""><div class="tag"><span>MODULE // 0${dom+1}</span><b>ACTIVE</b></div>`;slots($('#modPh'));
  mb.innerHTML=`<div class="mhead"><span class="k">DOMAIN 0${dom+1}</span><span class="lvl" aria-label="Depth ${d.lvl} of 6">${Array.from({length:6},(_,k)=>`<i class="${k<d.lvl?'f':''}"></i>`).join('')}</span></div><h4>${esc(d.name)}</h4><p>${esc(d.desc)}</p>
  <div class="mcols"><div><h5>${I('layers')}Tools &amp; technologies</h5><div class="tools">${d.tools.map(([n,ic])=>`<div class="tool"><span class="mg"><img src="assets/icons/${ic}" alt="" loading="lazy"></span>${esc(n)}</div>`).join('')}</div></div>
  <div><h5>${I('folder')}Used in projects</h5><div class="used">${d.used.map(id=>{const p=PJ.find(x=>x.id===id);return p?`<button data-go="${p.id}"><span class="fi">${I('folder')}</span><span><b>${esc(p.name)}</b><small>${esc(p.kicker.split('— ')[1]||'')}</small></span><span class="go">${I('arrowUR')}</span></button>`:''}).join('')}</div></div></div>`;
  mb.classList.remove('swap');
 },RM?0:220)}
$('#tabs').addEventListener('click',e=>{const t=e.target.closest('.tab');if(t)setDomain(+t.dataset.i)});
$('#tabs').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();setDomain(dom+1,1)}if(e.key==='ArrowLeft'){e.preventDefault();setDomain(dom-1,1)}});
$('#tPrev').onclick=()=>setDomain(dom-1);$('#tNext').onclick=()=>setDomain(dom+1);
$('#mbody').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){goProject(b.dataset.go)}});
setDomain(0);

/* ---------- experience ---------- */
$('#xp').innerHTML=CONFIG.experience.map(x=>`<article class="panel xrow rv"><div class="when">${esc(x.when)}<small>${esc(x.sub)}</small></div><div><h4>${esc(x.role)}</h4><div class="org">${esc(x.org)}</div></div><ul>${x.pts.map(p=>`<li>${I('check')}<span>${esc(p)}</span></li>`).join('')}</ul></article>`).join('');

/* ---------- projects ---------- */
let cur=0,filter='all',auto=null,hold=0;
$('#filt').innerHTML=CONFIG.filters.map(([k,n])=>`<button data-f="${k}" class="${k==='all'?'on':''}" aria-pressed="${k==='all'}">${esc(n)}</button>`).join('');
$('#stack').innerHTML=PJ.map((p,i)=>`<div class="card" data-k="${i}" role="button" tabindex="-1" aria-label="${esc(p.name)}">${fbProj(p.kind,i+1)}<img data-slot src="assets/projects/${p.id}.webp" alt="${esc(p.name)} interface" loading="lazy"><span class="no">${String(i+1).padStart(2,'0')}</span><span class="ttl">${esc(p.name)}</span></div>`).join('');
slots($('#stack'));
const vis=()=>PJ.map((p,i)=>i).filter(i=>filter==='all'||PJ[i].cat.includes(filter));
function setProject(i){cur=i;const p=PJ[i];
 $$('.card').forEach((c,k)=>c.classList.toggle('on',k===i));
 if(matchMedia('(max-width:700px)').matches){const c=$$('.card')[i];c.parentElement.scrollTo({left:c.offsetLeft-c.parentElement.offsetLeft-16,behavior:RM?'auto':'smooth'})}
 const d=$('#det');d.classList.add('swap');
 setTimeout(()=>{d.innerHTML=`<div class="kk">${esc(p.kicker)}</div><div class="row"><span class="badge">${esc(p.badge)}</span><button class="mini" data-nav="-1" aria-label="Previous project">${I('chevL')}</button><button class="mini" data-nav="1" aria-label="Next project">${I('chevR')}</button></div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><span class="lbl">Architecture &amp; capabilities</span><div class="caps">${p.caps.map(c=>`<span>${I('check')}${esc(c)}</span>`).join('')}</div><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${p.cta[1]?`<a class="btn" href="${esc(p.cta[1])}" target="_blank" rel="noopener">${I('github')}${esc(p.cta[0])}</a>`:`<span class="btn" style="opacity:.55;box-shadow:none">${I('shield')}${esc(p.cta[0])}</span>`}`;d.classList.remove('swap')},RM?0:200)}
function step(n){const v=vis();const at=v.indexOf(cur);setProject(v[(at+n+v.length)%v.length])}
const touch=()=>{hold=Date.now()+15000};
$('#stack').addEventListener('click',e=>{const c=e.target.closest('.card');if(c){touch();setProject(+c.dataset.k)}});
$('#stack').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();touch();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();touch();step(-1)}});
$('#det').addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(b){touch();step(+b.dataset.nav)}});
$('#filt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.f;$$('#filt button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$$('.card').forEach((c,k)=>c.classList.toggle('hide',!vis().includes(k)));touch();setProject(vis()[0])});
let pjIn=false,pjHover=false;
$('.pj').addEventListener('mouseenter',()=>pjHover=true);$('.pj').addEventListener('mouseleave',()=>pjHover=false);
new IntersectionObserver(es=>es.forEach(e=>pjIn=e.isIntersecting),{threshold:.35}).observe($('.pj'));
if(!RM)auto=setInterval(()=>{if(pjIn&&!pjHover&&Date.now()>hold&&!document.hidden)step(1)},6000);
function goProject(id){const i=PJ.findIndex(p=>p.id===id);if(i<0)return;if(!vis().includes(i))$('#filt [data-f="all"]').click();touch();setProject(i);$('#projects').scrollIntoView({behavior:RM?'auto':'smooth'})}
setProject(0);

/* ---------- journey ---------- */
$('#tl').insertAdjacentHTML('beforeend',CONFIG.journey.map(j=>`<div class="ev rv"><div class="y">${esc(j.y)}</div><h4>${esc(j.t)}</h4><p>${esc(j.d)}</p></div>`).join(''));

/* ---------- icons after all renders ---------- */
icons(document);slots(document);

/* ---------- reveal, counters, scrollspy, progress ---------- */
const countUp=el=>{const n=+el.dataset.count,suf=el.dataset.suf||'',pad=+el.dataset.pad||0;if(RM){el.textContent=String(n).padStart(pad,'0')+suf;return}let t0;const f=t=>{t0??=t;const k=Math.min(1,(t-t0)/900);el.textContent=String(Math.round(n*(1-(1-k)**3))).padStart(pad,'0')+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(countUp);ro.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>ro.observe(el));
const navA=$$('.links a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){navA.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>spy.observe(s));
const prog=$('#prog'),tl=$('#tl'),tf=$('#tlfill');
const onScroll=()=>{const h=document.documentElement;prog.style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight)})`;const r=tl.getBoundingClientRect();tf.style.height=Math.max(0,Math.min(r.height-20,innerHeight*.6-r.top))+'px'};
addEventListener('scroll',onScroll,{passive:true});onScroll();
$('#burger').onclick=()=>{const o=$('#links').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
navA.forEach(a=>a.addEventListener('click',()=>{$('#links').classList.remove('open');$('#burger').setAttribute('aria-expanded',false)}));

/* ---------- toast + copy ---------- */
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),1800)};
$('#copyMail').onclick=async()=>{try{await navigator.clipboard.writeText(L.email);toast('EMAIL COPIED')}catch(e){toast(L.email)}};

/* ---------- role scramble ---------- */
const roleEl=$('#role'),GL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\#$%&<>';let ri=0;
function scramble(to){if(RM){roleEl.textContent=to;return}const from=roleEl.textContent,len=Math.max(from.length,to.length);let t0;const f=t=>{t0??=t;const k=(t-t0)/650;let s='';for(let i=0;i<len;i++){const done=k>i/len+.15;s+=done?(to[i]||''):(i<len*Math.min(1,k+.4)?GL[Math.random()*GL.length|0]:(from[i]||''))}roleEl.textContent=s;if(k<1.2)requestAnimationFrame(f);else roleEl.textContent=to};requestAnimationFrame(f)}
setInterval(()=>{if(document.hidden)return;ri=(ri+1)%CONFIG.roles.length;scramble(CONFIG.roles[ri])},2800);

/* ---------- hero glitch swap ---------- */
const fr=$('#frame');let frHover=false;
function glitch(force){if(RM){if(typeof force==='boolean')fr.classList.toggle('alt-on',force);return}fr.classList.remove('glitch');void fr.offsetWidth;fr.classList.add('glitch');setTimeout(()=>fr.classList.toggle('alt-on',typeof force==='boolean'?force:!fr.classList.contains('alt-on')),180)}
setInterval(()=>{if(document.hidden||frHover)return;glitch(true);setTimeout(()=>{if(!frHover)glitch(false)},2600)},7500);
fr.addEventListener('mouseenter',()=>{frHover=true;glitch(true)});
fr.addEventListener('mouseleave',()=>{frHover=false;glitch(false)});

/* ---------- globe ---------- */
const LAND='000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000002ff4fffee0000002000000000000000000033fcfffff000780000000c00000000000010bb00fffff80000000e002f8000000000003c0b4003fff00000006003fe80080008040007c6ff03ffe000000041dfffff7f80003ffffd45b781ff80003fe15ebfffffffffff0fffffffe3e1fc04003fd3fffffffffffff00fffffff51c1f00801f7fffffffffffffff03ffffffc0600600003e7ffffffffffffeb800607fffe07e0000003e3fffffffffff80c000801ffff8fe00000214fffffffffffe038004000ffffeff8000091fffffffffffff0300000007ffffffc00001ffffffffffffff0000000003fffff4400001ffffffffffffff0000000001fffffd000000fff5fffffffffe8000000003fffff0000001ebe0fffffffffc4000000003ffffe000000786f6fffffffff08000000001ffffc000000f029ffffffffe208000000001ffffc0000000f007ffffffff1300000000007fff00000007f003ffffffff0400000000005ffe0000000ffcebffffffff8000000000003fc10000000fffffefffffff8000000000000f810000003ffffdf1ffffff00000000000007800000003ffffdfe1ffffe80000000000003880000007ffffeff0fe7e000000000000003d81800003ffffefe07c7d000000000000000780100007fffff780701e0800000000000000e0000007fffffe00301f0c0000000000000002800007fffff9003007040000000000000017f00001ffffff000010000000000000000007f80000fbffff000808000000000000000007ff000001fffe00001860000000000000000fff000000fffc000008e0000000000000000fff400000fff800001ce8c00000000000000ffff80000fff0000004283c0000000000000ffffc00007ff0000002001e0000000000000ffffc00007ff00000002a0800000000000007fff800003ff0000000008000000000000003fff000007ff100000000c000000000000001fff000007ff300000007e400000000000000fff000007fe300000007fe00000000000000fff000007fc20000003fff00000000000000ffc000003fc60000007fff80000000000000ff0000003f800000003fff80000000000001ff0000001f800000003fff80000000000001fe0000001f000000003fff80000000000001fe0000001e00000000383f80000000000001f80000000000000000000f00000000000001f00000000000000000000000200000000003c00000000000000000000200440000000001c00000000000000000000000800000000003800000000000000000000001000000000003800000000000000000000000000000000003000000000000000000000000000000000001800000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000080000000000000000000000000000000000200000000000c0000cc0c00000000000000060000000004fff1fffffffc0000000000001e000004ffffffe7ffffffffe000000400febf00003fffffffffffffffffe00003fffffff80007ffffffffffffffffff80003ffffffe880c7fffffffffffffffffff80007ffffffff800ffffffffffffffffffff0001fffffffffffffffffffffffffffffffff8ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff';
const bits=[...LAND].map(h=>parseInt(h,16).toString(2).padStart(4,'0')).join('');
const W=144,H=72,pts=[];
for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(bits[j*W+i]==='1'){const lat=(90-(j+.5)*180/H)*Math.PI/180,lon=(-180+(i+.5)*360/W)*Math.PI/180;if(Math.abs(lat)<1.35)pts.push([lat,lon])}
const gc=$('#globe'),g=gc.getContext('2d');let gw=0,rot=1.4,vel=.0021,drag=null,gIn=false;
const tilt=.38,ct=Math.cos(tilt),st=Math.sin(tilt);
const sizeG=()=>{const d=Math.min(devicePixelRatio||1,2);gw=gc.clientWidth*d;gc.width=gc.height=gw};
new ResizeObserver(sizeG).observe(gc);
function drawG(){const R=gw*.46,c=gw/2;g.clearRect(0,0,gw,gw);
 const grd=g.createRadialGradient(c-R*.3,c-R*.35,R*.1,c,c,R);grd.addColorStop(0,'rgba(57,255,110,.22)');grd.addColorStop(.7,'rgba(10,40,20,.35)');grd.addColorStop(1,'rgba(57,255,110,.32)');
 g.fillStyle=grd;g.beginPath();g.arc(c,c,R,0,7);g.fill();
 g.strokeStyle='rgba(57,255,110,.14)';g.lineWidth=gw/600;
 for(let k=-2;k<=2;k++){const la=k*.5,y=c-R*(Math.sin(la)*ct),rx=R*Math.cos(la),ry=rx*st;g.beginPath();g.ellipse(c,y,rx,Math.abs(ry),0,0,7);g.stroke()}
 const ds=gw/260;
 for(const [la,lo] of pts){const cl=Math.cos(la),x=cl*Math.sin(lo+rot),z0=cl*Math.cos(lo+rot),y0=Math.sin(la);const y=y0*ct-z0*st,z=y0*st+z0*ct;if(z<0)continue;g.fillStyle=`rgba(${120+z*80|0},255,${150+z*40|0},${.25+z*.75})`;g.fillRect(c+x*R-ds/2,c-y*R-ds/2,ds,ds)}
 g.save();g.shadowColor='#39ff6e';g.shadowBlur=gw/18;g.strokeStyle='rgba(120,255,160,.9)';g.lineWidth=gw/170;g.beginPath();g.arc(c,c,R,0,7);g.stroke();g.restore();
}
gc.addEventListener('pointerdown',e=>{drag={x:e.clientX,r:rot};gc.setPointerCapture(e.pointerId);gc.style.cursor='grabbing'});
gc.addEventListener('pointermove',e=>{if(drag){const n=drag.r+(e.clientX-drag.x)*.008;vel=(n-rot)*.5||vel;rot=n}});
gc.addEventListener('pointerup',()=>{drag=null;gc.style.cursor='grab'});
new IntersectionObserver(es=>es.forEach(e=>gIn=e.isIntersecting)).observe(gc);
const gl=()=>{if(gIn&&gw){if(!drag){vel+=(.0021-vel)*.02;if(!RM)rot+=vel}drawG()}requestAnimationFrame(gl)};requestAnimationFrame(gl);

/* ---------- reticle cursor + comet trail ---------- */
if(FINE&&!RM){
 const cv=$('#cur'),cx=cv.getContext('2d'),ret=$('#ret');let dpr=1,trail=[],mx=-99,my=-99,rx=-99,ry=-99,rw=34,rh=34,tw=34,th=34,target=null,running=false;
 const sz=()=>{dpr=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr};sz();addEventListener('resize',sz);
 addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;trail.push({x:mx,y:my,t:performance.now()});ret.style.opacity=1;const t=e.target.closest('a,button,.card,.tab,input');target=t;if(!running){running=true;requestAnimationFrame(loop)}},{passive:true});
 document.addEventListener('pointerleave',()=>ret.style.opacity=0);
 function loop(now){trail=trail.filter(p=>now-p.t<360);cx.clearRect(0,0,cv.width,cv.height);
  if(trail.length>1){cx.globalCompositeOperation='lighter';cx.lineCap='round';
   for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i],k=1-(now-b.t)/360;cx.strokeStyle=`rgba(57,255,110,${k*.55})`;cx.lineWidth=(2+k*9)*dpr;cx.shadowBlur=18*dpr;cx.shadowColor='#39ff6e';cx.beginPath();cx.moveTo(a.x*dpr,a.y*dpr);cx.lineTo(b.x*dpr,b.y*dpr);cx.stroke()}}
  let gx=mx,gy=my;tw=34;th=34;
  if(target&&target.getBoundingClientRect){const r=target.getBoundingClientRect();if(r.width<420&&r.height<160){gx=r.left+r.width/2;gy=r.top+r.height/2;tw=r.width+16;th=r.height+16}}
  rx+=(gx-rx)*.25;ry+=(gy-ry)*.25;rw+=(tw-rw)*.2;rh+=(th-rh)*.2;
  ret.style.width=rw+'px';ret.style.height=rh+'px';ret.style.transform=`translate(${rx-rw/2}px,${ry-rh/2}px)`;
  const still=trail.length===0&&Math.abs(gx-rx)<.3&&Math.abs(gy-ry)<.3&&Math.abs(tw-rw)<.3;
  if(still){running=false;return}requestAnimationFrame(loop)}
}

/* ---------- mascot ---------- */
const bot=$('#bot'),botBtn=$('#botBtn'),botSvg=botBtn.querySelector('svg'),eyes=$('#eyes'),chat=$('#chat'),msgs=$('#msgs');
let dragState=null,dizzyTimer=0,happyTimer=0,botTilt=0,botTiltVel=0,botTargetTilt=0,botRaf=0;
const tickBot=()=>{
 const force=(botTargetTilt-botTilt)*0.18;
 botTiltVel=(botTiltVel+force)*0.76;
 botTilt+=botTiltVel;
 const wob=bot.classList.contains('dizzy')&&!dragState?Math.sin(performance.now()*.012)*4:0;
 const ang=botTilt+wob;
 if(dragState||bot.classList.contains('dizzy')||Math.abs(ang)>0.08||Math.abs(botTiltVel)>0.05){
  botSvg.style.transform=`rotate(${ang.toFixed(2)}deg)`;
  botRaf=requestAnimationFrame(tickBot);
 }else{
  botSvg.style.transform='';
  botRaf=0;
 }
};
const kickBot=()=>{if(!botRaf)botRaf=requestAnimationFrame(tickBot)};
addEventListener('pointermove',e=>{
 if(dragState)return;
 const r=bot.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1;
 eyes.style.transform=`translate(${dx/d*4}px,${dy/d*3}px)`;
},{passive:true});
const say=(t,ms=2600)=>{$('#tip').textContent=t;bot.classList.add('say');clearTimeout(say.t);say.t=setTimeout(()=>bot.classList.remove('say'),ms)};
setTimeout(()=>say('Need a hand? Click or drag me'),2500);
new IntersectionObserver(es=>es.forEach(e=>{const on=e.isIntersecting&&!chat.classList.contains('open')&&!dragState;bot.classList.toggle('away',on);if(on)say("Let's talk!",3000)}),{threshold:.45}).observe($('#contact'));
const add=(t,who)=>{const m=document.createElement('div');m.className='m '+who;m.textContent=t;msgs.append(m);msgs.scrollTop=msgs.scrollHeight};
const A={
 hi:['Hi, I\'m BIT, Pratik\'s assistant. Ask me what he builds, his skills, or how to reach him.'],
 build:['Pratik leads security solutions at CyberAlert Nepal and co-runs Syneo Labs. He builds security tooling (Kavach, AuditBot, Prahari) and hardened web and mobile products.','projects'],
 projects:[`Featured: ${PJ.map(p=>p.name).join(', ')}. I\'ve scrolled you to the projects section.`,'projects'],
 skills:[`Six domains: ${D.map(d=>d.name).join(', ')}.`,'skills'],
 contact:[`Email ${L.email}, or use the GitHub and LinkedIn buttons in the contact section.`,'contact'],
 cv:['Opening the CV link in the contact section.','contact']};
const QR=[['What do you build?','build'],['Projects','projects'],['Skills','skills'],['Contact','contact'],['CV','cv']];
$('#qr').innerHTML=QR.map(([t,k])=>`<button data-k="${k}">${t}</button>`).join('');
const answer=k=>{const [t,go]=A[k];setTimeout(()=>{add(t,'b');if(go)document.getElementById(go).scrollIntoView({behavior:RM?'auto':'smooth'})},350)};
$('#qr').addEventListener('click',e=>{const b=e.target.closest('button');if(b){add(b.textContent,'u');answer(b.dataset.k)}});
$('#chatForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#chatIn').value.trim();if(!v)return;add(v,'u');$('#chatIn').value='';const s=v.toLowerCase();
 const k=/project|kavach|audit|prahari|sajilo|ops/.test(s)?'projects':/skill|tool|stack|know/.test(s)?'skills':/mail|contact|reach|hire|whatsapp|linkedin/.test(s)?'contact':/cv|resume/.test(s)?'cv':/who|what|build|do you/.test(s)?'build':null;
 k?answer(k):setTimeout(()=>add('I only know about Pratik\'s work. Try: projects, skills, contact or CV.','b'),350)});
const openChat=o=>{chat.classList.toggle('open',o);bot.classList.toggle('chat-open',o);botBtn.setAttribute('aria-expanded',o);if(o){bot.classList.remove('away');if(!msgs.children.length)add(A.hi[0],'b');setTimeout(()=>$('#chatIn').focus({preventScroll:true}),200)}};
const triggerClick=()=>{
 const opening=!chat.classList.contains('open');
 if(opening){
  clearTimeout(happyTimer);
  bot.classList.remove('dizzy');
  bot.classList.add('happy');
  say('Beep! ^_^',900);
  happyTimer=setTimeout(()=>{bot.classList.remove('happy');openChat(true)},280);
 }else{
  openChat(false);
 }
};
botBtn.addEventListener('pointerdown',e=>{
 if(e.button&&e.button!==0)return;
 const r=bot.getBoundingClientRect();
 dragState={id:e.pointerId,sx:e.clientX,lx:e.clientX,ox:r.left,w:r.width,moved:false};
 botBtn.setPointerCapture(e.pointerId);
});
botBtn.addEventListener('pointermove',e=>{
 if(!dragState||e.pointerId!==dragState.id)return;
 const dx=e.clientX-dragState.sx;
 if(!dragState.moved&&Math.abs(dx)>=6){
  dragState.moved=true;
  clearTimeout(dizzyTimer);
  bot.classList.add('dragging','dizzy');
  bot.classList.remove('away','happy');
  say('Whoa… dizzy!',1600);
  kickBot();
 }
 if(!dragState.moved)return;
 const nx=Math.max(12,Math.min(innerWidth-dragState.w-12,dragState.ox+dx));
 bot.style.left=nx+'px';bot.style.right='auto';
 const vx=e.clientX-dragState.lx;dragState.lx=e.clientX;
 botTargetTilt=Math.max(-18,Math.min(18,vx*1.1));
 kickBot();
});
const endDrag=e=>{
 if(!dragState||e.pointerId!==dragState.id)return;
 const wasMoved=dragState.moved;
 dragState=null;
 botTargetTilt=0;
 bot.classList.remove('dragging');
 if(wasMoved){
  clearTimeout(dizzyTimer);
  kickBot();
  dizzyTimer=setTimeout(()=>{bot.classList.remove('dizzy');kickBot()},900);
 }else{
  triggerClick();
 }
};
botBtn.addEventListener('pointerup',endDrag);
botBtn.addEventListener('pointercancel',endDrag);
botBtn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();triggerClick()}});
$('#chatX').onclick=()=>openChat(false);
addEventListener('keydown',e=>{if(e.key==='Escape')openChat(false)});
}