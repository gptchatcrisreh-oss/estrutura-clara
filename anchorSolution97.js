/* Ancoragens — estudo condicional. Nunca aprova um nó ou gera corte executivo. */
(function(root){'use strict';const pos=x=>Number.isFinite(x)&&x>0, nonneg=x=>Number.isFinite(x)&&x>=0;
const key=r=>`${r.id}/${r.end}/${r.face}`;
function signature(p){const {ec97anchorSolutions,...model}=p;return JSON.stringify(model);}
function study(p,inputs={}){const a=root.EC97Anchor.study(p), by=new Map(p.elements.map(e=>[e.id,e])), sig=signature(p);let rows=a.rows.map(r=>{
 let phi=r.phi,k=key(r),e=by.get(r.id),raw=inputs.groups?.[k],valid=raw&&inputs.signature===sig,v=valid?raw:null;
 let D=pos(phi)&&phi<32?(phi<20?5:8)*phi:null, R=D!==null?(D+phi)/2:null, tail=R!==null?8*phi:null;
 let cont=r.opposite.filter(id=>{let b=by.get(id);return b&&b.w===e.w&&b.h===e.h&&b.cover===e.cover&&b.stir===e.stir&&JSON.stringify(root.EC98?.geometry(p,b)?.[r.face==='superior'?'top':'bot']?.rows)===JSON.stringify(root.EC98?.geometry(p,e)?.[r.face==='superior'?'top':'bot']?.rows)&&(r.face==='superior'?b.topBars===r.n&&b.topDia===phi:b.bars===r.n&&b.dia===phi);});
 let A=pos(phi)&&Number.isInteger(r.n)&&r.n>0?r.n*Math.PI*phi*phi/4:null, Fcap=A!==null?A*a.fyd/1000:null;
 let poor=r.poor, available=r.avail, min=poor===null?null:Math.max(.3*poor,10*phi,100);
 // Full stress screening, with no hook credit on the nominal projection.
 let ratioNom=poor!==null&&available!==null&&available>=min?Math.min(1,available/poor):0;
 let method=cont.length?'CONTINUIDADE CANDIDATA':r.opposite.length?'REARRANJAR CONTINUIDADE':'GANCHO OU REVER APOIO';
 let status='PENDENTE', detail='Informar força de tração de cálculo, aderência e geometria real do nó.';
 let calc=null;
 if(v){let kind=v.kind,lb=v.bond==='good'?r.good:v.bond==='poor'?r.poor:null, force=v.force, proj=v.proj, norm=v.normal, height=v.height;
  if(!['straight','continuous','hook'].includes(kind)||!pos(lb)||!nonneg(force)||!pos(proj)||!v.source?.trim()||!v.confirmed||A===null){detail='Dados insuficientes ou não confirmados.';}
  else {let rho=force/Fcap, alpha=kind==='hook'&&nonneg(norm)&&norm>=3*phi?.7:1;
   let lbmin=Math.max(.3*lb,10*phi,100),lbnec=Math.max(alpha*lb*rho,lbmin);
   // No exemption for 70 mm side cover; no use of arc + tail as horizontal development.
   let req=kind==='hook'?Math.max(lbnec,R+5.5*phi,60):lbnec;
   let geom=kind==='hook'?pos(height)&&height>=R+tail&&proj>=R&&nonneg(norm):true;
   let fits=rho<=1&&proj>=req&&geom&&r.spacing===true;
   calc={kind,force,Fcap,rho,alpha,lb,lbmin,lbnec,requiredProjection:req,verifiedProjection:proj,normalCover:norm,verticalAxisRoom:height,hookMinAxisHeight:R+tail,geometry:geom,source:v.source};
   status=fits?'COMPARAÇÃO CONDICIONAL ATENDE':'COMPARAÇÃO CONDICIONAL NÃO ATENDE';detail=fits?'Ainda verificar seção crítica, decalagem, continuidade física, emenda, forças reversíveis, confinamento, interferências e resistência do nó.':'Rever área/diâmetro de aço, prolongamento ou dimensão/orientação do apoio, sem alterar automaticamente.';
  }
 }
 return {...r,key:k,D,R,tail,verticalMin:R!==null?R+tail:null,matchingOpposite:cont,method,area:A,steelForce:Fcap,nominalRatioPoor:ratioNom,nominalForcePoor:Fcap!==null?Fcap*ratioNom:null,calc,status,detail,stale:!!raw&&!valid};});
 return {scope:'Comparação condicional para CA-50 e C20–C50, hipótese de barras em tração. Referências NBR 6118:2023 itens 9.4.2.3–5 e 18.3.2.4.1; conferir texto consolidado 2026. Não calcula força real, não libera nós nem comprimento de corte. Projeção reta nominal não é dimensão confirmada do nó. Sem crédito pelo arco ou ponta vertical na projeção horizontal. Para baldrames verificar fundação real. NÃO EXECUTAR.',rows,counts:{groups:rows.length,continuity:rows.filter(r=>r.matchingOpposite.length).length,alignment:rows.filter(r=>r.opposite.length).length,spacing:rows.filter(r=>r.spacing===false).length,checked:rows.filter(r=>r.calc).length,conditional:rows.filter(r=>r.status==='COMPARAÇÃO CONDICIONAL ATENDE').length}};
}
root.EC97Solution={study,signature,key};if(typeof module!=='undefined')module.exports=root.EC97Solution;})(globalThis);
