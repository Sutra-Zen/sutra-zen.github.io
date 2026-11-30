/** Larger harbour/station ensembles, appended into the existing material batches.
 * No island, route coordinate or collision/eligibility data is changed here. */
export function buildGrandArchitecture(THREE,kind,api){
  const {append,box,ball,post,beam,curve,ring,slab,stoneSteps,lantern,sailboat,phone=false,anchorY=1.02,onLand=()=>true,onRoad=()=>false}=api;
  const pi=Math.PI,roofSegments=phone?5:8,detail={kind,roofTiers:0,columns:0,pierPiles:0,pierPilePositions:[],boats:[],foundationSupports:[],approachClear:true};
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  // A four-sided hip roof follows a rectangular perimeter, with gently sagging
  // tile planes and turned-up corners. Raised tile rolls remain real geometry.
  function roofPoint(w,d,h,t,s){
    t=Math.max(.0001,Math.min(1,t));
    const side=Math.min(3,Math.floor(s)),u=s-side;
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]],a=corners[side],b=corners[side+1];
    const px=a[0]+(b[0]-a[0])*u,pz=a[1]+(b[1]-a[1])*u;
    const corner=Math.pow(Math.abs(u*2-1),4),turn=Math.pow(Math.max(0,(t-.72)/.28),2);
    return [px*w*.5*t,h*Math.pow(1-t,.83)+turn*(.105+corner*.18),pz*d*.5*t];
  }
  function hipRoof(x,y,z,w,d,h,key='slateRoof'){
    const positions=[],uv=[],indices=[],rings=phone?6:9,perSide=phone?5:8,around=perSide*4,thickness=.075;
    for(let j=0;j<=rings;j++){
      const t=.006+(1-.006)*j/rings;
      for(let k=0;k<=around;k++){const s=k/around*4,p=roofPoint(w,d,h,t,s===4?0:s);positions.push(...p);uv.push(s,t*2.5);}
    }
    // In this x/z perimeter order, the radial/tangent triangle order points
    // downward. Keep the upper tile skin facing the sky so FrontSide materials
    // show solid roofs from the player's elevated camera, including on WebKit.
    for(let j=0;j<rings;j++)for(let k=0;k<around;k++){const a=j*(around+1)+k,b=a+around+1;indices.push(a,a+1,b,a+1,b+1,b);}
    const topVertexCount=positions.length/3,topIndexCount=indices.length;
    for(let i=0;i<topVertexCount;i++){positions.push(positions[i*3],positions[i*3+1]-thickness,positions[i*3+2]);uv.push(uv[i*2],uv[i*2+1]);}
    for(let i=0;i<topIndexCount;i+=3)indices.push(indices[i]+topVertexCount,indices[i+2]+topVertexCount,indices[i+1]+topVertexCount);
    // Close both eave and tiny finial opening. Separate vertices give the roof
    // a crisp slab edge and a meaningful UV chart on every narrow rim triangle.
    for(const inner of [false,true])for(let k=0;k<around;k++){
      const row=inner?0:rings*(around+1),a=row+k,b=a+1,start=positions.length/3;
      const va=positions.slice(a*3,a*3+3),vb=positions.slice(b*3,b*3+3);
      positions.push(...va,...vb,vb[0],vb[1]-thickness,vb[2],va[0],va[1]-thickness,va[2]);
      uv.push(k/around*4,0,(k+1)/around*4,0,(k+1)/around*4,.12,k/around*4,.12);
      if(inner)indices.push(start,start+2,start+1,start,start+3,start+2);
      else indices.push(start,start+1,start+2,start,start+2,start+3);
    }
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
    g.userData.grandRoofSkin={topVertexCount,topIndexCount,thickness};
    append(g,key,x,y,z);g.dispose();detail.roofTiers++;
    for(let side=0;side<4;side++){
      const rim=[];for(let j=0;j<=8;j++){const p=roofPoint(w,d,h,1,side+j/8);rim.push([p[0]+x,p[1]+y-.035,p[2]+z]);}curve('darkWood',rim,.06,12);
      const lines=phone?4:7;
      for(let j=0;j<=lines;j++){
        const s=side+(j+.12)/(lines+.24),pts=[];
        for(let row=0;row<=5;row++){const p=roofPoint(w,d,h,.17+row*.166,s);pts.push([p[0]+x,p[1]+y+.022,p[2]+z]);}
        curve(key,pts,.026,roofSegments);
      }
      const ridge=[];for(let j=0;j<=6;j++){const p=roofPoint(w,d,h,.10+j*.15,side);ridge.push([p[0]+x,p[1]+y+.028,p[2]+z]);}curve('gold',ridge,.028,8);
    }
    // The apex finial and four corner beads catch the warm side light.
    post('gold',.045,.22,x,y+h-.035,z);ball('gold',.09,.12,.09,x,y+h+.20,z);
  }
  function column(x,z,base,height,r=.13){
    post('stone',r*1.7,.15,x,base,z);post('gold',r*1.35,.075,x,base+.15,z);post('darkWood',r,height,x,base+.225,z);post('gold',r*1.45,.10,x,base+height+.15,z);detail.columns++;
  }
  function windowPanel(x,y,z,w=.8,h=1.05){
    box('glass',w,h,.055,x,y,z);box('darkWood',w+.13,.065,.09,x,y-h*.5-.035,z+.02);box('darkWood',w+.13,.065,.09,x,y+h*.5+.035,z+.02);
    for(const dx of [-w*.5,0,w*.5])box('darkWood',.055,h+.10,.09,x+dx,y,z+.02);
    box('darkWood',w,.045,.09,x,y+.12,z+.022);
  }
  function facade(x,z,w,d,base,height,key='warmWall'){
    box(key,w,height,d,x,base+height*.5,z);box('darkWood',w+.06,.13,d+.10,x,base+.11,z);box('darkWood',w+.10,.13,d+.10,x,base+height-.08,z);
    for(const dx of [-w*.47,0,w*.47])box('darkWood',.12,height+.12,d+.12,x+dx,base+height*.5,z);
    const n=w>4?4:2;
    for(let i=0;i<n;i++){const dx=(i-(n-1)*.5)*w/(n+.7);windowPanel(x+dx,base+height*.61,z+d*.5+.025,w/(n+.8)*.65,height*.39);}
  }
  function railing(x,z,w,d,y,{frontGap=0}={}){
    for(const side of [-1,1]){
      const count=Math.max(2,Math.ceil(w/.85));
      for(let j=0;j<=count;j++){const xx=x-w*.5+j/count*w;if(side===1&&Math.abs(xx-x)<frontGap*.5)continue;post('stone',.065,.56,xx,y,z+side*d*.5);ball('pale',.095,.07,.095,xx,y+.59,z+side*d*.5);}
      if(side===-1||!frontGap){box('pale',w,.08,.095,x,y+.53,z+side*d*.5);}
      else for(const sign of [-1,1]){const len=(w-frontGap)*.5;box('pale',len,.08,.095,x+sign*(frontGap*.5+len*.5),y+.53,z+d*.5);}
    }
    for(const side of [-1,1]){const count=Math.max(2,Math.ceil(d/.8));for(let j=1;j<count;j++)post('stone',.065,.56,x+side*w*.5,y,z-d*.5+j/count*d);box('pale',.095,.08,d,x+side*w*.5,y+.53,z);}
  }
  function platform(x,z,w,d,top=.36){
    box('darkStone',w,.22,d,x,top-.31,z);box('stone',w+.15,.15,d+.15,x,top-.13,z);box('pale',w+.28,.075,d+.28,x,top-.017,z);
    // Support any overhanging corner/edge on actual piles rather than enlarging land.
    for(const xx of [-w*.45,0,w*.45])for(const zz of [-d*.43,0,d*.43]){
      if(onLand(x+xx,z+zz))continue;
      const bottom=-4.1,shaftTop=top-.35;post('darkStone',.18,shaftTop-bottom,x+xx,bottom,z+zz);post('stone',.34,.34,x+xx,bottom,z+zz);detail.foundationSupports.push([x+xx,z+zz]);
    }
  }
  function gateway(x,z,w,base,height,key='copperRoof'){
    for(const sign of [-1,1]){column(x+sign*w*.36,z,base,height,.14);box('gold',.23,.15,.27,x+sign*w*.36,base+height+.25,z);}
    box('darkWood',w*.91,.22,.32,x,base+height,z);box('gold',w*.42,.22,.08,x,base+height-.05,z+.20);hipRoof(x,base+height+.13,z,w,1.55,.70,key);
    // Diagonal timber knee braces do not intrude on the clear central approach.
    for(const sign of [-1,1])beam('wood',[x+sign*w*.36,base+height-.60,z],[x+sign*w*.20,base+height-.03,z],.065);
  }
  function banner(x,z,base,height,teal=false){
    post('darkWood',.06,height,x,base,z);ball('gold',.10,.13,.10,x,base+height+.08,z);beam('gold',[x,base+height-.10,z],[x+.75,base+height-.10,z],.025);
    const p=[],uv=[],idx=[],rows=8,cols=4;
    for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){const u=k/cols,v=j/rows;p.push(x+.13+u*.54,base+height-.20-v*.90,z+.12*Math.sin(u*pi)*Math.sin(v*pi*1.7));uv.push(u,v);}
    for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){const a=j*(cols+1)+k,b=a+cols+1;idx.push(a,b,a+1,a+1,b,b+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();append(g,teal?'teal':'bannerRed');g.dispose();
  }
  function pier(x,z,w,d,top=.31){
    box('darkWood',w,.18,d,x,top-.12,z);const rows=Math.ceil(d/.23);
    for(let j=0;j<rows;j++)box('wood',w,.075,d/rows-.018,x,top,z-d*.5+(j+.5)*d/rows);
    const stations=Math.max(2,Math.ceil(d/1.8));
    for(const side of [-1,1]){
      for(let j=0;j<=stations;j++){const zz=z-d*.5+j*d/stations;post('darkWood',.115,top+4.12,x+side*w*.39,-4.10,zz);post('stone',.21,.27,x+side*w*.39,-3.65,zz);detail.pierPiles++;detail.pierPilePositions.push({x:x+side*w*.39,z:zz,localBottom:-4.10,localTop:top+.02});post('wood',.06,.62,x+side*w*.43,top+.04,zz);ball('gold',.08,.06,.08,x+side*w*.43,top+.68,zz);}
      box('darkWood',.075,.08,d,x+side*w*.43,top+.61,z);
      box('darkWood',.12,.22,d,x+side*w*.37,top-.25,z);
    }
  }
  function ship(x,z,scale=.86){
    // Rotated hull extrusion rises from its base. Its bottom is below the actual
    // sea (~worldY-1.78), with the planked deck just above the waterline.
    const y=-1.94-anchorY;sailboat(x,z,scale,y);detail.boats.push({x,z,localBase:y,worldBase:-1.94,worldDeck:-1.94+.20,scale});
  }
  function hall(x,z,w,d,base,wallHeight,roofKey='slateRoof'){
    facade(x,z,w,d,base,wallHeight);const columnXs=Array.from({length:5},(_,i)=>x+(i-2)*w*.24);
    for(const xx of columnXs)column(xx,z+d*.5+.42,base,wallHeight-.08,.11);
    box('darkWood',w+.6,.16,.16,x,base+wallHeight-.03,z+d*.5+.42);hipRoof(x,base+wallHeight+.10,z,w+1.45,d+1.30,1.25,roofKey);
  }
  if(kind==='station'){
    platform(0,-1.65,11.2,6.35,.36);railing(0,-1.65,10.85,6.02,.39,{frontGap:3.3});
    hall(0,-2.20,5.4,2.65,.38,3.10);
    // The second storey and smaller roof give the station a clear central crown.
    facade(0,-2.20,2.65,1.75,4.36,1.0);hipRoof(0,5.40,-2.20,4.0,2.95,.90,'slateRoof');
    for(const sign of [-1,1]){facade(sign*4.24,-2.25,1.70,2.15,.38,2.20);hipRoof(sign*4.24,2.70,-2.25,3.05,3.40,.93,'copperRoof');for(const zz of [-3.15,-1.3])column(sign*3.25,zz,.38,2.25,.10);box('darkWood',1.25,.12,2.4,sign*3.05,2.56,-2.25);}
    gateway(0,.61,4.65,.38,2.08,'copperRoof');stoneSteps(0,2.90,3.0,4,.09,.36);
    for(const sign of [-1,1]){lantern(sign*3.10,.40,.87,1.05);banner(sign*5.13,.63,.38,3.05,sign<0);}
    // A covered waiting bench and a proper wheel-and-axle carriage sit off-axis.
    box('wood',1.6,.13,.55,-4.18,.95,.38);for(const xx of [-4.80,-3.56])post('darkWood',.07,.53,xx,.39,.38);
    box('wood',1.35,.72,.93,4.30,1.08,.28);hipRoof(4.30,1.49,.28,1.90,1.55,.40,'slateRoof');
    for(const zz of [-.28,.83])for(const xx of [3.88,4.72]){ring('darkWood',.28,.045,xx,.64,zz,0,pi*.5);for(let j=0;j<6;j++){const a=j/6*pi*2;beam('gold',[xx,.64,zz],[xx,.64+Math.sin(a)*.255,zz+Math.cos(a)*.255],.016);}}
    detail.footprint={minX:-5.75,maxX:5.75,minZ:-4.95,maxZ:3.08};detail.maxHeight=6.72;detail.approachClear={minX:-1.5,maxX:1.5,minZ:0,maxZ:3.1,wallObstructions:0};
  }else if(kind==='harbor'){
    platform(0,-.63,12.4,5.65,.34);railing(0,-.63,12.05,5.30,.37,{frontGap:3.2});
    hall(0,-1.60,6.85,2.2,.36,2.95,'slateRoof');
    facade(0,-1.60,2.7,1.45,4.30,.90);hipRoof(0,5.23,-1.60,4.0,2.75,.95,'slateRoof');
    for(const sign of [-1,1]){
      const x=sign*5.15;facade(x,-1.46,1.35,1.5,.37,3.65);for(const z of [-2.16,-.76])column(x-.55,z,.38,3.55,.085);hipRoof(x,4.07,-1.46,2.5,2.65,.90,'copperRoof');hipRoof(x,2.69,-1.46,2.65,2.85,.52,'copperRoof');lantern(sign*3.95,.39,.52,.95);banner(sign*5.64,.65,.37,2.75,sign>0);
    }
    gateway(0,1.15,4.25,.36,1.96,'slateRoof');stoneSteps(0,2.52,2.9,4,.085,.29);
    // Two independent finger piers reach seaward on the east of the road.
    // The connecting quay has a full support grid, not an unsupported wood tongue.
    pier(3.55,4.53,2.0,5.9,.30);pier(6.12,3.62,1.55,4.10,.30);pier(4.65,1.80,4.5,1.2,.30);
    lantern(2.70,.34,6.95,.84);lantern(6.0,.34,5.28,.77);ship(6.25,7.13,.92);ship(9.38,-1.40,.78);
    for(const [x,z]of [[3.15,1.1],[4.4,1.0]]){box('wood',.55,.52,.58,x,.61,z);box('darkWood',.59,.055,.62,x,.90,z);beam('gold',[x-.29,.38,z-.31],[x+.29,.89,z+.31],.017);}
    detail.footprint={minX:-6.35,maxX:6.35,minZ:-3.60,maxZ:7.48};detail.maxHeight=6.70;detail.approachClear={minX:-1.4,maxX:1.4,minZ:1.3,maxZ:3.2,wallObstructions:0};
  }
  return detail;
}
