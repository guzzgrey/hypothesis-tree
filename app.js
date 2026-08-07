const data = [
  {id:'H1',title:'Localized moisture',tags:['high'],children:[
    {id:'H1.1',title:'Moisture near the knot is higher than the board average',mechanism:['Distorted fibers restrict moisture movement','Localized wet zones remain inside','Under vacuum, water evaporates at a lower temperature','Steam escapes through knot cracks and causes bubbling'],support:['Condensation appears first','Lowering overall MC reduced bubbling but did not eliminate it','After the staged cycle, MC was 9.6% at the knot versus 6.4% on the main surface'],falsify:['Repeated matched measurements show no local MC excess near knots','Prolonged drying removes the MC difference without changing bubbling or the halo'],tests:['Repeat MC readings at marked knot and clear-wood locations after the 188°C hold','Confirm the difference with gravimetric samples from both zones','Cut a control sample after the 70–85°C stage']},
    {id:'H1.2',title:'Evaporation rate matters more than overall moisture',mechanism:['Water turns to steam faster than it can escape','Local pressure increases','Steam pushes resin outward and widens cracks'],support:['Release was mild at 70–78°C','A gentle dwell reduced vigorous foaming'],falsify:['Very slow stepwise heating does not reduce the defect'],tests:['Compare rapid heating to 210°C with steps at 70 → 85 → 110 → 140 → 170 → 190 → 210°C']}]},
  {id:'H2',title:'Resin and extractives',tags:['high'],children:[
    {id:'H2.1',title:'Resin leaves the knot and permeates nearby wood',mechanism:['Resin becomes less viscous when heated','Steam pressure and vacuum drive it through cracks','It spreads along fibers and darkens'],support:['Amber viscous liquid was localized on the knot','A persistent dark halo formed around the knot'],falsify:['Removing resin beforehand does not affect the halo'],tests:['Compare resinous and dry knots','Collect and weigh the released resin','Run a cycle after prolonged pre-degassing']},
    {id:'H2.2',title:'Bubbles are gas passing through softened resin',mechanism:['Steam or volatile substances form inside','They pass through liquid resin','Small bubbles become visible at the surface'],support:[],falsify:[],tests:['Record bubbling at a stable temperature','Compare different vacuum levels','Remove free surface resin before observation']},
    {id:'H2.3',title:'Extractives darken through chemical change',mechanism:['Extractives migrate around the knot','At 190–210°C they oxidize, polymerize, or decompose','The zone becomes darker than the main wood'],support:[],falsify:[],tests:['Compare color before and after resin removal','Sand away a thin surface layer','Inspect halo depth on a cut section']}]},
  {id:'H3',title:'Knot anatomy',tags:['high'],children:[
    {id:'H3.1',title:'Fibers create distinct pathways for liquid movement',mechanism:['Fibers curve around the knot','Permeability becomes uneven','Moisture and resin escape in concentrated paths'],support:['The halo follows the shape of the knot','Material exits through cracks and the knot boundary'],falsify:[],tests:['Cut a section through the knot','Compare halo direction with fiber direction','Compare transverse and longitudinal sections']},
    {id:'H3.2',title:'The knot has different density and thermal conductivity',mechanism:['A dense knot heats and cools differently','A local temperature gradient develops','Chemical changes occur at a different rate'],support:['The knot reacted visibly earlier yet finished at 9.6% MC versus 6.4% on the main surface'],falsify:['No temperature difference is measured','A similar halo forms around a knot-free hole'],tests:['Place thermocouples in the knot and clear wood','Compare live, dry, and loose knots']}]},
  {id:'H4',title:'Local temperature difference',tags:['measure'],children:[
    {id:'H4.1',title:'The knot or surrounding zone overheats',mechanism:['The zone absorbs more heat locally','Its actual temperature is higher','Resin softens faster and the wood darkens'],support:['PV measures chamber temperature, not wood temperature'],falsify:[],tests:['Use two thermocouples: knot and clear wood','Measure both surface and internal temperatures','Record temperature at the first sign of bubbling']},
    {id:'H4.2',title:'Rack contact creates uneven heating',mechanism:['Part of the surface receives more heat','Another part is shielded','The oven pattern overlaps the natural knot response'],support:['Large bands are associated with sample position'],falsify:[],tests:['Raise the sample above the rack','Rotate it 180° and change its position','Check whether the pattern follows the knot or oven position']}]},
  {id:'H5',title:'Vacuum profile',tags:['measure'],children:[
    {id:'H5.1',title:'Deep vacuum causes early, intense boiling',mechanism:['Low pressure reduces the boiling point','Water evaporates actively early in the cycle','Local steam pressure develops inside the wood'],support:[],falsify:[],tests:['At identical heating, compare weaker, current, and deeper vacuum levels']},
    {id:'H5.2',title:'Vacuum adjustments create gas pulses',mechanism:['Pressure changes periodically','Liquid and gas move in pulses','Discharge through knots may intensify'],support:[],falsify:[],tests:['Compare manual control with stable pressure','Log vacuum continuously over time']}]},
  {id:'H6',title:'High final temperature',tags:['high'],children:[
    {id:'H6.1',title:'At 210°C the halo is unavoidable',mechanism:['Resin and extractives undergo chemical changes','Even a dry knot produces localized darkening'],support:['The halo still formed after MC was reduced to 10.2%'],falsify:[],tests:['Compare 190, 200, and 210°C with equal dwell times']},
    {id:'H6.2',title:'Total thermal load is the key factor',mechanism:['The same final temperature can produce different results at different dwell times'],support:[],falsify:[],tests:['At 210°C compare dwell times of 15, 30, 60, and 120 minutes']}]},
  {id:'H7',title:'Natural material characteristic',tags:[],children:[
    {id:'H7.1',title:'The halo is partly unavoidable',mechanism:['Knots contain more resin and extractives','Deflected fibers will always respond differently to heat'],support:['The practical goal is to control halo width and sharpness, resin runs, and cracks'],falsify:[],tests:['Run a series of repeat trials','Compare with industrial thermowood of the same species','Define an acceptable range instead of requiring no halo']}]}
];

const branches=document.querySelector('#branches');
const panel=document.querySelector('#detailPanel');
const treeCanvas=document.querySelector('#treeCanvas');
const treeLinks=document.querySelector('#treeLinks');

// Editorial evidence scale, not a statistical probability:
// 1 = unmeasured, 2 = plausible, 3 = supported, 4 = strong.
const strength = {
  'H1.1':4,'H1.2':3,'H2.1':4,'H2.2':3,'H2.3':2,
  'H3.1':3,'H3.2':2,'H4.1':1,'H4.2':3,'H5.1':1,
  'H5.2':1,'H6.1':3,'H6.2':2,'H7.1':3
};
const strengthLabel=['','Unmeasured','Plausible','Supported','Strong'];
const lineWidth=[0,2,4,7,11];

const evidence = {
  'H1.1':{status:'Supported by local MC reading',items:['After the staged thermal sequence, MC was 9.6% at the knot and 6.4% on the main surface: +3.2 percentage points, or 1.50× the clear-wood reading.','This separates early visible reaction from early drying: the knot reacted first but remained wetter. The result is a moisture-meter reading and should be repeated at marked locations or checked gravimetrically.']},
  'H1.2':{status:'Partially supported',items:['At 70°C there was no active bubbling; at 72.8–78.4°C only fine bubbles and resin appeared, without a sudden release.','Early rapid cycles produced more vigorous foaming than the gentle low-temperature stage.']},
  'H2.1':{status:'Well supported',items:['In the 80-minute knot sample, bubbles appeared at PV 130.9°C, followed by amber viscous resin and local staining.','During the new staged cycle, resin was clearly released from knot zones by the 120°C stage, while bulk wood remained much lighter.']},
  'H2.2':{status:'Supported by observation',items:['Viscous amber resin contained visible bubbles even after overall MC was reduced.','At 72.8–78.4°C, small bubbles appeared in the resin film on the large knot.']},
  'H2.3':{status:'Likely; causality unverified',items:['Zones of substance release subsequently darkened more strongly.','At 190–210°C, resin became darker and more viscous while the halo developed.']},
  'H3.1':{status:'Consistent with observations',items:['Release and staining were localized at knots, cracks, and their boundaries.','No sectioning or quantitative halo-width measurement was performed.']},
  'H3.2':{status:'Behavior supported; mechanism unmeasured',items:['The knot reacted and darkened earlier but retained more measurable moisture than the main surface.','No internal thermocouples were used, so a local temperature or conductivity difference has not been demonstrated.']},
  'H4.1':{status:'Not yet measured',items:['Only chamber PV was recorded; internal knot and clear-wood temperatures remain unknown.']},
  'H4.2':{status:'Supported for spatial variation',items:['The baseline sample sat directly on the rack; large light bands and spots were associated with sample position.','In the new cycle, bulk darkening progressed from right to left rather than uniformly, pointing to a heat-transfer or position effect that remains to be isolated.']},
  'H5.1':{status:'Not isolated',items:['Tests used about −0.065 to −0.070 MPa gauge (≈300–360 mbar absolute), but vacuum was not varied independently.']},
  'H5.2':{status:'Not isolated',items:['Vacuum was adjusted manually and was not logged continuously, so pressure-cycle effects cannot yet be quantified.']},
  'H6.1':{status:'Supported by current test',items:['After drying to MC 10.2%, a 3 h 36 min dwell near 210°C still produced liquid release and a dark halo.']},
  'H6.2':{status:'Plausible; not isolated',items:['Color continued to develop during the long ≈200°C baseline dwell and the ≈210°C final dwell.','Temperature and dwell duration were not varied independently.']},
  'H7.1':{status:'Consistent with current series',items:['The knot remained darker than the surrounding wood throughout all stages.','The latest cycle again showed earlier knot-associated resin release and darkening, while the knot retained higher MC than the main surface.']}
};

const experiments = {
  baseline:{title:'Long baseline experiment',metrics:[['Duration','7 h 54 min'],['Vacuum','−0.065…−0.070 MPa'],['SV','200°C'],['Position','On oven rack']],points:[['7:36','17.5°C','Start'],['8:07','83°C','Condensation'],['8:27','171°C','Moisture near knots'],['8:55','190°C','Color change + bubbles'],['9:15','197°C','Release zones darken'],['15:30','≈200°C','Uneven final color']],conclusion:'Condensation preceded visible color change. Areas of local release later darkened more strongly, while rack contact affected large light bands.'},
  clearwood:{title:'80-minute cycle · sample without knots',metrics:[['Duration','80 min'],['Initial MC','13.3%'],['Average PV rate','≈2.16°C/min'],['Vacuum','≈0.07 MPa gauge']],points:[['0 min','13.5°C','Start · SV 200°C'],['20 min','58.6°C','First condensation'],['30 min','97.2°C','Heavy condensation'],['50 min','170.6°C','Condensation remains'],['70 min','182.5°C','SV reduced to 190°C'],['80 min','186.0°C','Sample removed']],conclusion:'The surface became light golden with no catastrophic cracking. Interior step cuts remained lighter, so 80 minutes was insufficient for deep, uniform coloration.'},
  knots:{title:'80-minute comparison · sample with knots',metrics:[['Duration','80 min'],['Initial PV','60.4°C'],['Final PV','188.4°C'],['Vacuum','≈0.07 MPa gauge']],points:[['0 min','60.4°C','Start · SV 190°C'],['10 min','79.4°C','No clear color change'],['30 min','130.9°C','Bubbles on large knot'],['40 min','168.0°C','General warming of color'],['50 min','174.8°C','Dense condensation'],['80 min','188.4°C','Removal + comparison']],conclusion:'Knots became visually active before the main surface: bubbles appeared first, followed by amber viscous resin, resin runs, and localized staining.'},
  gentle:{title:'Gentle drying followed by 210°C treatment',metrics:[['Initial → final MC','13.5 → 10.2%'],['Gentle stage','6 h 39 min'],['Final dwell','≈3 h 36 min'],['Final PV','210.2°C']],points:[['0:00','17.4°C','SV 70°C'],['1:30','70.6°C','Stable; no active bubbles'],['3:23','70.0°C','Small resin release'],['4:30','72.8°C','Fine bubbles on knot'],['6:39','78.4°C','Resin film; no burst'],['Final','≈210°C','Liquid + halo remain']],conclusion:'The low-temperature stage made resin and gas release substantially calmer. It did not eliminate knot activity: after drying and the final 210°C dwell, liquid and a dark halo remained.'},
  staged188:{title:'Staged cycle + controlled 188°C hold',metrics:[['Initial MC','13.5%'],['Main ↔ knot MC','6.4% ↔ 9.6%'],['MC difference','+3.2 pp at knot'],['New hold','3 h at SV 188°C']],points:[['07:00–10:00','SV 80°C','Initial drying'],['10:00–11:30','PV 120.3°C','Resin release from knots'],['11:30–13:45','PV 160.5°C','Knots respond; bulk remains lighter'],['13:45–15:30','PV 188.2°C','Ramp to 188°C'],['After cycle','6.4 / 9.6%','Main surface / knot MC'],['07:12–10:12','SV 188°C','Controlled hold started; result pending']],conclusion:'The knot reacted earlier but did not dry earlier: its MC reading was 50% higher than the main surface. Bulk darkening also moved right to left. The 188°C hold is an active test; end-of-hold PV, vacuum, matched-zone MC, halo and colour results are not yet reported.'}
};

function renderBranches(filter='all'){
  branches.innerHTML='';
  data.filter(b=>filter==='all'||b.tags.includes(filter)).forEach((branch,index)=>{
    const article=document.createElement('article'); article.className='branch open';
    const branchStrength=Math.round(branch.children.reduce((sum,h)=>sum+strength[h.id],0)/branch.children.length);
    article.dataset.strength=branchStrength;
    article.innerHTML=`<button class="branch-head" aria-expanded="true"><span class="branch-id">${branch.id}</span><span class="branch-title">${branch.title}</span><span class="branch-toggle">+</span></button><div class="branch-children">${branch.children.map(h=>`<button class="hypothesis" data-id="${h.id}" data-strength="${strength[h.id]}" aria-label="${h.id}. ${h.title}. Evidence: ${strengthLabel[strength[h.id]]}"><b>${h.id}</b><span>${h.title}</span><em>${strengthLabel[strength[h.id]]}</em></button>`).join('')}</div>`;
    branches.append(article);
    article.querySelector('.branch-head').addEventListener('click',e=>{
      article.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',article.classList.contains('open'));
      requestAnimationFrame(drawTreeLinks);
    });
  });
  document.querySelectorAll('.hypothesis').forEach(btn=>btn.addEventListener('click',()=>showDetail(btn.dataset.id,btn)));
  requestAnimationFrame(drawTreeLinks);
}
function relativePoint(element,edge='center'){
  const canvas=treeCanvas.getBoundingClientRect(),box=element.getBoundingClientRect();
  return {x:box.left-canvas.left+box.width/2,y:box.top-canvas.top+(edge==='bottom'?box.height:edge==='top'?0:box.height/2)};
}
function addTreePath(from,to,width,className){
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  const middle=from.y+(to.y-from.y)*.5;
  path.setAttribute('d',`M ${from.x} ${from.y} C ${from.x} ${middle}, ${to.x} ${middle}, ${to.x} ${to.y}`);
  path.setAttribute('stroke-width',width);path.setAttribute('class',className);treeLinks.append(path);
}
function drawTreeLinks(){
  const root=document.querySelector('.root-node');if(!root||!treeLinks)return;
  const width=treeCanvas.clientWidth,height=treeCanvas.scrollHeight;
  treeLinks.setAttribute('viewBox',`0 0 ${width} ${height}`);treeLinks.setAttribute('width',width);treeLinks.setAttribute('height',height);treeLinks.innerHTML='';
  const rootPoint=relativePoint(root,'bottom');
  branches.querySelectorAll('.branch').forEach(branch=>{
    const head=branch.querySelector('.branch-head'),headTop=relativePoint(head,'top');
    addTreePath(rootPoint,headTop,lineWidth[Number(branch.dataset.strength)],'branch-path');
    if(!branch.classList.contains('open'))return;
    const headBottom=relativePoint(head,'bottom');
    branch.querySelectorAll('.hypothesis').forEach(h=>addTreePath(headBottom,relativePoint(h,'top'),lineWidth[Number(h.dataset.strength)],'hypothesis-path'));
  });
}
function list(items){return items.length?`<ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul>`:'<p>No specific observations have been recorded yet.</p>'}
function showDetail(id,button){
  const branch=data.find(b=>b.children.some(h=>h.id===id)); const h=branch.children.find(h=>h.id===id);
  document.querySelectorAll('.hypothesis').forEach(x=>x.classList.remove('active'));button.classList.add('active');
  const observed=evidence[id];
  panel.innerHTML=`<button class="close-detail" id="closeDetail" aria-label="Close">×</button><div class="detail-kicker">${branch.id} · ${branch.title}</div><span class="detail-index">${h.id}</span><h3>${h.title}</h3>${observed?`<div class="evidence-block"><span class="evidence-status">${observed.status}</span><h4>Evidence from conducted experiments</h4>${list(observed.items)}</div>`:''}<div class="detail-block"><h4>Mechanism</h4>${list(h.mechanism)}</div><div class="detail-block"><h4>Supporting evidence</h4>${list(h.support)}</div>${h.falsify.length?`<div class="detail-block"><h4>What would disprove it</h4>${list(h.falsify)}</div>`:''}<div class="test-block"><h4>Next validation step</h4>${list(h.tests)}</div>`;
  panel.classList.add('visible'); panel.querySelector('#closeDetail').onclick=()=>panel.classList.remove('visible');
}
document.querySelectorAll('.filter button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter button').forEach(x=>x.classList.remove('active'));btn.classList.add('active');renderBranches(btn.dataset.filter)}));
document.querySelector('#closeDetail').onclick=()=>panel.classList.remove('visible');
renderBranches();
new ResizeObserver(()=>requestAnimationFrame(drawTreeLinks)).observe(treeCanvas);

function renderExperiment(key){
  const e=experiments[key];
  document.querySelector('#experimentView').innerHTML=`<div class="experiment-header"><h3>${e.title}</h3>${e.metrics.map(m=>`<div class="metric"><span>${m[0]}</span><strong>${m[1]}</strong></div>`).join('')}</div><div class="timeline-chart">${e.points.map(p=>`<div class="timeline-point"><b>${p[0]}</b><strong>${p[1]}</strong><span>${p[2]}</span></div>`).join('')}</div><div class="experiment-conclusion"><b>What it shows</b><p>${e.conclusion}</p></div>`;
}
document.querySelectorAll('.experiment-tabs button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.experiment-tabs button').forEach(x=>x.classList.remove('active'));btn.classList.add('active');renderExperiment(btn.dataset.experiment)}));
renderExperiment('baseline');

const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:550,fill:'both',easing:'cubic-bezier(.2,.7,.2,1)'})}),{threshold:.12});
document.querySelectorAll('.priority-row,.flow-card').forEach(el=>reveal.observe(el));
