(function(root){'use strict';
const prior=typeof module!=='undefined'&&module.exports?require('./roof72.js'):root.EC72;
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0), nonneg=x=>Number.isFinite(x)&&x>=0,pos=x=>Number.isFinite(x)&&x>0;
function evaluate(p,c){
 if(![c.q,c.cpDown,c.cpUp].every(nonneg)||![c.v0,c.s1,c.s2,c.s3].every(pos))throw Error('Preencha Q, V0, S1/S2/S3 e os dois coeficientes líquidos (magnitudes não negativas). Não use zero para dados desconhecidos.');
 if(c.fy!==null&&!pos(c.fy))throw Error('fy deve ser positivo ou ficar pendente.');
 let vk=c.v0*c.s1*c.s2*c.s3,pressure=.000613*vk**2,down=pressure*c.cpDown,up=pressure*c.cpUp;
 if(![vk,pressure,down,up,c.q+down].every(Number.isFinite))throw Error('Parâmetros fora do intervalo numérico.');
 let prev={h:75,b:40,lip:15,t:1.9,E:200000,limit:250,...p.ec72};
 // EC72 shares the same chosen multiplicity for downward G+Q+W+ and isolated suction W−.
 // This is a sensitivity envelope, not a normative combination.
 let r=prior.evaluate(p,{...prev,fy:c.fy,q:c.q+down,wind:-up});
 const qmix=c.q+down, split=z=>({Q:qmix?z.Q*c.q/qmix:0,Wdown:qmix?z.Q*down/qmix:0,Wup:z.W});
 function item(z,type){let L=z.L,coeff=(type==='Terça'?5/384:1/48)*1000*(L*1000)**3/(prev.E*z.n*r.properties.Ix*1e4),loads=split(z), factor=(type==='Terça'?1/8:1/4), Wgross=z.n*r.properties.Wx;
  let grav=(z.G+loads.Q+loads.Wdown)*L*factor, suction=Math.abs(loads.Wup)*L*factor, s=Math.max(grav,suction)*1000/Wgross;
  return {id:z.id,type,L,n:z.n,G:z.G,...loads,deltaGravity:(z.G+loads.Q)*coeff,deltaDown:z.delta,deltaUp:z.deltaWind,limit:z.deltaLimit,passes:z.passes,stressBound:s,fyRatio:c.fy===null?null:s/c.fy,status:!z.passes?'Rever seção/apoios':c.fy!==null&&s>c.fy?'Rever tensão bruta':'Candidato — triagem'};
 }
 let items=[...r.ter.map(z=>item(z,'Terça')),...r.prim.flatMap(a=>a.segments.map(z=>item(z,'Principal')))];
 let posts=r.posts.map(z=>({id:z.id,x:z.x,y:z.y,beam:z.beam,pillar:z.pillar,height:z.height,G:z.baseG,...split(z),netUp:z.baseG+z.W}));
 let total={area:r.total.area,G:r.total.baseG,Q:sum(posts,z=>z.Q),Wdown:sum(posts,z=>z.Wdown),Wup:sum(posts,z=>z.Wup),netUp:sum(posts,z=>z.netUp),nSimple:items.filter(z=>z.n===1).length,nDouble:items.filter(z=>z.n===2).length,nReview:items.filter(z=>z.status!=='Candidato — triagem').length,nUplift:posts.filter(z=>z.netUp<-1e-8).length,extraMass:r.total.extraMass};
 for(let [actual,expected] of [[total.Q,c.q*total.area],[total.Wdown,down*total.area],[total.Wup,-up*total.area],[sum(posts,z=>z.G),total.G]])if(Math.abs(actual-expected)>1e-5*Math.max(1,Math.abs(expected)))throw Error('Balanço de ações não fecha.');
 return {config:{...c},section:r.properties,vk,pressure,down,up,items,posts,total,warnings:['Somente cenário uniforme de sensibilidade, não dimensionamento conforme NBR 6123, NBR 8681 ou NBR 14762.','G+Q+W descendente integra todas as ações simultaneamente para triagem; sucção isolada não desconta G na flecha. Não são combinações normativas. Reação G+W ascendente sem fatores, não força de projeto de ancoragem.','Pressão dinâmica calculada a partir de V0 e fatores fornecidos; coeficientes líquidos são entradas, sem determinação automática de zonas, direção, pressão interna, topografia ou rugosidade.','Seção bruta idealizada, sem verificação de flambagem, torção, resistência efetiva, ligações, contraventamentos, cargas concentradas de manutenção, calhas, platibanda ou concreto. Nenhuma carga aplicada ao modelo de concreto. NÃO EXECUTAR.']};
}
const api={evaluate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.EC73=api;})(globalThis);
