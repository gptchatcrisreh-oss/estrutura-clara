/* V9.6 — reconciliação rastreável e alternativas de estudo. Nunca libera execução. */
(function(root){'use strict';
const clone=x=>JSON.parse(JSON.stringify(x)), num=Number.isFinite, sum=(a,f)=>a.reduce((s,x)=>s+f(x),0), near=(a,b)=>Math.abs(a-b)<1e-6;
function study(p){
 const original=clone(p), dist=root.EC64.distribution(original);const known=dist.match;
 // Reconstruct the previous solid-slab strips independently; compare each beam, never infer unknown extra loads.
 const base=clone(original); for(const r of dist.rows){let e=base.elements.find(x=>x.id===r.id);e.g=r.stripG;e.q=r.stripQ;}
 const eps=root.EC65.evaluate(base,base.ec65); const current=original.elements.filter(e=>e.type==='viga');const old=new Map(dist.rows.map(r=>[r.id,r]));
 const rows=eps.rows.map(r=>{let e=current.find(x=>x.id===r.id),o=old.get(r.id);return {id:r.id,L:r.L,oldG:e.g,oldQ:e.q,solidG:o.stripG,solidQ:o.stripQ,epsG:r.newG,epsQ:r.newQ,deltaG:r.newG-e.g,deltaQ:r.newQ-e.q,oldMatch:o.match,epsMatch:near(e.g,r.newG)&&near(e.q,r.newQ)};});
 const already=rows.every(r=>r.epsMatch), safe=known||already; const scenario=clone(original);
 // On unknown origins do not replace live data, even in the candidate output. Reference EPS rows remain available.
 if(safe)for(const r of rows){let e=scenario.elements.find(x=>x.id===r.id);e.g=r.epsG;e.q=r.epsQ;}
 let recalc=root.EC92.study(scenario), pillars=root.EC94.study(scenario), originalRecalc=root.EC92.study(original);
 const geom=root.EC60.geometry(original);const roof=root.EC68.evaluate(original,original.ec68);const oldG=sum(rows,r=>r.oldG*r.L),oldQ=sum(rows,r=>r.oldQ*r.L),newG=eps.total.G,newQ=eps.total.Q;
 const footing=original.elements.filter(e=>e.type==='sapata').map(e=>({id:e.id,soil:e.soil??null,divisa:geom.outside.find(x=>x.id===e.id)?.excess??null,interferencias:geom.pairs.filter(x=>x.a===e.id||x.b===e.id).map(x=>x.a===e.id?x.b:x.a)}));
 return {scope:'Estudo preliminar, sem cargas adicionais verificadas, vento, ELS completo ou dimensionamento executivo. Não executar.',source:original.ec65.source,known,already,safe,rows,totals:{oldG,oldQ,newG,newQ,solidG:dist.total.G,solidQ:dist.total.Q,area:eps.total.area,slabWeight:original.ec65.weight,solidWeight:original.density*original.elements.find(e=>e.type==='laje').h/100},scenario,recalc,pillars,originalRecalc,footing,geometry:geom,roof:{high:roof.highLevel,wall:roof.assumptions.wallHeight,rise:roof.rise,wallTotal:roof.wallTotal,clearance:roof.assumptions.wallHeight-roof.highLevel},pending:['Verificar ficha técnica e composição de G adicional da laje EPS; paredes e platibanda; transferência pontual da cobertura e vento.','Flexão/cortante: triagem em uma camada; torção, fissuração, flecha diferida, segunda ordem e estabilidade global pendentes.','Solo real, sapatas excêntricas/associadas, vigas de equilíbrio, punção e recalques pendentes.','Ligações: continuidade, ancoragem, raio, ponta reta, emendas, confinamento e interferências pendentes.','Cobertura: flambagem, estabilidade sem diagonais, ligações, chumbadores, vento e drenagem pendentes.']};
}
function candidate(r,includeLocked=false){if(!r.safe)throw Error('Cargas históricas não reconciliadas; preservar cadastro.');const p=clone(r.scenario);let changed=[],skipped=[];for(const x of r.recalc.rows){const e=p.elements.find(z=>z.id===x.id);if(!x.proposal||x.locked&&!includeLocked){skipped.push({id:x.id,reason:x.locked?'Travada; preservar':'Sem proposta'});continue;}const a=x.proposal;e.bars=a.bot.n;e.dia=a.bot.phi;e.topBars=a.top.n;e.topDia=a.top.phi;e.ec41={...e.ec41,spacing:a.shear.spacing,shearConfirm:0};e.shearLimit=null;changed.push(e.id);}p.ec96={scope:'CENÁRIO EPS E ARMADURAS CANDIDATAS, NÃO EXECUTAR',source:r.source,changed,skipped,loads:'Somente distribuição EPS confirmada no cenário; extras e vento não incorporados.'};return {p,changed,skipped};}
root.EC96={study,candidate};if(typeof module!=='undefined')module.exports=root.EC96;
})(globalThis);
