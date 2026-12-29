const projects=[
{
title:'Automatic smartphone cleaner',type:'Hardware · Reliability',label:'Senior capstone · ME 4500',
summary:'A powered carriage cleaned the front of three phone models in testing. The average measured cleaning time was 21.61 seconds.',
views:[['carriage.png','Carriage CAD','The carriage holds the phone upright as the cleaning pad travels along the guide.'],['prototype.jpeg','Prototype','The assembled prototype with its enclosure open.'],['controls.png','Controls','Drive, power and control wiring on the prototype.']],
facts:[['21.61 s','Mean of three timed runs'],['8.5 lb','Assembly weight'],['$256.48','Build cost · $500 limit']],
notes:[['What I owned','I turned user needs into requirements and helped plan failure analysis and verification. My checks in the design verification plan covered timing, automatic operation and reliability.'],['What we measured','Our team tested an iPhone 14, iPhone 16 and Galaxy S24 Ultra. We estimated more than 80% front surface coverage by visual inspection. The recorded cleaning times were 24.73, 20.10 and 20.00 seconds. Surface coverage does not establish disinfection.'],['Why the drive needs another iteration','Lubrication and alignment improved pulley resistance and carriage clearance, but the elastic drive broke near the end of the 50-cycle program. The next design needs a more durable drive and a repeat of all 50 cycles without maintenance.']]
},
{
title:'Hybrid server cooling',type:'Thermal · Hardware',label:'Thermal systems · ME 4300',
summary:'Our cold plate study predicted an 8.2 °C drop in peak CPU temperature with a pressure penalty of just 0.03 kPa.',
views:[['server.png','Server CAD','Dual CPU server with liquid cooling connections and an air path for the remaining components.'],['rack.png','Rack layout','The 40 kW rack estimate scales a 1 kW server model to 40 servers.'],['air.jpeg','Airflow CFD','Simulated airflow through the chassis.'],['liquid.png','Coolant CFD','Simulated flow through the cold plate plumbing.']],
facts:[['57.3 °C','Peak CPU temperature'],['100.3 °C','Hottest regulator'],['3.84 kPa','Server coolant pressure loss']],
notes:[['My role','I helped specify thermal limits, flow rates, pressure loss and service access for a 40 kW rack. We used direct liquid cooling for the CPUs and forced air for the remaining components.'],['Selecting the fins','In our controlled CFD comparison, 30 fins at 0.75 mm replaced 15 fins at 1.5 mm. Peak CPU temperature fell from 60.8 to 52.6 °C. We used that result to select a plate for the final operating point.'],['Where the design runs out of margin','The figures above come from the final single-server simulation at 18 °C inlet air, 25 °C coolant, 0.80 L/min and 50% fan speed. The regulator had only 4.7 °C of margin and exceeded its 105 °C limit in the warmest case. I would prioritize directing more air over the regulators before testing hardware.']]
},
{
title:'Passive conveyor catcher',type:'Reliability · Hardware',label:'Amazon DET3 · Concept design',
summary:'I analyzed 42,621 jam and motor faults, then worked with maintenance and controls teams on a passive way to intercept loose items.',
views:[['catcher.svg','Concept drawing','A relocated roller, elastic guide and removable bin create a path for loose items. Concept only, not a production drawing.']],
facts:[['81 days','Fault history'],['5','Locations screened'],['14 days','Proposed before/after study']],
notes:[['Testing the bottleneck hypothesis','I compared alarm patterns, merge capacity and floor observations. The evidence pointed toward downstream congestion, recirculation and chronic faults rather than simply a lack of merge capacity.'],['Design and validation plan','I developed a preliminary concept that guides loose items into a removable bin without a powered actuator. We narrowed five areas to two or three potential pilot sections. The plan called for comparing jam frequency and flow before and after a controlled installation. No savings or throughput increase is claimed for this concept.']]
},
{
title:'Three-stage planetary gearbox',type:'Hardware',label:'Machine design · ME 4150',
summary:'An 11 kW drivetrain designed to reduce 1,750 rpm to 20.6 rpm. I led the bill of materials and supplier cost comparison.',
views:[['three-stage-planetary-gearbox.jpg','Assembly CAD','Team CAD model of the three-stage reduction assembly.']],
facts:[['84.93:1','Reduction ratio'],['11 kW','Design power'],['20.6 rpm','Output speed']],
notes:[['Design for manufacturing','Our team combined three planetary stages to reach the specified output speed. I supported the mechanical design and compared material and manufacturing options against supplier quotes.'],['What the estimate covered','I consolidated components into a bill of materials and used cost estimates to assess feasibility. The drawing above is the project model. The interactive schematic on the homepage illustrates the motion of a single stage.']]
},
{
title:'Venus aerobot',type:'Reliability',label:'NASA L’SPACE · Mission assurance',brief:true,
summary:'I led risk assessment for a student mission concept, tracking hazards and mitigation plans through four on-time design reviews.',
link:'assets/NASA-LSPACE-Certificate-SK-Samin.pdf',cta:'View certificate'
},
{
title:'Inbound problem solving',type:'Reliability',label:'Amazon · Process improvement',brief:true,
summary:'I used recurring issue data to redesign how the team resolved inbound exceptions. Resolution time fell by 50% and capacity doubled to 120 issues per hour.',
link:'#experience',cta:'See experience'
}];
const work=document.querySelector('#work'),modal=document.querySelector('dialog'),body=document.querySelector('#case');
function showProjects(filter){
work.replaceChildren();
for(const p of projects){
 if(filter!=='All'&&!p.type.includes(filter))continue;
 const article=document.createElement('article');
 article.className=p.brief?'brief':'project';
 article.innerHTML=`${p.brief?'':'<div class="media"><img loading="lazy" src="assets/'+p.views[0][0]+'" alt="'+p.views[0][1]+'"></div>'}
 <div class="content"><small>${p.label}</small><h3>${p.title}</h3><p>${p.summary}</p>${p.brief?'<a href="'+p.link+'">'+p.cta+'</a>':'<button aria-label="View case study: '+p.title+'">View case study <b>+</b></button>'}</div>`;
 if(!p.brief)article.querySelector('button').onclick=()=>openCase(p);
 work.append(article)
}}
function openCase(p){
 document.querySelector('#category').textContent=p.label;
 body.innerHTML=`<h2 id="case-title">${p.title}</h2><div class="switch"></div>
 <figure><a class="viewer" target="_blank" rel="noopener" title="Open full-size drawing or photo"><img alt=""></a><figcaption></figcaption></figure>
 <dl>${p.facts.map(([value,label])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')}</dl>
 ${p.notes.map(([title,text])=>'<h3>'+title+'</h3><p>'+text+'</p>').join('')}`;
 const controls=body.querySelector('.switch'),viewer=body.querySelector('.viewer');
 function show(i){
  const [file,name,caption]=p.views[i];viewer.href='assets/'+file;
  viewer.firstChild.src=viewer.href;viewer.firstChild.alt=p.title+': '+name;
  body.querySelector('figcaption').textContent=caption;
  [...controls.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 }
 if(p.views.length>1)p.views.forEach((v,i)=>{let b=document.createElement('button');b.textContent=v[1];b.onclick=()=>show(i);controls.append(b)});
 show(0);modal.showModal();modal.scrollTop=0
}
document.querySelector('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.target===modal&&e.clientX>modal.getBoundingClientRect().right)modal.close()};
for(const btn of document.querySelectorAll('.filters button'))btn.onclick=()=>{
 for(const item of btn.parentNode.children)item.setAttribute('aria-pressed',item===btn);
 showProjects(btn.textContent)
};
showProjects('All');
const copy=document.querySelector('#copy');
copy.onclick=async()=>{let url=document.querySelector('#amazon').href;try{await navigator.clipboard.writeText(url);copy.textContent='Link copied';setTimeout(()=>copy.textContent='Copy book link',2500)}catch{window.prompt('Copy this Amazon address:',url)}};
