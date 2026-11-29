/* V4.1: numerical screening, SI units as specified. Not a normative certification. */
(function(root){'use strict';
const num=Number.isFinite, positive=x=>num(x)&&x>0;
const area=(n,d)=>Number.isInteger(n)&&n>0&&positive(d)?n*Math.PI*d*d/4:NaN;
function bars({b,h,c,st,n,d,nt,dt,aggregate}){
 if(![b,h,st,d,dt,aggregate].every(positive)||!num(c)||c<0||!Number.isInteger(n)||!Number.isInteger(nt)||n<2||nt<2)return null;
 const clear=(n,d)=>(b-2*(c+st)-n*d)/(n-1),minimum=d=>Math.max(20,d,1.2*aggregate);
 return {bottom:clear(n,d),top:clear(nt,dt),minBottom:minimum(d),minTop:minimum(dt),vertical:h-2*(c+st)-d-dt,minVertical:Math.max(20,d,dt,.5*aggregate),As:area(n,d)+area(nt,dt)};
}
function footing({N,Mx,My,B,L}){
 if(![N,B,L].every(positive)||![Mx,My].every(num))return null;
 const mean=N/(B*L),dx=6*My/(L*B*B),dy=6*Mx/(B*L*L),corners=[mean+dx+dy,mean+dx-dy,mean-dx+dy,mean-dx-dy];
 return {mean,corners,min:Math.min(...corners),max:Math.max(...corners),ex:My/N,ey:Mx/N};
}
function axial({N,Mx,My,b,h,len,kx,ky}){
 if(![N,b,h,len,kx,ky].every(positive)||![Mx,My].every(num))return null;
 const s=N/(b*h)/1000,dx=6*My/(h*b*b)/1000,dy=6*Mx/(b*h*h)/1000;
 return {min:s-Math.abs(dx)-Math.abs(dy),max:s+Math.abs(dx)+Math.abs(dy),lambdaX:kx*len*Math.sqrt(12)/h,lambdaY:ky*len*Math.sqrt(12)/b};
}
function shear({b,d,fck,gc,fyk,gs,n,phi,s,V}){
 if(![b,d,fck,gc,fyk,gs,phi,s].every(positive)||!Number.isInteger(n)||n<2||!num(V)||V<0||fck<20||fck>50)return null;
 const fcd=fck/gc,fctd=.7*.3*fck**(2/3)/gc,fywd=Math.min(fyk/gs,435),Asw=area(n,phi),VRd2=.27*(1-fck/250)*fcd*b*d/1000,Vc=.6*fctd*b*d/1000,Vsw=Asw/s*.9*d*fywd/1000;
 return {VRd2,Vc,Vsw,VRd3:Vc+Vsw,required:Math.max(0,(V-Vc)*1000/(.9*d*fywd)),provided:Asw/s};
}
function balance(load,reactions){if(!num(load)||!Array.isArray(reactions)||!reactions.every(num))return null;let sum=reactions.reduce((a,b)=>a+b,0);return {load,sum,error:sum-load,ok:Math.abs(sum-load)<=1e-6*Math.max(1,Math.abs(load))};}
const api={bars,footing,axial,shear,balance};root.EC41=api;if(typeof module!=='undefined')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
