/** Twelve-part stone relief, appended into the map's existing material batches. */
export function buildConditionsCourt(THREE,{append,box,ball,post,beam,curve,ring,slab,flower,phone=false}){
  const tau=Math.PI*2,segments=12,detail={segments,spokes:12,carvedPanels:12,medallionPetals:12,outerRadius:3.36,reliefHeight:.69,externalAssets:false};
  const arcSteps=phone?5:9;
  function wedge(inner,outer,from,to,depth,y,key,bevel=.028){
    const s=new THREE.Shape();s.moveTo(Math.cos(from)*inner,Math.sin(from)*inner);s.lineTo(Math.cos(from)*outer,Math.sin(from)*outer);s.absarc(0,0,outer,from,to,false);s.lineTo(Math.cos(to)*inner,Math.sin(to)*inner);s.absarc(0,0,inner,to,from,true);s.closePath();
    const g=new THREE.ExtrudeGeometry(s,{depth,steps:1,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:phone?1:2,curveSegments:arcSteps});g.rotateX(-Math.PI/2);append(g,key,0,y,0);g.dispose();
  }
  // A low foundation and three thin mouldings leave the radial garden open.
  wedge(2.72,3.36,0,tau,.115,.025,'darkStone',.014);
  ring('stone',3.30,.060,0,.175,0,Math.PI/2);
  ring('pale',2.76,.045,0,.215,0,Math.PI/2);
  for(let j=0;j<segments;j++){
    const a=j/segments*tau,mid=a+tau/24,gap=.014;
    // Individual bevelled voussoirs show the twelve joints at every camera angle.
    wedge(2.79,3.24,a+gap,a+tau/12-gap,.185,.14,j%3?'pale':'stone',.035);
    wedge(2.96,3.08,a+.045,a+tau/12-.045,.017,.365,'teal',.007);
    const radial=(r,y,offset=0)=>[Math.cos(mid+offset)*r,y,-Math.sin(mid+offset)*r];
    // The thick spoke has a wider foot at the ring and a carved copper centreline.
    const p=new THREE.Shape();p.moveTo(-.075,.61);p.lineTo(.075,.61);p.lineTo(.14,2.77);p.lineTo(-.14,2.77);p.closePath();
    const g=new THREE.ExtrudeGeometry(p,{depth:.13,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:phone?1:2,curveSegments:2});g.rotateX(-Math.PI/2);g.rotateY(mid-Math.PI/2);append(g,'stone',0,.18,0);g.dispose();
    beam('pale',radial(.82,.345),radial(2.59,.345),.023);
    // Relief scrolls sit on their own block, not as decals that disappear sideways.
    const c=radial(3.01,.407),tangent=[-Math.sin(mid),0,-Math.cos(mid)];
    for(const sign of [-1,1]){
      const pts=[];for(let k=0;k<=8;k++){const u=k/8,rr=.055+.055*u,aa=sign*(u*Math.PI*1.65);pts.push([c[0]+tangent[0]*(sign*.12+Math.cos(aa)*rr),c[1]+.015*Math.sin(u*Math.PI),c[2]+tangent[2]*(sign*.12+Math.cos(aa)*rr)+Math.sin(aa)*rr]);}curve('gold',pts,.013,phone?6:10);
    }
    const cap=radial(2.76,.393);ball('teal',.075,.035,.075,...cap);
    // Two low flower clumps occupy each open sector without hiding the spokes.
    for(const radius of [1.37,2.08]){
      const f=radial(radius,.02,-tau/24);flower(j%2?'ivory':'blossom',f[0],f[2],.72,.02);
      const f2=radial(radius+.20,.02,-tau/24+.045);flower(j%2?'blossom':'ivory',f2[0],f2[2],.46,.02);
    }
  }
  post('stone',.65,.19,0,.16,0);post('pale',.55,.14,0,.35,0);ring('gold',.535,.025,0,.50,0,Math.PI/2);post('teal',.34,.065,0,.475,0);
  for(let j=0;j<12;j++){
    const a=j/12*tau,shape=new THREE.Shape();shape.moveTo(0,0);shape.quadraticCurveTo(.095,.08,.067,.22);shape.quadraticCurveTo(.022,.32,0,.35);shape.quadraticCurveTo(-.022,.32,-.067,.22);shape.quadraticCurveTo(-.095,.08,0,0);
    const g=new THREE.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:true,bevelThickness:.012,bevelSize:.010,bevelSegments:1,curveSegments:phone?3:5});g.rotateX(-Math.PI/2);g.rotateY(a);append(g,'pale',0,.535,0);g.dispose();
    ball('gold',.026,.022,.026,Math.sin(a)*.43,.55,Math.cos(a)*.43);
  }
  ball('gold',.095,.045,.095,0,.64,0);
  // Three small approach stones remain outside the relief's planting ring.
  for(let j=0;j<3;j++){const a=j/3*tau;box('darkStone',.75,.10,.60,Math.sin(a)*3.50,.055,Math.cos(a)*3.50,a);box('pale',.69,.095,.54,Math.sin(a)*3.50,.135,Math.cos(a)*3.50,a);}
  return detail;
}
