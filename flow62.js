/* V6.2: integração e diagnóstico; nenhuma aprovação normativa automática. */
(function(root){'use strict';
const pos=x=>Number.isFinite(x)&&x>0;
function schedule(p,e,lookup){const a=lookup(e.a),b=lookup(e.b);if(!a||!b||![a.x,a.y,b.x,b.y].every(Number.isFinite))return null;const L=Math.hypot(b.x-a.x,b.y-a.y)*1000,c=e.cover,t=e.stir,s=e.ec41?.spacing,w=e.w*10,h=e.h*10;if(![L,t,w,h].every(pos)||!Number.isFinite(c)||c<0||2*(c+t)>=Math.min(w,h))return null;
const straight=(n,d)=>{if(!Number.isInteger(n)||n<1||!pos(d))return null;const off=c+t+d/2;if(2*off>=Math.min(L,w,h)||w-2*off<(n-1)*d)return null;return {n,d,axisLength:L-2*off,total:n*(L-2*off)/1000};};
// Only count positions in the depicted axis interval. Not face-to-face clear span or designed zoning.
const interval=L-2*(c+t/2),count=pos(s)&&pos(interval)?Math.ceil(interval/s)+1:null;
return {L,top:straight(e.topBars,e.topDia),bottom:straight(e.bars,e.dia),stir:count?{count,spacing:interval/(count-1),requested:s,interval}:null,scope:'Estimativa sobre vao entre eixos; nao e lista de corte. Zonas, dobras, apoios e ancoragens exigem projeto.'};}
function consolidate(audit,report){let seen=new Set(),out=[];for(let row of audit){let key=JSON.stringify([row.id,row.c,row.s,row.norm,row.reason]);if(seen.has(key))continue;seen.add(key);out.push({...row});}if(!report)return out;
const map=new Map();for(const r of report.rows){const k=r.id;if(!map.has(k))map.set(k,[]);map.get(k).push(r);}
const agents=c=>/flexocompress|segunda ordem|esbeltez/i.test(c)?['Pilares e estabilidade']:/punção|recalque|solo|geotéc|excentricidade/i.test(c)?['Fundações e solo','Punção']:/ancoragem|emendas/i.test(c)?['Ancoragem e corte']:/flecha|fissuração/i.test(c)?['Serviço e fissuração']:/flexão|cisalhamento|torção|armadura/i.test(c)?['Vigas e torção','Pilares e estabilidade','Lajes e baldrames']:[];
for(const r of out){if(r.s!=='PENDENTE'||!String(r.reason).includes('não implementada'))continue;const a=(map.get(r.id)||[]).filter(x=>agents(r.c).includes(x.agent));if(a.length)r.reason='Estudos vinculados, sem liberação normativa: '+a.map(x=>x.agent+' — '+x.result+' ('+x.status+')').join(' | ')+'; requisito integral permanece aberto.';}
return out;}
root.EC62={schedule,consolidate};if(typeof module!=='undefined')module.exports=root.EC62;
})(globalThis);
