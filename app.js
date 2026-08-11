const data = [
  {id:'H1',title:'Localized moisture',tags:['high'],children:[
    {id:'H1.1',title:'Knot-zone MC exceeds matched clear-wood MC',mechanism:['Distorted fibers may restrict moisture movement','A locally wetter zone may remain around the knot','Under vacuum, retained water can evaporate at a lower temperature','Escaping vapour may contribute to visible activity at knot cracks'],support:['The only valid final matched-zone result was 9.6% at the knot and 6.4% in clear wood: +3.2 percentage points, or 50% higher at the knot'],falsify:['Repeated matched measurements show no reproducible local MC excess near knots','Gravimetric samples do not confirm the meter-reading difference'],tests:['Repeat MC readings at several marked points in each zone','Confirm the difference with gravimetric samples from both zones','Do not treat one local reading as a board average']},
    {id:'H1.2',title:'Evaporation rate influences release intensity',mechanism:['Water may turn to vapour faster than it can escape','Local pressure may increase','Gas flow may push softened resin outward'],support:['The completed rapid-heating cycles produced more vigorous foaming','The completed slow 70–78°C stage produced milder release and smaller bubbles'],falsify:['Repeated rapid and stepwise cycles produce the same release intensity'],tests:['Quantify the completed fast-versus-slow comparison using bubble onset, release mass, and halo area','Repeat the established profiles to measure reproducibility while controlling vacuum and specimen geometry']}]},
  {id:'H2',title:'Resin and extractives',tags:['high'],children:[
    {id:'H2.1',title:'Resin leaves the knot and may enter nearby wood',mechanism:['Resin becomes less viscous when heated','Gas flow and pressure differences may drive it through cracks','Migration along fibers could contribute to local staining'],support:['Amber viscous liquid was repeatedly localized on knots','A persistent dark halo formed around active knot zones'],falsify:['Collected liquid is not resinous','Removing or reducing resin does not change the release pattern'],tests:['Compare resinous and low-resin knots','Collect and characterize the released substance','Inspect halo depth and composition on a cut section']},
    {id:'H2.2',title:'Visible bubbles may be gas passing through softened resin',mechanism:['Water vapour or volatile compounds may form inside','Gas may pass through the observed liquid film','Bubbles then become visible at the surface'],support:['Small bubbles were observed inside an amber viscous film'],falsify:['Bubbles persist after the surface liquid is removed','Collected gas or liquid analysis contradicts the proposed mechanism'],tests:['Record bubbling at a stable temperature','Compare different vacuum levels','Remove free surface resin before observation']},
    {id:'H2.3',title:'Extractives may contribute to chemical darkening',mechanism:['Extractives may migrate around the knot','At high temperature they may oxidize, polymerize, or decompose','These reactions could increase local colour contrast'],support:['Release zones and stronger darkening repeatedly occurred in the same locations','In the staged cycle, resin release was visible by PV 120.3°C and the knot zones were already darker while bulk wood remained lighter at PV 160.5°C'],falsify:['Halo composition and depth are unchanged after resin removal','The same local darkening occurs in matched low-extractive material'],tests:['Compare colour before and after resin removal','Sand away a thin surface layer','Inspect halo depth and composition on a cut section']}]},
  {id:'H3',title:'Knot anatomy',tags:['high'],children:[
    {id:'H3.1',title:'Fibers may create distinct pathways for liquid movement',mechanism:['Fibers curve around the knot','Permeability may become uneven','Moisture and resin may escape through concentrated paths'],support:['Release and staining were repeatedly localized at knots, cracks, and knot boundaries','The staged cycle again showed knot-localized release before bulk colour development'],falsify:['Sectioning shows no relationship between staining, cracks, and fiber direction'],tests:['Cut a section through the knot','Compare halo direction with fiber direction','Compare transverse and longitudinal sections']},
    {id:'H3.2',title:'The knot has different density and thermal conductivity',mechanism:['A dense knot heats and cools differently','A local temperature gradient develops','Chemical changes occur at a different rate'],support:['The knot reacted visibly earlier yet finished at 9.6% MC versus 6.4% in clear wood'],falsify:['No temperature difference is measured','A similar halo forms around a knot-free hole'],tests:['Place thermocouples in the knot and clear wood','Compare live, dry, and loose knots']}]},
  {id:'H4',title:'Local temperature difference',tags:['measure'],children:[
    {id:'H4.1',title:'The knot or surrounding zone overheats',mechanism:['The zone absorbs more heat locally','Its actual temperature is higher','Resin softens faster and the wood darkens'],support:['PV measures chamber temperature, not wood temperature'],falsify:[],tests:['Use two thermocouples: knot and clear wood','Measure both surface and internal temperatures','Record temperature at the first sign of bubbling']},
    {id:'H4.2',title:'The tested oven/process produces directional non-uniformity',mechanism:['Specimen position or rack contact may alter heat transfer','The chamber may have a persistent spatial temperature gradient','A heater, sensor, seal, vacuum, or control fault may create unstable exposure'],support:['Every recorded test darkened more strongly from one side rather than evenly from both sides','The staged cycle showed right-to-left colour development, and the August 11 extended hold again retained one-sided non-uniformity'],falsify:['Matched repeats with mapped temperatures produce uniform colour from both sides','The gradient consistently rotates with the specimen rather than remaining tied to oven position'],tests:['Repeat the same recipe with fixed orientation, 180° rotation, and changed rack position','Map left/right and front/back chamber and wood temperatures','Inspect heaters, sensors, seals, vacuum stability, and rack contact']},
    {id:'H4.3',title:'Local knot darkening and bulk colour development follow different dynamics',mechanism:['The knot zone has different moisture, resin, and anatomy','Its visible response may begin before bulk wood colour development','Local contrast and bulk colour uniformity therefore need separate process metrics'],support:['Knot/resin zones reacted while bulk wood remained substantially lighter','The knot darkened earlier yet finished wetter than clear wood'],falsify:['Matched image analysis shows identical onset and colour-development rates in knot and clear-wood zones'],tests:['Track calibrated colour values separately for knot, halo, and clear wood throughout one cycle','Pair colour readings with matched-zone MC and temperature measurements']}]},
  {id:'H5',title:'Vacuum profile',tags:['measure'],children:[
    {id:'H5.1',title:'Deep vacuum causes early, intense boiling',mechanism:['Low pressure reduces the boiling point','Water evaporates actively early in the cycle','Local steam pressure develops inside the wood'],support:[],falsify:[],tests:['At identical heating, compare weaker, current, and deeper vacuum levels']},
    {id:'H5.2',title:'Vacuum adjustments create gas pulses',mechanism:['Pressure changes periodically','Liquid and gas move in pulses','Discharge through knots may intensify'],support:[],falsify:[],tests:['Compare manual control with stable pressure','Log vacuum continuously over time']}]},
  {id:'H6',title:'High final temperature',tags:['high'],children:[
    {id:'H6.1',title:'A 210°C treatment can sustain knot-associated halo formation',mechanism:['Resin and extractives may undergo chemical changes','A dried specimen can still develop localized knot contrast'],support:['The halo remained after overall MC was reduced to 10.2% and the sample was treated near 210°C'],falsify:['Repeated matched 210°C cycles do not produce a halo in comparable knots'],tests:['Compare 190, 200, and 210°C with equal dwell times and comparable knots']},
    {id:'H6.2',title:'Total thermal load influences colour development',mechanism:['The same final temperature may produce different results at different dwell times'],support:[],falsify:['Matched cycles with different dwell times produce no material colour difference'],tests:['At a fixed final temperature compare several dwell times while holding the heating profile and vacuum constant']}]},
  {id:'H7',title:'Natural material characteristic',tags:[],children:[
    {id:'H7.1',title:'Some knot-associated contrast may persist under the tested profiles',mechanism:['Knots contain different amounts of resin and extractives','Deflected fibers may respond differently to heat and mass transfer'],support:['Knot-associated contrast persisted across the current test series'],falsify:['A repeatable process removes the contrast across representative knots without creating other defects'],tests:['Run a series of repeat trials','Compare with industrial thermowood of the same species','Define an acceptable range instead of assuming either zero or unavoidable contrast']}]},
  {id:'H8',title:'Sensor and recipe bias',tags:['high','measure'],children:[
    {id:'H8.1',title:"Kevin's hypothesis: clear-zone MC sensing may advance the recipe too early",mechanism:['Current MC sensors represent the clear-wood zone rather than the local knot zone','A clear-wood threshold can be reached while knot-zone MC follows a different local trajectory','The controller may then advance to a more aggressive thermal stage using a non-representative value','Vacuum and higher temperature can intensify local vapour/resin transport and halo formation'],support:['In the verified final comparison, clear wood read 6.4% while the knot read 9.6%','Knot zones released resin, bubbled, and darkened before bulk wood colour development'],falsify:['Multi-point or gravimetric measurements show that the sensor value reliably represents knot-bearing material at the transition','Adding a stabilization margin or sensor logic change does not alter the local MC spread or knot defects'],tests:['K1 · Add a stabilization hold after the clear-zone MC target','K2 · Quantify and reproduce the completed fast-versus-stepped comparison','K3 · Record repeated MC readings in clear wood and knot zones throughout the cycle','Compare the recipe transition signal with local and gravimetric MC']}]}
];

const branches=document.querySelector('#branches');
const panel=document.querySelector('#detailPanel');
const treeCanvas=document.querySelector('#treeCanvas');
const treeLinks=document.querySelector('#treeLinks');

// Editorial evidence scale, not a statistical probability:
// 1 = unmeasured, 2 = plausible, 3 = supported, 4 = strong.
const strength = {
  'H1.1':3,'H1.2':3,'H2.1':3,'H2.2':2,'H2.3':2,
  'H3.1':2,'H3.2':2,'H4.1':1,'H4.2':3,'H4.3':3,'H5.1':1,
  'H5.2':1,'H6.1':3,'H6.2':2,'H7.1':3,'H8.1':2
};
const strengthLabel=['','Unmeasured','Plausible','Supported','Strong'];
const lineWidth=[0,2,4,7,11];

const evidence = {
  'H1.1':{status:'Supported by the final matched-zone result',items:['Final MC was 9.6% at the knot and 6.4% at the selected clear-wood location: +3.2 percentage points, or a 50% higher reading at the knot.','Repeated-point and gravimetric checks are still required before generalizing the exact gradient to other boards.']},
  'H1.2':{status:'Supported by the completed fast-versus-slow comparison',items:['At 70°C there was no active bubbling; at 72.8–78.4°C only fine bubbles and resin appeared, without a sudden release.','The completed rapid cycles produced more vigorous foaming than the completed gentle low-temperature cycle. The qualitative effect is established; repeat runs are needed only to quantify reproducibility and effect size.']},
  'H2.1':{status:'Release supported; migration unverified',items:['In the 80-minute knot sample, bubbles appeared at PV 130.9°C, followed by amber viscous liquid and local staining.','During the staged cycle, resin-like release was visible from knot zones by PV 120.3°C. No chemical identification or migration-depth measurement was performed.']},
  'H2.2':{status:'Consistent with observation; gas unverified',items:['Viscous amber liquid contained visible bubbles even after overall MC was reduced.','At 72.8–78.4°C, small bubbles appeared in the liquid film on the large knot; gas composition was not measured.']},
  'H2.3':{status:'Spatial correlation supported; causality unverified',items:['Zones of visible release subsequently darkened more strongly in multiple cycles.','In the staged cycle, release was visible by PV 120.3°C and knot zones were darker while bulk wood remained lighter at PV 160.5°C. This timing does not identify the substance or prove that migration caused the colour change.']},
  'H3.1':{status:'Pattern observed; anatomical pathway unverified',items:['Release and staining were localized at knots, cracks, and their boundaries, including during the staged cycle.','No sectioning, tracer study, or comparison with fiber direction has yet demonstrated the transport pathway.']},
  'H3.2':{status:'Behavior supported; mechanism unmeasured',items:['The knot reacted and darkened earlier. Its MC reading was initially higher than clear wood, then lower after the 188°C hold.','No internal thermocouples were used, so a local temperature or conductivity difference has not been demonstrated.']},
  'H4.1':{status:'Not yet measured',items:['Only chamber PV was recorded; internal knot and clear-wood temperatures remain unknown.']},
  'H4.2':{status:'Directional effect supported; root cause unresolved',items:['Every recorded test developed stronger darkening from one side instead of uniform colour development from both sides. The repeated effect supports non-uniform process exposure in the tested oven configurations.','The August 11 extended 188°C test again retained the side-to-side gradient. This does not yet distinguish specimen position, rack contact, a stable oven temperature field, or an intermittent technical fault.']},
  'H4.3':{status:'Supported by timing and final MC contrast',items:['Knot/resin zones showed visible release and colour response while bulk wood remained substantially lighter.','The knot reacted earlier but finished at 9.6% MC versus 6.4% in clear wood, so early darkening does not mean earlier drying.']},
  'H5.1':{status:'Not isolated',items:['Tests used about −0.065 to −0.070 MPa gauge (≈300–360 mbar absolute), but vacuum was not varied independently.']},
  'H5.2':{status:'Not isolated',items:['Vacuum was adjusted manually and was not logged continuously, so pressure-cycle effects cannot yet be quantified.']},
  'H6.1':{status:'Observed once under current profile',items:['After drying to an overall MC reading of 10.2%, a 3 h 36 min dwell near 210°C still produced liquid release and a dark halo. This shows possibility under that profile, not inevitability at 210°C.']},
  'H6.2':{status:'Plausible; not isolated',items:['Color continued to develop during the long ≈200°C baseline dwell and the ≈210°C final dwell.','Temperature and dwell duration were not varied independently.']},
  'H7.1':{status:'Consistent with current series',items:['The knot remained darker than the surrounding wood throughout all stages, including after the 188°C hold.','The final matched reading remained higher at the knot: 9.6% versus 6.4% in clear wood.']},
  'H8.1':{status:'Supported as a process risk; control link unverified',items:['The current MC sensing location represents clear wood. Its final reading was 6.4%, while the knot zone read 9.6%. This directly shows that the sensor location did not represent the local knot condition in the tested board.','The result supports a stabilization margin or revised transition logic as testable controls. The exact +3.2-point correction is not yet universal and must be checked on repeated boards and gravimetrically.']}
};

const experiments = {
  baseline:{title:'Long baseline experiment',metrics:[['Duration','7 h 54 min'],['Vacuum','−0.065…−0.070 MPa'],['SV','200°C'],['Position','On oven rack']],points:[['7:36','17.5°C','Start'],['8:07','83°C','Condensation'],['8:27','171°C','Moisture near knots'],['8:55','190°C','Color change + bubbles'],['9:15','197°C','Release zones darken'],['15:30','≈200°C','Uneven final color']],conclusion:'Condensation preceded visible colour change. Areas of local release later darkened more strongly. Large light bands coincided with rack position, but rack causality was not isolated.'},
  clearwood:{title:'80-minute cycle · sample without knots',metrics:[['Duration','80 min'],['Initial MC','13.3%'],['Average PV rate','≈2.16°C/min'],['Vacuum','≈0.07 MPa gauge']],points:[['0 min','13.5°C','Start · SV 200°C'],['20 min','58.6°C','First condensation'],['30 min','97.2°C','Heavy condensation'],['50 min','170.6°C','Condensation remains'],['70 min','182.5°C','SV reduced to 190°C'],['80 min','186.0°C','Sample removed']],conclusion:'The surface became light golden with no catastrophic cracking. Interior step cuts remained lighter, so 80 minutes was insufficient for deep, uniform coloration.'},
  knots:{title:'80-minute comparison · sample with knots',metrics:[['Duration','80 min'],['Initial PV','60.4°C'],['Final PV','188.4°C'],['Vacuum','≈0.07 MPa gauge']],points:[['0 min','60.4°C','Start · SV 190°C'],['10 min','79.4°C','No clear colour change'],['30 min','130.9°C','Bubbles on large knot'],['40 min','168.0°C','General warming of colour'],['50 min','174.8°C','Dense condensation'],['80 min','188.4°C','Removal + comparison']],conclusion:'Knots became visually active before the main surface: bubbles appeared first, followed by amber viscous resin-like liquid, runs, and localized staining. The liquid was identified visually, not chemically.'},
  gentle:{title:'Gentle drying followed by 210°C treatment',metrics:[['Initial → final MC','13.5 → 10.2%'],['Gentle stage','6 h 39 min'],['Final dwell','≈3 h 36 min'],['Final PV','210.2°C']],points:[['0:00','17.4°C','SV 70°C'],['1:30','70.6°C','Stable; no active bubbles'],['3:23','70.0°C','Small resin release'],['4:30','72.8°C','Fine bubbles on knot'],['6:39','78.4°C','Resin film; no burst'],['Final','≈210°C','Liquid + halo remain']],conclusion:'The low-temperature stage made resin and gas release substantially calmer. It did not eliminate knot activity: after drying and the final 210°C dwell, liquid and a dark halo remained.'},
  staged188:{title:'Stepped cycle to 188°C',metrics:[['Initial MC','13.5%'],['Final PV','188.2°C'],['Final clear ↔ knot MC','6.4% ↔ 9.6%'],['Spatial result','Right-to-left darkening']],points:[['07:00–10:00','SV 80°C','Initial drying'],['10:00–11:30','PV 120.3°C','Resin-like release from knots'],['11:30–13:45','PV 160.5°C','Knots respond; bulk remains lighter'],['13:45–15:30','PV 188.2°C','Ramp to 188°C'],['Final MC','6.4 / 9.6%','Clear wood / knot; +3.2 pp at knot']],conclusion:'The knot and halo reacted before bulk colour development, while the board darkened from right to left rather than uniformly. The only valid final matched-zone result was 6.4% in clear wood and 9.6% at the knot, showing a large local gradient that remained through the cycle.'},
  extended188:{title:'August 11 · extended 188°C hold',metrics:[['Date','11 Aug 2026'],['Duration','6 h 18 min'],['PV / SV at check','188.0 / 188.0°C'],['Observation type','Visual / process']],points:[['07:12','SV 188°C','Hold started under the same working vacuum'],['10:14','PV 188.0°C','Vapour/smoke-like release and sharp sour-resinous odour on opening'],['10:14','Visual check','Further knot darkening; bulk wood remained lighter'],['13:30','End of hold','Substantially darker colour; non-uniformity remained'],['Final pattern','One-sided gradient','Knot contrast, resin marks, and directional darkening remained']],conclusion:'After 6 h 18 min at 188°C, the knot-to-clear-wood visual contrast and the one-sided board gradient remained. This profile records visual and process observations; the verified final matched-zone MC result for the cycle is reported in the stepped-cycle profile.'}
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
